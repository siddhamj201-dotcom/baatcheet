import { DurableObject } from "cloudflare:workers";

export interface ParticipantMeta {
  id: string;
  name: string;
  inputLang: string;
  outputLang: string;
  videoEnabled: boolean;
  micEnabled: boolean;
  joinedAt: number;
}

interface ClientSession {
  ws: WebSocket;
  meta: ParticipantMeta;
}

/**
 * CallRoom Durable Object coordinates WebRTC signaling, participant language
 * preferences, and live translated utterance broadcasts for a family call room.
 */
export class CallRoom extends DurableObject {
  private sessions = new Map<string, ClientSession>();
  private roomPasscode = "";
  private hostName = "";
  private roomType: "1on1" | "group" = "1on1";

  private get maxPeers(): number {
    return this.roomType === "group" ? 6 : 2;
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/_info") {
      return new Response(
        JSON.stringify({
          active: this.sessions.size > 0,
          full: this.sessions.size >= this.maxPeers,
          hostName: this.hostName,
          hasPasscode: Boolean(this.roomPasscode),
          roomType: this.roomType,
          maxPeers: this.maxPeers,
        }),
        { headers: { "Content-Type": "application/json" } }
      );
    }

    // Internal persistent credit ledger (server-side hard cap)
    if (url.pathname === "/_ledger/status") {
      const used = (await this.ctx.storage.get<number>("creditsUsed")) || 0;
      return new Response(JSON.stringify({ usedCredits: Number(used.toFixed(2)) }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    if (url.pathname === "/_ledger/spend" && request.method === "POST") {
      const body = (await request.json().catch(() => ({}))) as { add?: number; limit?: number };
      const used = (await this.ctx.storage.get<number>("creditsUsed")) || 0;
      const limit = Number(body.limit || 15);
      const add = Math.max(0, Number(body.add || 0));
      if (used >= limit && add > 0) {
        return new Response(JSON.stringify({ allowed: false, usedCredits: Number(used.toFixed(2)) }), {
          status: 402,
          headers: { "Content-Type": "application/json" },
        });
      }
      const next = Number((used + add).toFixed(2));
      if (add > 0) await this.ctx.storage.put("creditsUsed", next);
      return new Response(JSON.stringify({ allowed: true, usedCredits: next }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("Expected WebSocket upgrade", { status: 426 });
    }

    const id = url.searchParams.get("id") || crypto.randomUUID().slice(0, 8);
    const name = (url.searchParams.get("name") || "Family Member").slice(0, 40);
    const inputLang = url.searchParams.get("inputLang") || "auto";
    const outputLang = url.searchParams.get("outputLang") || "hi-IN";
    const videoEnabled = url.searchParams.get("video") !== "false";
    const passcode = (url.searchParams.get("passcode") || "").trim();
    const requestedType = url.searchParams.get("roomType") === "group" ? "group" : "1on1";

    if (this.sessions.size === 0) {
      this.roomPasscode = passcode;
      this.hostName = name;
      this.roomType = requestedType;
    } else if (this.roomPasscode && passcode !== this.roomPasscode) {
      return new Response("Incorrect room passcode", { status: 403 });
    }

    if (this.sessions.size >= this.maxPeers) {
      return new Response(
        this.roomType === "group" ? "Group room is full (max 6)" : "Room is full (1-on-1 call)",
        { status: 429 }
      );
    }

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.accept();

    const meta: ParticipantMeta = {
      id,
      name,
      inputLang,
      outputLang,
      videoEnabled,
      micEnabled: false,
      joinedAt: Date.now(),
    };

    const existingPeers = Array.from(this.sessions.values()).map((s) => s.meta);
    this.sessions.set(id, { ws: server, meta });

    // Send initial room state to the newly joined participant
    this.send(server, {
      type: "room-state",
      selfId: id,
      roomType: this.roomType,
      maxPeers: this.maxPeers,
      peers: existingPeers,
    });

    // Notify existing peers
    this.broadcast({ type: "peer-joined", peer: meta }, id);

    server.addEventListener("message", (event) => {
      this.handleMessage(id, event.data);
    });

    const cleanup = () => {
      if (this.sessions.delete(id)) {
        this.broadcast({ type: "peer-left", peerId: id }, id);
        if (this.sessions.size === 0) {
          this.roomPasscode = "";
          this.hostName = "";
          this.roomType = "1on1";
        }
      }
    };

    server.addEventListener("close", cleanup);
    server.addEventListener("error", cleanup);

    return new Response(null, { status: 101, webSocket: client });
  }

  private handleMessage(senderId: string, raw: string | ArrayBuffer): void {
    if (typeof raw !== "string") return;

    let msg: Record<string, unknown>;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }

    const session = this.sessions.get(senderId);
    if (!session) return;

    switch (msg.type) {
      case "signal": {
        const targetId = String(msg.targetId || "");
        const target = this.sessions.get(targetId);
        if (target) {
          this.send(target.ws, {
            type: "signal",
            fromId: senderId,
            signal: msg.signal,
          });
        }
        break;
      }

      case "lang-update": {
        if (typeof msg.inputLang === "string") session.meta.inputLang = msg.inputLang;
        if (typeof msg.outputLang === "string") session.meta.outputLang = msg.outputLang;
        if (typeof msg.videoEnabled === "boolean") session.meta.videoEnabled = msg.videoEnabled;
        if (typeof msg.micEnabled === "boolean") session.meta.micEnabled = msg.micEnabled;
        this.broadcast({ type: "peer-updated", peer: session.meta }, senderId);
        break;
      }

      case "translated-utterance": {
        // Relay translated text/audio payload to targeted or all other peers
        const targetId = typeof msg.targetId === "string" ? msg.targetId : "";
        const payload = {
          type: "translated-utterance",
          fromId: senderId,
          fromName: session.meta.name,
          sourceLang: msg.sourceLang,
          targetLang: msg.targetLang,
          originalText: msg.originalText,
          translatedText: msg.translatedText,
          idiomNote: msg.idiomNote || "",
          audioBase64: msg.audioBase64 || "",
          isPrompt: Boolean(msg.isPrompt),
          timestamp: Date.now(),
        };

        if (targetId && this.sessions.has(targetId)) {
          this.send(this.sessions.get(targetId)!.ws, payload);
        } else {
          this.broadcast(payload, senderId);
        }
        break;
      }

      case "ping": {
        this.send(session.ws, { type: "pong", ts: Date.now() });
        break;
      }
    }
  }

  private send(ws: WebSocket, data: unknown): void {
    try {
      ws.send(JSON.stringify(data));
    } catch {
      // Ignore closed socket writes; close listener handles cleanup
    }
  }

  private broadcast(data: unknown, excludeId?: string): void {
    const encoded = JSON.stringify(data);
    for (const [id, session] of this.sessions.entries()) {
      if (id === excludeId) continue;
      try {
        session.ws.send(encoded);
      } catch {
        // Ignore broken sockets
      }
    }
  }
}
