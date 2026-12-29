export { CallRoom } from "./room-do";

export interface Env {
  ASSETS: Fetcher;
  CALL_ROOM: DurableObjectNamespace;
  SARVAM_API_KEY?: string;
  DRY_RUN?: string;
  MAX_SESSION_CREDITS?: string;
  GOOGLE_CLIENT_ID?: string;
}

async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

type RelationshipTone = "elder" | "parent" | "friend";

const SARVAM_BASE = "https://api.sarvam.ai";
// Server-side hard credit cap (never exposed publicly)
const HARD_CREDIT_LIMIT = 45;

async function getLedgerUsedCredits(env: Env): Promise<number> {
  const id = env.CALL_ROOM.idFromName("__global_credit_ledger__");
  const stub = env.CALL_ROOM.get(id);
  const res = await stub.fetch("https://ledger/_ledger/status");
  const data = (await res.json()) as { usedCredits?: number };
  return Number(data.usedCredits || 0);
}

async function assertUnderHardLimit(env: Env): Promise<void> {
  const used = await getLedgerUsedCredits(env);
  if (used >= HARD_CREDIT_LIMIT) {
    throw new HttpError(
      "Service temporarily at capacity. Please try again later.",
      402,
      "LIMIT_REACHED"
    );
  }
}

async function recordHardCredits(env: Env, add: number): Promise<number> {
  if (add <= 0) return getLedgerUsedCredits(env);
  const id = env.CALL_ROOM.idFromName("__global_credit_ledger__");
  const stub = env.CALL_ROOM.get(id);
  const res = await stub.fetch("https://ledger/_ledger/spend", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ add, limit: HARD_CREDIT_LIMIT }),
  });
  const data = (await res.json()) as { usedCredits?: number };
  return Number(data.usedCredits || 0);
}

const V4_SPEAKERS: Record<string, string> = {
  "en-IN": "simran_en_customer",
  "hi-IN": "aparna_hi_customer",
  "bn-IN": "roopa_bn_conversational",
  "ta-IN": "gokul_ta_narration",
  "te-IN": "kavitha_te_conversation",
  "mr-IN": "ishita_mr_conversational",
  "gu-IN": "bhavik_gu_conversation",
  "kn-IN": "chaitra_kn_conversation",
  "pa-IN": "anand_pa_conversation",
  "ml-IN": "aparna_hi_customer",
  "od-IN": "aparna_hi_customer",
};
const TTS_SUPPORTED_LANGS = new Set([
  "en-IN", "hi-IN", "bn-IN", "ta-IN", "te-IN",
  "gu-IN", "kn-IN", "ml-IN", "mr-IN", "pa-IN", "od-IN", "or-IN",
]);
const MAYURA_LANGS = new Set([
  "en-IN", "hi-IN", "bn-IN", "ta-IN", "te-IN",
  "gu-IN", "kn-IN", "ml-IN", "mr-IN", "pa-IN", "od-IN", "or-IN", "auto",
]);

const MOCK_TRANSLATIONS: Record<string, string> = {
  "hi-IN": "नमस्ते दादी, आप कैसी हैं? मैंने आज खाना खा लिया और आपकी बहुत याद आ रही थी।",
  "ta-IN": "வணக்கம் பாட்டி, நீங்கள் எப்படி இருக்கிறீர்கள்? நான் சாப்பிட்டேன், உங்களை மிகவும் நினைத்தேன்.",
  "te-IN": "నమస్తే నాన్నమ్మ, మీరు ఎలా ఉన్నారు? నేను భోజనం చేశాను, మిమ్మల్ని చాలా గుర్తు చేసుకున్నాను.",
  "bn-IN": "নমস্কার ঠাকুমা, তুমি কেমন আছো? আমি খেয়ে নিয়েছি আর তোমাকে খুব মনে পড়ছিল।",
  "mr-IN": "नमस्कार आजी, तुम्ही कशा आहात? मी जेवण केले आणि तुमची खूप आठवण येत होती.",
  "gu-IN": "નમસ્તે દાદી, તમે કેમ છો? મેં જમી લીધું અને તમારી ખૂબ યાદ આવતી હતી.",
  "kn-IN": "ನಮಸ್ಕಾರ ಅಜ್ಜಿ, ನೀವು ಹೇಗಿದ್ದೀರಿ? ನಾನು ಊಟ ಮಾಡಿದೆ, ನಿಮ್ಮನ್ನು ತುಂಬಾ ನೆನಪಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೆ.",
  "ml-IN": "നമസ്കാരം മുത്തശ്ശി, സുഖമാണോ? ഞാൻ ഭക്ഷണം കഴിച്ചു, നിങ്ങളെ ഒരുപാട് മിസ്സ് ചെയ്യുന്നു.",
  "pa-IN": "ਸਤ ਸ੍ਰੀ ਅਕਾਲ ਦਾਦੀ ਜੀ, ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ? ਮੈਂ ਖਾਣਾ ਖਾ ਲਿਆ ਅਤੇ ਤੁਹਾਡੀ ਬਹੁਤ ਯਾਦ ਆ ਰਹੀ ਸੀ।",
  "od-IN": "ନମସ୍କାର ଜେଜେମା, ଆପଣ କେମିତି ଅଛନ୍ତି? ମୁଁ ଖାଇସାରିଛି ଆଉ ଆପଣଙ୍କୁ ବହୁਤ ମନେ ପକାଉଥିଲି।",
  "en-IN": "Hello Grandma, how are you doing? I had my meal and was missing you a lot.",
};

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
    },
  });
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("Origin");
  if (!origin) return true; // Same-origin/direct curl without Origin header
  try {
    const host = new URL(origin).hostname;
    return (
      host === "baatcheet.siddhamjain.xyz" ||
      host === "vaanisetu.siddhamjain.xyz" ||
      host === "vaanisetu.siddhamj201.workers.dev" ||
      host === "localhost" ||
      host === "127.0.0.1"
    );
  } catch {
    return false;
  }
}

