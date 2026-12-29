import { DurableObject } from "cloudflare:workers";

export interface ParticipantMeta {
  id: string;
  name: string;
  number?: string;
  username?: string;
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

    // Internal persistent user directory (permanent 8-digit number + @username)
    if (url.pathname === "/_dir/register" && request.method === "POST") {
      const body = (await request.json().catch(() => ({}))) as {
        emailHash?: string;
        name?: string;
        outputLang?: string;
        authType?: string;
      };
      const emailHash = String(body.emailHash || "").trim();
      if (!emailHash) return new Response(JSON.stringify({ error: "Missing identity" }), { status: 400 });
      type DirEntry = { number: string; username: string; name: string; outputLang: string; authType?: string };
      const byHash = ((await this.ctx.storage.get<Record<string, DirEntry>>("dirByHash")) || {});
      let entry = byHash[emailHash];
      if (!entry) {
        const usedNums = new Set(Object.values(byHash).map((e) => e.number));
        let num = "";
        do {
          const digits = String(10000000 + Math.floor(Math.random() * 90000000));
          num = `${digits.slice(0, 4)}-${digits.slice(4)}`;
        } while (usedNums.has(num));
        entry = {
          number: num,
          username: "",
          name: String(body.name || "BaatCheet User").slice(0, 40),
          outputLang: String(body.outputLang || "hi-IN"),
          authType: body.authType === "google" ? "google" : undefined,
        };
        byHash[emailHash] = entry;
        await this.ctx.storage.put("dirByHash", byHash);
      } else {
        if (body.name) entry.name = String(body.name).slice(0, 40);
        if (body.outputLang) entry.outputLang = String(body.outputLang);
        if (body.authType === "google") entry.authType = "google";
        byHash[emailHash] = entry;
        await this.ctx.storage.put("dirByHash", byHash);
      }
      return new Response(JSON.stringify(entry), { headers: { "Content-Type": "application/json" } });
    }

    if (url.pathname === "/_dir/set-username" && request.method === "POST") {
      const body = (await request.json().catch(() => ({}))) as { emailHash?: string; username?: string };
      const emailHash = String(body.emailHash || "").trim();
      const username = String(body.username || "").trim().toLowerCase().replace(/^@/, "");
      if (!emailHash || !/^[a-z0-9_]{3,20}$/.test(username)) {
        return new Response(JSON.stringify({ error: "Username must be 3-20 letters, numbers, or _" }), { status: 400 });
      }
      type DirEntry = { number: string; username: string; name: string; outputLang: string; authType?: string };
      const byHash = ((await this.ctx.storage.get<Record<string, DirEntry>>("dirByHash")) || {});
      const entry = byHash[emailHash];
      if (!entry) return new Response(JSON.stringify({ error: "Account not found" }), { status: 404 });
      if (entry.authType !== "google") return new Response(JSON.stringify({ error: "A Google sign-in is required to claim a username" }), { status: 403 });
      if (entry.username && entry.username !== username) {
        return new Response(JSON.stringify({ error: "Your @username is locked to this Google account and cannot be changed" }), { status: 409 });
      }
      const taken = Object.entries(byHash).some(([h, e]) => h !== emailHash && e.username === username);
      if (taken) return new Response(JSON.stringify({ error: "Username already taken" }), { status: 409 });
      entry.username = username;
      byHash[emailHash] = entry;
      await this.ctx.storage.put("dirByHash", byHash);
      return new Response(JSON.stringify(entry), { headers: { "Content-Type": "application/json" } });
    }

    if (url.pathname === "/_dir/search") {
      const rawQ = String(url.searchParams.get("q") || "").trim().toLowerCase();
      const q = rawQ.replace(/^@/, "");
      const qDigits = q.replace(/\D/g, "");
      type DirEntry = { number: string; username: string; name: string; outputLang: string; authType?: string };
      const byHash = ((await this.ctx.storage.get<Record<string, DirEntry>>("dirByHash")) || {});
      const results = Object.values(byHash)
        .filter((e) => {
          if (e.authType !== "google") return false;
          if (!q) return false;
          if (qDigits.length >= 4 && e.number.replace(/\D/g, "").includes(qDigits)) return true;
          if (e.username && e.username.includes(q)) return true;
          if (e.name && e.name.toLowerCase().includes(q)) return true;
          return false;
        })
        .slice(0, 10)
        .map(({ number, username, name, outputLang }) => ({ number, username, name, outputLang }));
      return new Response(JSON.stringify({ results }), { headers: { "Content-Type": "application/json" } });
    }

    if (url.pathname === "/_dir/voicemail-put" && request.method === "POST") {
      const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
      const senderHash = String(body.senderHash || "").trim();
      const recipientNumber = String(body.recipientNumber || "").trim();
      const original = String(body.original || "").trim();
      if (!senderHash || !recipientNumber || !original) return new Response(JSON.stringify({ error: "Recipient and transcript are required" }), { status: 400 });
      type DirEntry = { number: string; username: string; name: string; outputLang: string; authType?: string };
      const byHash = ((await this.ctx.storage.get<Record<string, DirEntry>>("dirByHash")) || {});
      const sender = byHash[senderHash];
      const recipient = Object.values(byHash).find((e) => e.number === recipientNumber && e.authType === "google");
      if (!sender || !recipient) return new Response(JSON.stringify({ error: "Both sender and recipient must have a verified BaatCheet identity" }), { status: 403 });
      const inbox = (await this.ctx.storage.get<Record<string, unknown>[]>("voicemailInbox")) || [];
      const message = { id: crypto.randomUUID(), at: Date.now(), recipientNumber, senderName: sender.name, senderNumber: sender.number, senderUsername: sender.username, original: original.slice(0, 4000), translated: String(body.translated || "").slice(0, 4000), priority: String(body.priority || "normal"), detectedLang: String(body.detectedLang || "") , read: false };
      inbox.unshift(message);
      await this.ctx.storage.put("voicemailInbox", inbox.slice(0, 500));
      return new Response(JSON.stringify({ ok: true, message }), { headers: { "Content-Type": "application/json" } });
    }

    if (url.pathname === "/_dir/voicemail-inbox" && request.method === "POST") {
      const body = (await request.json().catch(() => ({}))) as { token?: string };
      type DirEntry = { number: string; username: string; name: string; outputLang: string; authType?: string };
      const byHash = ((await this.ctx.storage.get<Record<string, DirEntry>>("dirByHash")) || {});
      const owner = byHash[String(body.token || "").trim()];
      if (!owner) return new Response(JSON.stringify({ error: "Sign in required" }), { status: 403 });
      const inbox = (await this.ctx.storage.get<Record<string, unknown>[]>("voicemailInbox")) || [];
      const messages = inbox.filter((m) => m.recipientNumber === owner.number).slice(0, 50);
      return new Response(JSON.stringify({ messages }), { headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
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
    const number = (url.searchParams.get("number") || "").slice(0, 12);
    const username = (url.searchParams.get("username") || "").slice(0, 24);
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
      number,
      username,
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