function errorResponse(message: string, status = 400, code?: string): Response {
  return jsonResponse({ error: message, code }, status);
}

function isDryRun(env: Env, clientFlag?: unknown): boolean {
  return env.DRY_RUN === "true" || clientFlag === true || clientFlag === "true";
}

function requireApiKey(env: Env): string {
  const key = env.SARVAM_API_KEY?.trim();
  if (!key) {
    throw new HttpError(
      "SARVAM_API_KEY is not configured. Add it in .dev.vars or Cloudflare Worker Secrets, or enable Dry-Run Mode.",
      503,
      "MISSING_API_KEY"
    );
  }
  return key;
}

class HttpError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string
  ) {
    super(message);
  }
}

async function sarvamFetch(
  path: string,
  apiKey: string,
  init: RequestInit
): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set("api-subscription-key", apiKey);

  const res = await fetch(`${SARVAM_BASE}${path}`, {
    ...init,
    headers,
  });

  if (res.status === 402) {
    throw new HttpError(
      "Sarvam API credits exhausted (402). Switch to Dry-Run Mode or top up credits.",
      402,
      "INSUFFICIENT_CREDITS"
    );
  }
  if (res.status === 429) {
    throw new HttpError(
      "Sarvam API rate limit reached (429). Please wait a moment and retry.",
      429,
      "RATE_LIMITED"
    );
  }
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new HttpError(
      `Sarvam API error (${res.status}): ${text.slice(0, 220) || res.statusText}`,
      res.status >= 500 ? 502 : res.status,
      "SARVAM_API_ERROR"
    );
  }
  return res;
}

async function transcribeAudio(
  audioBlob: Blob,
  languageCode: string,
  mode: string,
  apiKey: string
): Promise<{ transcript: string; detectedLang: string }> {
  const form = new FormData();
  form.append("file", audioBlob, "utterance.webm");
  form.append("model", "saaras:v4");
  if (languageCode && languageCode !== "auto") {
    form.append("language_code", languageCode);
  }
  form.append("mode", mode || "codemix");

  const res = await sarvamFetch("/speech-to-text", apiKey, {
    method: "POST",
    body: form,
  });

  const data = (await res.json()) as {
    transcript?: string;
    language_code?: string;
  };
  return {
    transcript: (data.transcript || "").trim(),
    detectedLang: data.language_code || languageCode || "en-IN",
  };
}

async function translateWithTone(
  text: string,
  sourceLang: string,
  targetLang: string,
  tone: RelationshipTone,
  includeIdiomNote: boolean,
  apiKey: string
): Promise<{ translatedText: string; idiomNote: string; usedLLM: boolean }> {
  if (!text.trim()) {
    return { translatedText: "", idiomNote: "", usedLLM: false };
  }

  // Use Sarvam 105B when cultural relationship tone or idiom detection is requested
  if (tone !== "friend" || includeIdiomNote) {
    const toneInstruction =
      tone === "elder"
        ? "Use deeply respectful, warm Indian family honorifics (like aap/ji/warm elder respect). Keep it natural and affectionate."
        : tone === "parent"
          ? "Use warm, affectionate, respectful family phrasing suitable for speaking with parents."
          : "Use natural, friendly conversational phrasing.";

    const prompt = [
      `The speaker's message may contain code-mixed speech across multiple languages (e.g. Hindi + Punjabi + English).`,
      `Translate the ENTIRE message faithfully into ONLY ${targetLang}.`,
      toneInstruction,
      `Do not leave words from other languages untranslated, and do not add extra words, embellish, censor, mask, or replace any words with asterisks.`,
      includeIdiomNote
        ? `If there is an affectionate cultural phrase or idiom, add a short 1-sentence English explanation in "idiomNote"; otherwise set "idiomNote" to "".`
        : `Set "idiomNote" to "".`,
      `Return ONLY valid JSON with keys "translatedText" and "idiomNote".`,
      `Message: """${text}"""`,
    ].join("\n");

    try {
      const res = await sarvamFetch("/v1/chat/completions", apiKey, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "sarvam-105b",
          temperature: 0.3,
          max_tokens: 300,
          messages: [
            {
              role: "system",
              content:
                "You are VaaniSetu, a culturally fluent Indian family translator. Output strict JSON only.",
            },
            { role: "user", content: prompt },
          ],
        }),
      });

      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const raw = data.choices?.[0]?.message?.content || "";
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]) as {
          translatedText?: string;
          idiomNote?: string;
        };
        if (parsed.translatedText) {
          return {
            translatedText: parsed.translatedText.trim(),
            idiomNote: (parsed.idiomNote || "").trim(),
            usedLLM: true,
          };
        }
      }
    } catch {
      // Fallback cleanly to Mayura below if LLM JSON parsing fails
    }
  }

  if (sourceLang && sourceLang !== "auto" && sourceLang === targetLang) {
    return { translatedText: text, idiomNote: "", usedLLM: false };
  }

  const useMayura = MAYURA_LANGS.has(sourceLang || "auto") && MAYURA_LANGS.has(targetLang);
  const res = await sarvamFetch("/translate", apiKey, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      input: text,
      source_language_code: sourceLang || "auto",
      target_language_code: targetLang,
      model: useMayura ? "mayura:v1" : "sarvam-translate:v1",
      mode: useMayura ? (tone === "elder" ? "formal" : "modern-colloquial") : "formal",
    }),
  });

  const data = (await res.json()) as { translated_text?: string };
  return {
    translatedText: (data.translated_text || text).trim(),
    idiomNote: "",
    usedLLM: false,
  };
}

async function synthesizeSpeech(
  text: string,
  targetLang: string,
  speaker: string,
  pace: number,
  apiKey: string
): Promise<string> {
  if (!text.trim()) return "";

  const normalizedLang = targetLang === "or-IN" ? "od-IN" : targetLang;
  if (!TTS_SUPPORTED_LANGS.has(normalizedLang)) {
    return "";
  }
  const resolvedSpeaker =
    speaker && speaker.includes("_")
      ? speaker
      : V4_SPEAKERS[normalizedLang] || "aparna_hi_customer";

  const res = await sarvamFetch("/text-to-speech", apiKey, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: text.slice(0, 1500),
      target_language_code: normalizedLang,
      speaker: resolvedSpeaker,
      pace: Math.min(1.5, Math.max(0.7, pace || 1.0)),
      model: "bulbul:v4-flash",
    }),
  });

  const data = (await res.json()) as { audios?: string[] };
  return data.audios?.[0] || "";
}

async function handleTranslateSpeech(request: Request, env: Env): Promise<Response> {
  const form = await request.formData();
  const dryRun = isDryRun(env, form.get("dryRun"));
  const sourceLang = String(form.get("sourceLang") || "en-IN");
  const targetLangsRaw = String(form.get("targetLangs") || "hi-IN");
  const targetLangs = [...new Set(targetLangsRaw.split(",").map((s) => s.trim()).filter(Boolean))];
  const tone = (String(form.get("tone") || "elder") as RelationshipTone) || "elder";
  const speaker = String(form.get("speaker") || "anushka");
  const includeIdiomNote = form.get("idiomNote") === "true";

  if (dryRun) {
    const primaryTarget = targetLangs[0] || "hi-IN";
    const outputs: Record<string, { translatedText: string; idiomNote: string; audioBase64: string }> = {};
    for (const lang of targetLangs) {
      outputs[lang] = {
        translatedText: MOCK_TRANSLATIONS[lang] || MOCK_TRANSLATIONS["en-IN"],
        idiomNote:
          includeIdiomNote && lang !== "en-IN"
            ? '"Yaad aa rahi thi" expresses deep family affection — "I was fondly missing you."'
            : "",
        audioBase64: "",
      };
    }
    return jsonResponse({
      dryRun: true,
      originalText: "Hello Grandma, how are you? I had my meal and was missing you a lot.",
      detectedLang: sourceLang,
      outputs,
      primaryTarget,
      estimatedCredits: 0,
    });
  }

  const audioFile = form.get("file") as Blob | string | null;
  if (!audioFile || typeof audioFile === "string" || audioFile.size === 0) {
    return errorResponse("Missing audio recording", 400, "NO_AUDIO");
  }

  const apiKey = requireApiKey(env);
  await assertUnderHardLimit(env);
  const stt = await transcribeAudio(audioFile, sourceLang, "codemix", apiKey);
  if (!stt.transcript) {
    await recordHardCredits(env, 0.08);
    return jsonResponse({
      dryRun: false,
      originalText: "",
      detectedLang: stt.detectedLang,
      outputs: {},
    });
  }

  let estCredits = 0.08;
  const outputs: Record<string, { translatedText: string; idiomNote: string; audioBase64: string }> = {};

  for (const lang of targetLangs) {
    const translated = await translateWithTone(
      stt.transcript,
      stt.detectedLang,
      lang,
      tone,
      includeIdiomNote,
      apiKey
    );
    const audioBase64 = await synthesizeSpeech(
      translated.translatedText,
      lang,
      speaker,
      1.0,
      apiKey
    );
    estCredits += 0.42;
    outputs[lang] = {
      translatedText: translated.translatedText,
      idiomNote: translated.idiomNote,
      audioBase64,
    };
  }

  await recordHardCredits(env, Number(estCredits.toFixed(2)));
  return jsonResponse({
    dryRun: false,
    originalText: stt.transcript,
    detectedLang: stt.detectedLang,
    outputs,
  });
}

async function handleStt(request: Request, env: Env): Promise<Response> {
  const form = await request.formData();
  const dryRun = isDryRun(env, form.get("dryRun"));
  const languageCode = String(form.get("languageCode") || "auto");
  const mode = String(form.get("mode") || "codemix");

  if (dryRun) {
    return jsonResponse({
      dryRun: true,
      transcript: "Namaste Dadi, main kal Sunday ko aapko video call karunga!",
      detectedLang: languageCode === "auto" ? "hi-IN" : languageCode,
      estimatedCredits: 0,
    });
  }

  const audioFile = form.get("file") as Blob | string | null;
  if (!audioFile || typeof audioFile === "string" || audioFile.size === 0) {
    return errorResponse("Missing audio file", 400, "NO_AUDIO");
  }

  const apiKey = requireApiKey(env);
  await assertUnderHardLimit(env);
  const res = await transcribeAudio(audioFile, languageCode, mode, apiKey);
  await recordHardCredits(env, 0.1);
  return jsonResponse({
    dryRun: false,
    ...res,
  });
}

async function handleTranslate(request: Request, env: Env): Promise<Response> {
  const body = (await request.json()) as {
    text?: string;
    sourceLang?: string;
    targetLang?: string;
    tone?: RelationshipTone;
    idiomNote?: boolean;
    speak?: boolean;
    speaker?: string;
    dryRun?: boolean;
  };

  const text = (body.text || "").trim();
  if (!text) return errorResponse("Text is required", 400, "EMPTY_TEXT");

  const targetLang = body.targetLang || "hi-IN";
  const sourceLang = body.sourceLang || "auto";
  const tone = body.tone || "elder";

  if (isDryRun(env, body.dryRun)) {
    return jsonResponse({
      dryRun: true,
      translatedText: `[Dry-Run ${targetLang}] ${text}`,
      idiomNote: "",
      audioBase64: "",
      estimatedCredits: 0,
    });
  }

  const apiKey = requireApiKey(env);
  await assertUnderHardLimit(env);
  const translated = await translateWithTone(
    text,
    sourceLang,
    targetLang,
    tone,
    Boolean(body.idiomNote),
    apiKey
  );

  let audioBase64 = "";
  let estCredits = Math.max(0.1, (text.length / 1000) * 2);
  if (body.speak) {
    audioBase64 = await synthesizeSpeech(
      translated.translatedText,
      targetLang,
      body.speaker || "anushka",
      1.0,
      apiKey
    );
    estCredits += Math.max(0.1, (translated.translatedText.length / 1000) * 2);
  }

  const rounded = Number(estCredits.toFixed(2));
  await recordHardCredits(env, rounded);
  return jsonResponse({
    dryRun: false,
    translatedText: translated.translatedText,
    idiomNote: translated.idiomNote,
    audioBase64,
  });
}

async function handleTts(request: Request, env: Env): Promise<Response> {
  const body = (await request.json()) as {
    text?: string;
    targetLang?: string;
    speaker?: string;
    pace?: number;
    dryRun?: boolean;
  };

  const text = (body.text || "").trim();
  if (!text) return errorResponse("Text is required", 400, "EMPTY_TEXT");

  if (isDryRun(env, body.dryRun)) {
    return jsonResponse({
      dryRun: true,
      audioBase64: "",
      notice: "Dry-Run Mode active: switch off Dry-Run to generate live Bulbul v4 Flash audio.",
      estimatedCredits: 0,
    });
  }

  const apiKey = requireApiKey(env);
  await assertUnderHardLimit(env);
  const audioBase64 = await synthesizeSpeech(
    text,
    body.targetLang || "hi-IN",
    body.speaker || "anushka",
    body.pace || 1.0,
    apiKey
  );
  const estCredits = Number(Math.max(0.1, (text.length / 1000) * 2).toFixed(2));
  await recordHardCredits(env, estCredits);

  return jsonResponse({
    dryRun: false,
    audioBase64,
  });
}

async function handleSummarize(request: Request, env: Env): Promise<Response> {
  const body = (await request.json()) as {
    transcripts?: Array<{ speaker: string; original: string; translated: string }>;
    targetLang?: string;
    dryRun?: boolean;
  };

  const items = body.transcripts || [];
  const targetLang = body.targetLang || "hi-IN";

  if (isDryRun(env, body.dryRun) || items.length === 0) {
    return jsonResponse({
      dryRun: true,
      title: "Sunday Family Catch-Up",
      englishSummary:
        "You caught up with family, checked in on everyone's health, and shared a warm story from the week.",
      nativeSummary:
        MOCK_TRANSLATIONS[targetLang] ||
        "परिवार के साथ प्यारी बातचीत हुई और सबने एक-दूसरे का हालचाल पूछा।",
      highlights: [
        "Shared updates about daily meals and health",
        "Planned to connect again next Sunday",
      ],
      estimatedCredits: 0,
    });
  }

  const apiKey = requireApiKey(env);
  await assertUnderHardLimit(env);
  const convo = items
    .slice(-40)
    .map((t) => `${t.speaker}: ${t.original} (${t.translated})`)
    .join("\n");

  const res = await sarvamFetch("/v2/chat/completions", apiKey, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "sarvam-105b",
      temperature: 0.4,
      max_tokens: 450,
      messages: [
        {
          role: "system",
          content:
            "You create warm, concise bilingual family call memory cards. Output strict JSON with keys: title, englishSummary, nativeSummary, highlights (array of 2-3 short strings).",
        },
        {
          role: "user",
          content: `Create a warm Family Memory Card in English and ${targetLang} from this call:\n${convo}`,
        },
      ],
    }),
  });

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const raw = data.choices?.[0]?.message?.content || "";
  const match = raw.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      const parsed = JSON.parse(match[0]);
      return jsonResponse({
        dryRun: false,
        ...parsed,
        estimatedCredits: 0.3,
      });
    } catch {
      // Fall through to structured fallback
    }
  }

  return jsonResponse({
    dryRun: false,
    title: "Family Call Memory",
    englishSummary: raw.slice(0, 300) || "Warm family catch-up call.",
    nativeSummary: "",
    highlights: ["Connected across languages with VaaniSetu"],
    estimatedCredits: 0.3,
  });
}

async function handlePrism(request: Request, env: Env): Promise<Response> {
  const body = (await request.json().catch(() => ({}))) as { text?: string; dryRun?: boolean };
  const text = String(body.text || "").trim();
  if (!text) return errorResponse("Text is required", 400, "EMPTY_TEXT");
  if (isDryRun(env, body.dryRun)) {
    return jsonResponse({
      dryRun: true,
      urgent: false,
      scam: false,
      otp: false,
      confidence: 0.99,
      label: "safe",
      notice: "Dry-Run Prism safety check",
    });
  }

  const apiKey = requireApiKey(env);
  await assertUnderHardLimit(env);
  const res = await sarvamFetch("/v2/systemone", apiKey, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "sarvam-prism",
      state: text,
      questions: {
        urgency: { type: "noul", instructions: "Is this message urgent or time-sensitive?" },
        risk: {
          type: "choice",
          instructions: "Classify the message for a family-call safety guard.",
          criteria: ["safe", "scam", "otp"],
        },
      },
    }),
  });
  const data = (await res.json()) as {
    answers?: Record<string, { noul?: number; choice?: string; confidence?: number; probabilities?: Record<string, number> }>;
  };
  const urgency = data.answers?.urgency || {};
  const risk = data.answers?.risk || {};
  const label = risk.choice || "safe";
  const probabilities = risk.probabilities || {};
  await recordHardCredits(env, 0.05);
  return jsonResponse({
    dryRun: false,
    urgent: Number(urgency.noul || 0) >= 0.65,
    scam: label === "scam" || Number(probabilities.scam || 0) >= 0.65,
    otp: label === "otp" || Number(probabilities.otp || 0) >= 0.65,
    label,
    confidence: Number(risk.confidence || 0),
    probabilities,
  });
}

async function handleVoicemailAsk(request: Request, env: Env): Promise<Response> {
  const body = (await request.json().catch(() => ({}))) as { transcript?: string; question?: string; targetLang?: string; dryRun?: boolean };
  const transcript = String(body.transcript || "").trim();
  const question = String(body.question || "").trim();
  if (!transcript || !question) return errorResponse("Transcript and question are required", 400, "EMPTY_QUESTION");
  if (isDryRun(env, body.dryRun)) return jsonResponse({ dryRun: true, answer: "The voicemail says the caller wants to share an important family update." });
  const apiKey = requireApiKey(env);
  await assertUnderHardLimit(env);
  const res = await sarvamFetch("/v2/chat/completions", apiKey, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "sarvam-105b",
      temperature: 0.2,
      max_tokens: 180,
      messages: [
        { role: "system", content: "Answer questions only from the voicemail transcript. If the answer is not present, say that clearly. Be concise and warm." },
        { role: "user", content: `Voicemail transcript:\n${transcript}\n\nQuestion (${body.targetLang || "en-IN"}): ${question}` },
      ],
    }),
  });
  const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
  await recordHardCredits(env, 0.08);
  return jsonResponse({ dryRun: false, answer: data.choices?.[0]?.message?.content?.trim() || "I could not find that in the voicemail." });
}

async function handleVoicemailPut(request: Request, env: Env): Promise<Response> {
  const body = await request.json().catch(() => ({}));
  const token = String((body as Record<string, unknown>).token || "");
  if (!token) return errorResponse("Sign in is required to send a voicemail", 403, "SIGNIN_REQUIRED");
  const id = env.CALL_ROOM.idFromName("__global_directory__");
  const stub = env.CALL_ROOM.get(id);
  const res = await stub.fetch("https://dir/_dir/voicemail-put", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...(body as Record<string, unknown>), senderHash: token }) });
  return new Response(res.body, { status: res.status, headers: { "Content-Type": "application/json" } });
}

async function handleVoicemailInbox(request: Request, env: Env): Promise<Response> {
  const body = await request.json().catch(() => ({}));
  const id = env.CALL_ROOM.idFromName("__global_directory__");
  const stub = env.CALL_ROOM.get(id);
  const res = await stub.fetch("https://dir/_dir/voicemail-inbox", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return new Response(res.body, { status: res.status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}

async function handleVoicemailSummarize(request: Request, env: Env): Promise<Response> {
  const body = (await request.json().catch(() => ({}))) as { transcript?: string; targetLang?: string; dryRun?: boolean };
  const transcript = String(body.transcript || "").trim();
  const targetLang = body.targetLang || "hi-IN";
  if (!transcript) return errorResponse("Transcript is required", 400, "EMPTY_TRANSCRIPT");

  if (isDryRun(env, body.dryRun)) {
    return jsonResponse({
      dryRun: true,
      summary: `[Dry-Run] ${transcript.slice(0, 120)}${transcript.length > 120 ? "…" : ""}`,
      estimatedCredits: 0,
    });
  }

  const apiKey = requireApiKey(env);
  await assertUnderHardLimit(env);
  const res = await sarvamFetch("/v2/chat/completions", apiKey, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "sarvam-105b",
      temperature: 0.3,
      max_tokens: 200,
      messages: [
        {
          role: "system",
          content:
            "You create a warm, concise one- or two-sentence summary of a voicemail message in the target language. Output plain text only, no JSON, no labels.",
        },
        {
          role: "user",
          content: `Voicemail transcript:\n${transcript}\n\nSummarize in ${targetLang} in 1-2 short sentences.`,
        },
      ],
    }),
  });
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  await recordHardCredits(env, 0.08);
  return jsonResponse({
    dryRun: false,
    summary: data.choices?.[0]?.message?.content?.trim() || "No summary available.",
    estimatedCredits: 0.08,
  });
}

async function handleDictate(request: Request, env: Env): Promise<Response> {
  const form = await request.formData();
  const audio = form.get("file") as unknown as File | null;
  const dryRun = isDryRun(env, form.get("dryRun"));
  const rawLang = String(form.get("language_code") || "auto").trim();
  const languageCode = rawLang === "od-IN" ? "or-IN" : rawLang || "auto";

  if (dryRun) {
    return jsonResponse({
      dryRun: true,
      text: "Remind Nani to take her evening BP tablet at 7 PM and call Ravi tomorrow morning.",
      transcript: "remind nani evening bp tablet 7 pm and call ravi tomorrow morning",
      degraded: null,
      reminders: [
        { title: "Evening BP tablet", when: "7:00 PM", person: "Nani", note: "Daily medicine reminder" },
        { title: "Call Ravi", when: "Tomorrow morning", person: "Ravi", note: "Family follow-up call" },
      ],
      estimatedCredits: 0,
    });
  }

  if (!audio || typeof audio === "string" || audio.size === 0) {
    return errorResponse("Audio clip is required", 400, "MISSING_AUDIO");
  }
  if (audio.size > 10 * 1024 * 1024) {
    return errorResponse("Audio clip must be 10 MB or smaller (up to 30s).", 400, "AUDIO_TOO_LARGE");
  }

  const apiKey = requireApiKey(env);
  await assertUnderHardLimit(env);

  const outbound = new FormData();
  outbound.append("file", audio, audio.name || "reminder.webm");
  outbound.append("language_code", languageCode);
  outbound.append("mode", "transcribe");
  outbound.append(
    "output_rules",
    'Extract family reminders as a strict JSON object: {"reminders":[{"title":"short action","when":"time or day or Anytime","person":"who or Family","note":"brief context"}]}. Return only valid JSON.'
  );

  const res = await fetch(`${SARVAM_BASE}/v2/dictate`, {
    method: "POST",
    headers: { "api-subscription-key": apiKey },
    body: outbound,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    return errorResponse(`Dictate failed (${res.status}): ${errText.slice(0, 180)}`, res.status >= 400 && res.status < 500 ? res.status : 502, "DICTATE_FAILED");
  }

  const data = (await res.json()) as {
    text?: string;
    transcript?: string;
    degraded?: string | null;
    output?: { text?: string } | string;
  };

  if (!data.degraded) {
    await recordHardCredits(env, 0.12);
  }

  let reminders: Array<{ title: string; when: string; person: string; note: string }> = [];
  const rawOutput = typeof data.output === "string" ? data.output : data.output?.text || "";
  if (rawOutput) {
    try {
      const match = rawOutput.match(/\{[\s\S]*\}/);
      if (match) {
        const parsed = JSON.parse(match[0]) as { reminders?: Array<Record<string, unknown>> };
        if (Array.isArray(parsed.reminders)) {
          reminders = parsed.reminders
            .filter((r) => r && String(r.title || "").trim())
            .slice(0, 10)
            .map((r) => ({
              title: String(r.title || "").trim().slice(0, 120),
              when: String(r.when || "Anytime").trim().slice(0, 60),
              person: String(r.person || "Family").trim().slice(0, 60),
              note: String(r.note || "").trim().slice(0, 180),
            }));
        }
      }
    } catch {
      reminders = [];
    }
  }

  const cleanText = String(data.text || data.transcript || "").trim();
  if (!reminders.length && cleanText) {
    reminders = [{ title: cleanText.slice(0, 120), when: "Anytime", person: "Family", note: "" }];
  }

  return jsonResponse({
    dryRun: false,
    text: cleanText,
    transcript: String(data.transcript || "").trim(),
    degraded: data.degraded ?? null,
    reminders,
    estimatedCredits: data.degraded ? 0 : 0.12,
  });
}

async function handleVoiceClone(request: Request, env: Env): Promise<Response> {
  const form = await request.formData();
  const dryRun = isDryRun(env, form.get("dryRun"));
  const name = String(form.get("name") || "FamilyVoice");

  if (dryRun) {
    return jsonResponse({
      dryRun: true,
      voiceId: "anushka",
      status: "Mock voice clone ready (using Bulbul v4 Flash preview in Dry-Run).",
      estimatedCredits: 0,
    });
  }

  const audioFile = form.get("file") as Blob | string | null;
  if (!audioFile || typeof audioFile === "string" || audioFile.size === 0) {
    return errorResponse("Please record or upload a 10-second voice sample.", 400);
  }

  const apiKey = requireApiKey(env);
  const body = new FormData();
  body.append("file", audioFile, "sample.webm");
  body.append("name", name);

  try {
    const res = await sarvamFetch("/voices/clone", apiKey, {
      method: "POST",
      body,
    });
    const data = (await res.json()) as { voice_id?: string; id?: string };
    return jsonResponse({
      dryRun: false,
      voiceId: data.voice_id || data.id || "anushka",
      status: "Instant Voice Clone active for this session!",
      estimatedCredits: 1.0,
    });
  } catch (err) {
    // Graceful fallback so Beta voice cloning never blocks a call demo
    return jsonResponse({
      dryRun: false,
      voiceId: "anushka",
      fallback: true,
      status:
        err instanceof Error
          ? `Voice cloning beta unavailable (${err.message}); using Bulbul v4 Flash voice.`
          : "Using Bulbul v4 Flash voice.",
      estimatedCredits: 0,
    });
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // WebSocket room signaling routed to Durable Object
    if (url.pathname.startsWith("/ws/")) {
      const roomCode = url.pathname.slice(4).replace(/[^a-zA-Z0-9_-]/g, "") || "family-home";
      const id = env.CALL_ROOM.idFromName(roomCode);
      const stub = env.CALL_ROOM.get(id);
      return stub.fetch(request);
    }

    try {
      if (request.method === "GET" && url.pathname === "/api/health") {
        return jsonResponse({
          ok: true,
          mode: Boolean(env.SARVAM_API_KEY?.trim()) && env.DRY_RUN !== "true" ? "live" : "demo",
        });
      }

      if (request.method === "GET" && url.pathname === "/api/config") {
        return jsonResponse({
          googleClientId: env.GOOGLE_CLIENT_ID || "",
        });
      }

      if (request.method === "GET" && url.pathname === "/api/directory/search") {
        const q = url.searchParams.get("q") || "";
        const id = env.CALL_ROOM.idFromName("__global_directory__");
        const stub = env.CALL_ROOM.get(id);
        const res = await stub.fetch(`https://dir/_dir/search?q=${encodeURIComponent(q)}`);
        return new Response(res.body, {
          status: res.status,
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
        });
      }

      if (request.method === "GET" && url.pathname.startsWith("/api/room-info/")) {
        const roomCode = url.pathname.slice("/api/room-info/".length).replace(/[^a-zA-Z0-9_-]/g, "");
        if (!roomCode) return errorResponse("Invalid room", 400);
        const id = env.CALL_ROOM.idFromName(roomCode);
        const stub = env.CALL_ROOM.get(id);
        const infoRes = await stub.fetch("https://room/_info");
        return new Response(infoRes.body, {
          status: 200,
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
        });
      }

      if (request.method === "POST") {
        if (!isAllowedOrigin(request)) {
          return errorResponse("Forbidden origin", 403, "FORBIDDEN_ORIGIN");
        }
        if (url.pathname === "/api/translate-speech") return await handleTranslateSpeech(request, env);
        if (url.pathname === "/api/stt") return await handleStt(request, env);
        if (url.pathname === "/api/translate") return await handleTranslate(request, env);
        if (url.pathname === "/api/tts") return await handleTts(request, env);
        if (url.pathname === "/api/summarize") return await handleSummarize(request, env);
        if (url.pathname === "/api/prism") return await handlePrism(request, env);
        if (url.pathname === "/api/voicemail/ask") return await handleVoicemailAsk(request, env);
        if (url.pathname === "/api/voicemail/put") return await handleVoicemailPut(request, env);
        if (url.pathname === "/api/voicemail/inbox") return await handleVoicemailInbox(request, env);
        if (url.pathname === "/api/voicemail/summarize") return await handleVoicemailSummarize(request, env);
        if (url.pathname === "/api/dictate") return await handleDictate(request, env);
        if (url.pathname === "/api/voice-clone") return await handleVoiceClone(request, env);
        if (url.pathname === "/api/auth/google") {
          const body = (await request.json().catch(() => ({}))) as { credential?: string; name?: string; outputLang?: string };
          if (!body.credential) return errorResponse("Missing Google credential", 400);
          if (!env.GOOGLE_CLIENT_ID?.trim()) {
            return errorResponse("Google sign-in is not configured. Continue as a guest or add GOOGLE_CLIENT_ID.", 503, "GOOGLE_NOT_CONFIGURED");
          }
          const verifyRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(body.credential)}`);
          if (!verifyRes.ok) return errorResponse("Invalid Google sign-in token", 401);
          const info = (await verifyRes.json()) as { email?: string; name?: string; aud?: string; email_verified?: string };
          if (!info.email || info.email_verified !== "true" || info.aud !== env.GOOGLE_CLIENT_ID) {
            return errorResponse("Google token verification failed", 401);
          }
          const emailHash = await sha256Hex(info.email.toLowerCase());
          const id = env.CALL_ROOM.idFromName("__global_directory__");
          const stub = env.CALL_ROOM.get(id);
          const regRes = await stub.fetch("https://dir/_dir/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              emailHash,
              name: body.name || info.name || "BaatCheet User",
              outputLang: body.outputLang || "hi-IN",
              authType: "google",
            }),
          });
          const profile = (await regRes.json()) as Record<string, unknown>;
          return jsonResponse({ ...profile, token: emailHash });
        }
        if (url.pathname === "/api/directory/username") {
          const body = (await request.json().catch(() => ({}))) as { token?: string; username?: string };
          const id = env.CALL_ROOM.idFromName("__global_directory__");
          const stub = env.CALL_ROOM.get(id);
          const res = await stub.fetch("https://dir/_dir/set-username", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ emailHash: body.token || "", username: body.username || "" }),
          });
          return new Response(res.body, { status: res.status, headers: { "Content-Type": "application/json" } });
        }
        if (url.pathname === "/api/directory/register-guest") {
          return errorResponse("A permanent BaatCheet number requires Google sign-in. Guests can still join calls without an ID.", 403, "GOOGLE_SIGNIN_REQUIRED");
        }
      }
    } catch (err) {
      if (err instanceof HttpError) {
        return errorResponse(err.message, err.status, err.code);
      }
      return errorResponse(err instanceof Error ? err.message : "Internal server error", 500);
    }

    if ((request.method === "GET" || request.method === "HEAD") && (url.pathname === "/vid1" || url.pathname === "/vid1/")) {
      const pageRes = await env.ASSETS.fetch(new Request(new URL("/vid1.html", url.origin), request));
      const h = new Headers(pageRes.headers);
      h.set("Cache-Control", "no-store");
      return new Response(pageRes.body, { status: pageRes.status, headers: h });
    }

    const assetRes = await env.ASSETS.fetch(request);
    const headers = new Headers(assetRes.headers);
    headers.set("X-Frame-Options", "DENY");
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    return new Response(assetRes.body, {
      status: assetRes.status,
      statusText: assetRes.statusText,
      headers,
    });
  },
};
