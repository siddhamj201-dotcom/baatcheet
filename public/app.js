const LANGUAGES = [
  { code: "en-IN", label: "English (India)" },
  { code: "hi-IN", label: "Hindi (हिन्दी)" },
  { code: "ta-IN", label: "Tamil (தமிழ்)" },
  { code: "te-IN", label: "Telugu (తెలుగు)" },
  { code: "bn-IN", label: "Bengali (বাংলা)" },
  { code: "mr-IN", label: "Marathi (मराठी)" },
  { code: "gu-IN", label: "Gujarati (ગુજરાતી)" },
  { code: "kn-IN", label: "Kannada (ಕನ್ನಡ)" },
  { code: "ml-IN", label: "Malayalam (മലയാളം)" },
  { code: "pa-IN", label: "Punjabi (ਪੰਜਾਬੀ)" },
  { code: "od-IN", label: "Odia (ଓଡ଼ିଆ)" },
  { code: "as-IN", label: "Assamese (অসমীয়া)" },
  { code: "ur-IN", label: "Urdu (اردو)" },
  { code: "ks-IN", label: "Kashmiri (कॉशुर)" },
  { code: "kok-IN", label: "Konkani (कोंकणी)" },
  { code: "mai-IN", label: "Maithili (मैथिली)" },
  { code: "mni-IN", label: "Manipuri (মৈতৈলোন্)" },
  { code: "ne-IN", label: "Nepali (नेपाली)" },
  { code: "sa-IN", label: "Sanskrit (संस्कृतम्)" },
  { code: "sd-IN", label: "Sindhi (سنڌي)" },
  { code: "doi-IN", label: "Dogri (डोगरी)" },
  { code: "brx-IN", label: "Bodo (बड़ो)" },
  { code: "sat-IN", label: "Santali (ᱥᱟᱱᱛᱟᱲᱤ)" },
];

const ICE_SERVERS = [{ urls: "stun:stun.l.google.com:19302" }];
const AVATAR_PALETTE = [
  { bg: "#2B2D6E", avatar: "#E96C2F" },
  { bg: "#1E4D3B", avatar: "#E96C2F" },
  { bg: "#5B2C6F", avatar: "#FFB053" },
  { bg: "#1F4E78", avatar: "#E96C2F" },
  { bg: "#7A341E", avatar: "#FFB053" },
  { bg: "#2C4A52", avatar: "#6FD39C" },
];

const PREFS_KEY = "vaanisetu_prefs_v1";

const UI_STRINGS = {
  "en-IN": {
    brandTag: "1-on-1 Voice Bridge",
    heroTitle: "Speak your heart. Hear each other in your own language.",
    yourName: "Your Name",
    prefLang: "App & Output Language",
    passcodeLabel: "Passcode (Optional)",
    startCall: "+ Start 1-on-1 Call",
    langLabel: "Language",
    copyLink: "Copy Link",
    endCall: "End Call",
    chatBtn: "Chat",
  },
  "hi-IN": {
    brandTag: "1-पर-1 वॉइस ब्रिज",
    heroTitle: "दिल से बोलें। अपनी भाषा में सुनें।",
    yourName: "आपका नाम",
    prefLang: "ऐप और सुनने की भाषा",
    passcodeLabel: "पासकोड (वैकल्पिक)",
    startCall: "+ 1-on-1 कॉल शुरू करें",
    langLabel: "भाषा",
    copyLink: "लिंक कॉपी करें",
    endCall: "कॉल समाप्त करें",
    chatBtn: "चैट",
  },
  "ta-IN": {
    brandTag: "1-க்கு-1 குரல் பாலம்",
    heroTitle: "மனதாரப் பேசுங்கள். உங்கள் மொழியில் கேளுங்கள்.",
    yourName: "உங்கள் பெயர்",
    prefLang: "ஆப் & கேட்கும் மொழி",
    passcodeLabel: "கடவுச்சொல் (விருப்பம்)",
    startCall: "+ 1-on-1 அழைப்பைத் தொடங்கு",
    langLabel: "மொழி",
    copyLink: "இணைப்பை நகலெடு",
    endCall: "அழைப்பை முடி",
    chatBtn: "அரட்டை",
  },
  "te-IN": {
    brandTag: "1-on-1 వాయిస్ బ్రిడ్జ్",
    heroTitle: "మనసుతో మాట్లాడండి. మీ భాషలో వినండి.",
    yourName: "మీ పేరు",
    prefLang: "యాప్ & వినే భాష",
    passcodeLabel: "పాస్‌కోడ్ (ఐచ్ఛికం)",
    startCall: "+ 1-on-1 కాల్ ప్రారంభించండి",
    langLabel: "భాష",
    copyLink: "లింక్ కాపీ",
    endCall: "కాల్ ముగించు",
    chatBtn: "చాట్",
  },
  "bn-IN": {
    brandTag: "১-টু-১ ভয়েস ব্রিজ",
    heroTitle: "মন খুলে কথা বলুন। নিজের ভাষায় শুনুন।",
    yourName: "আপনার নাম",
    prefLang: "অ্যাপ ও শোনার ভাষা",
    passcodeLabel: "পাসকোড (ঐচ্ছিক)",
    startCall: "+ ১-অন-১ কল শুরু করুন",
    langLabel: "ভাষা",
    copyLink: "লিংক কপি",
    endCall: "কল শেষ করুন",
    chatBtn: "চ্যাট",
  },
  "mr-IN": {
    brandTag: "1-ऑन-1 व्हॉइस ब्रिज",
    heroTitle: "मनापासून बोला. तुमच्या भाषेत ऐका.",
    yourName: "तुमचे नाव",
    prefLang: "अॅप आणि ऐकण्याची भाषा",
    passcodeLabel: "पासकोड (ऐच्छिक)",
    startCall: "+ 1-on-1 कॉल सुरू करा",
    langLabel: "भाषा",
    copyLink: "लिंक कॉपी करा",
    endCall: "कॉल संपवा",
    chatBtn: "चॅट",
  },
  "gu-IN": {
    brandTag: "1-on-1 વૉઇસ બ્રિજ",
    heroTitle: "દિલથી બોલો. તમારી ભાષામાં સાંભળો.",
    yourName: "તમારું નામ",
    prefLang: "એપ અને સાંભળવાની ભાષા",
    passcodeLabel: "પાસકોડ (વૈકલ્પિક)",
    startCall: "+ 1-on-1 કૉલ શરૂ કરો",
    langLabel: "ભાષા",
    copyLink: "લિંક કૉપિ કરો",
    endCall: "કૉલ સમાપ્ત કરો",
    chatBtn: "ચેટ",
  },
  "kn-IN": {
    brandTag: "1-on-1 ಧ್ವನಿ ಸೇತುವೆ",
    heroTitle: "ಮನಸ್ಸಿನಿಂದ ಮಾತನಾಡಿ. ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಕೇಳಿ.",
    yourName: "ನಿಮ್ಮ ಹೆಸರು",
    prefLang: "ಆ್ಯಪ್ ಮತ್ತು ಕೇಳುವ ಭಾಷೆ",
    passcodeLabel: "ಪಾಸ್‌ಕೋಡ್ (ಐಚ್ಛಿಕ)",
    startCall: "+ 1-on-1 ಕರೆ ಪ್ರಾರಂಭಿಸಿ",
    langLabel: "ಭಾಷೆ",
    copyLink: "ಲಿಂಕ್ ನಕಲಿಸಿ",
    endCall: "ಕರೆ ಮುಗಿಸಿ",
    chatBtn: "ಚಾಟ್",
  },
  "ml-IN": {
    brandTag: "1-on-1 വോയ്‌സ് ബ്രിഡ്ജ്",
    heroTitle: "മനസ്സറിഞ്ഞ് സംസാരിക്കൂ. നിങ്ങളുടെ ഭാഷയിൽ കേൾക്കൂ.",
    yourName: "നിങ്ങളുടെ പേര്",
    prefLang: "ആപ്പ് & കേൾക്കുന്ന ഭാഷ",
    passcodeLabel: "പാസ്‌കോഡ് (ഐച്ഛികം)",
    startCall: "+ 1-on-1 കോൾ തുടങ്ങുക",
    langLabel: "ഭാഷ",
    copyLink: "ലിങ്ക് പകർത്തുക",
    endCall: "കോൾ അവസാനിപ്പിക്കുക",
    chatBtn: "ചാറ്റ്",
  },
  "pa-IN": {
    brandTag: "1-on-1 ਵੌਇਸ ਬ੍ਰਿਜ",
    heroTitle: "ਦਿਲੋਂ ਬੋਲੋ। ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਸੁਣੋ।",
    yourName: "ਤੁਹਾਡਾ ਨਾਮ",
    prefLang: "ਐਪ ਅਤੇ ਸੁਣਨ ਦੀ ਭਾਸ਼ਾ",
    passcodeLabel: "ਪਾਸਕੋਡ (ਵਿਕਲਪਿਕ)",
    startCall: "+ 1-on-1 ਕਾਲ ਸ਼ੁਰੂ ਕਰੋ",
    langLabel: "ਭਾਸ਼ਾ",
    copyLink: "ਲਿੰਕ ਕਾਪੀ ਕਰੋ",
    endCall: "ਕਾਲ ਖਤਮ ਕਰੋ",
    chatBtn: "ਚੈਟ",
  },
};

function updateStartButtonLabel() {
  const isGroup = $("joinRoomType")?.value === "group";
  const btn = $("startCallCardBtn");
  if (!btn) return;
  if (isGroup) {
    btn.textContent = "+ Start Group Call";
  } else {
    const dict = UI_STRINGS[$("joinOutputLang")?.value || state.outputLang] || UI_STRINGS["en-IN"];
    btn.textContent = dict.startCall || "+ Start 1-on-1 Call";
  }
}

function applyAppLanguage(langCode) {
  const dict = UI_STRINGS[langCode] || UI_STRINGS["en-IN"];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  updateStartButtonLabel();
}

const state = {
  selfId: "",
  selfName: "",
  roomCode: "sunday-chai",
  passcode: "",
  outputLang: "hi-IN",
  roomType: "1on1",
  maxPeers: 2,
  videoBg: "off",
  audioEnhance: true,
  videoEnabled: false,
  dryRun: false,
  ws: null,
  localStream: null,
  peers: new Map(),
  isRecordingPtt: false,
  echoGuardActive: false,
  mediaRecorder: null,
  audioChunks: [],
  audioQueue: [],
  isPlayingAudio: false,
  myNumber: "",
  myUsername: "",
  authToken: "",
  authProvider: "",
  callStartedAt: 0,
  callUsedVideo: false,
  callMaxPeers: 1,
  callPeerName: "",
  callPeerNumber: "",
  callTranscript: [],
  voicemailRecorder: null,
  voicemailChunks: [],
  noAnswerTimer: null,
  voicemailRecipient: null,
  prismBusy: false,
  pendingPeer: null,
};

const HISTORY_KEY = "baatcheet_history_v1";
const CONTACTS_KEY = "baatcheet_contacts_v1";
const VOICEMAILS_KEY = "baatcheet_voicemails_v1";
const DEVICE_KEY = "baatcheet_device_id_v1";

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}
function saveJson(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}
function getDeviceKey() {
  let k = localStorage.getItem(DEVICE_KEY);
  if (!k) {
    k = crypto.randomUUID();
    localStorage.setItem(DEVICE_KEY, k);
  }
  return k;
}
function formatDuration(sec) {
  const s = Math.max(0, Math.round(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
function formatCallTime(timestamp) {
  if (!timestamp) return "Unknown time";
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(timestamp));
  } catch {
    return new Date(timestamp).toLocaleString();
  }
}
function updateAccountUi() {
  const signedIn = state.authProvider === "google" && Boolean(state.authToken);
  const btn = $("openAccountBtn");
  if (btn) btn.textContent = state.myUsername ? `@${state.myUsername}` : (state.myNumber || "My ID");
  if ($("myNumberDisplay")) $("myNumberDisplay").textContent = state.myNumber || "Not generated yet";
  if ($("myUsernameDisplay")) $("myUsernameDisplay").textContent = state.myUsername ? `@${state.myUsername}` : "Not set";
  if ($("usernameInput")) {
    if (state.myUsername) $("usernameInput").value = state.myUsername;
    $("usernameInput").disabled = Boolean(state.myUsername);
  }
  if ($("usernameSaveBtn")) {
    $("usernameSaveBtn").disabled = Boolean(state.myUsername);
    $("usernameSaveBtn").textContent = state.myUsername ? "Locked" : "Claim";
  }
  $("profileForm")?.classList.toggle("hidden", !signedIn);
  document.querySelectorAll(".profile-managed").forEach((el) => el.classList.toggle("hidden", signedIn));
  if ($("profileNameInput") && signedIn) $("profileNameInput").value = loadPrefs().name || $("joinName")?.value || "";
  if ($("profileLangSelect") && signedIn) $("profileLangSelect").value = loadPrefs().outputLang || $("joinOutputLang")?.value || "hi-IN";
  $("usernameForm")?.classList.toggle("hidden", !signedIn);
  $("getMyIdBtn")?.classList.toggle("hidden", signedIn);
  $("googleSignInSlot")?.classList.toggle("hidden", signedIn);
}
async function ensureMyId() {
  showToast("Sign in with Google to create your permanent BaatCheet number.");
  return false;
}
function renderHistoryList() {
  const list = $("historyList");
  if (!list) return;
  const items = loadJson(HISTORY_KEY, []);
  if (!items.length) {
    list.innerHTML = `<div class="muted-note">No calls yet. Your completed calls will appear here.</div>`;
    return;
  }
  list.innerHTML = items.map((h) => `
    <div class="history-item">
      <div>
        <strong>${escapeHtml(h.name || "Family Call")}</strong>
        <div class="muted-note">${escapeHtml(h.number || "Guest")} · ${h.callType} · ${h.people} ${h.people === 1 ? "person" : "people"} · ${formatDuration(h.durationSec)} · ${escapeHtml(formatCallTime(h.at))}</div>
      </div>
      <button type="button" class="btn btn-outline btn-sm" data-recall="${escapeHtml(h.roomCode)}">Call</button>
    </div>
  `).join("");
}
function renderContactsList() {
  const list = $("contactsList");
  if (!list) return;
  const items = loadJson(CONTACTS_KEY, []);
  if (!items.length) {
    list.innerHTML = `<div class="muted-note">No saved contacts yet. Search an @username or 8-digit number to save.</div>`;
    return;
  }
  list.innerHTML = items.map((c) => `
    <div class="history-item">
      <div>
        <strong>${escapeHtml(c.name || c.username || c.number)}</strong>
        <div class="muted-note">${c.username ? `@${escapeHtml(c.username)} · ` : ""}${escapeHtml(c.number || "")}</div>
      </div>
          <button type="button" class="btn btn-primary btn-sm" data-dial="${escapeHtml(c.number || "")}" data-peer='${escapeHtml(JSON.stringify(c))}'>Call</button>
    </div>
  `).join("");
}

function voicemailPriority(check) {
  if (check?.urgent || check?.scam || check?.otp) return "urgent";
  if (check?.label && check.label !== "safe") return "important";
  return "normal";
}

function renderVoicemailInbox() {
  const list = $("voicemailInboxList");
  if (!list) return;
  const items = loadJson(VOICEMAILS_KEY, []);
  if (!items.length) {
    list.innerHTML = `<div class="muted-note">No missed-call voicemails yet. Record one above to create your first inbox card.</div>`;
    return;
  }
  list.innerHTML = items.slice(0, 8).map((item) => `
    <article class="voicemail-item">
      <span class="voicemail-priority ${escapeHtml(item.priority || "normal")}">${escapeHtml(item.priority || "normal")}</span>
      <div><strong>${escapeHtml(item.sender || "Family voicemail")}</strong><div class="muted-note">${escapeHtml(formatCallTime(item.at))} · ${escapeHtml(item.detectedLang || "")}</div><p>${escapeHtml(item.original || item.translated || "No transcript")}</p></div>
      <button type="button" class="btn btn-outline btn-sm" data-ask-voicemail="${escapeHtml(item.id)}">Ask</button>
      <button type="button" class="btn btn-outline btn-sm" data-summarize-voicemail="${escapeHtml(item.id)}">Summarize</button>
    </article>`).join("");
}

function renderIncomingRing(messages) {
  const unread = (messages || []).filter((m) => !m.read).length;
  const ring = $("voicemailRingBtn");
  if (!ring) return;
  ring.classList.toggle("hidden", unread === 0);
  $("voicemailRingCount").textContent = String(unread);
  if (unread) showToast(`You have ${unread} new voicemail${unread === 1 ? "" : "s"}.`);
}

async function pollVoicemailInbox() {
  if (!state.authToken) return;
  try {
    const data = await apiPostJson("/api/voicemail/inbox", { token: state.authToken });
    const messages = data.messages || [];
    renderIncomingRing(messages);
    if (messages.length) {
      const local = loadJson(VOICEMAILS_KEY, []);
      const merged = [...messages.map((m) => ({ id: m.id, at: m.at, sender: m.senderName || "Family voicemail", original: m.original, translated: m.translated, detectedLang: m.detectedLang, priority: m.priority })), ...local.filter((x) => !messages.some((m) => m.id === x.id))];
      saveJson(VOICEMAILS_KEY, merged.slice(0, 50));
      renderVoicemailInbox();
    }
  } catch {}
}

async function resolveVoicemailRecipient() {
  const q = $("voicemailRecipient")?.value.trim() || "";
  if (!q) return null;
  const data = await fetch(`/api/directory/search?q=${encodeURIComponent(q)}`).then((r) => r.json()).catch(() => ({ results: [] }));
  const result = data.results?.[0];
  if (!result || (data.results || []).length !== 1) {
    showToast("Choose exactly one registered @username or BaatCheet number.");
    return null;
  }
  $("voicemailRecipient").value = result.username ? `@${result.username}` : result.number;
  showToast(`Recipient found: ${result.name}`);
  return result;
}

async function askAboutVoicemail(item) {
  const question = window.prompt("What do you want to know about this voicemail?");
  if (!question?.trim()) return;
  try {
    const answer = await apiPostJson("/api/voicemail/ask", {
      transcript: item.original || item.translated || "",
      question: question.trim(),
      targetLang: state.outputLang,
    });
    $("summaryTitle").textContent = "Voicemail answer";
    $("summaryContent").innerHTML = `<p>${escapeHtml(answer.answer || "I could not find that in the voicemail.")}</p>`;
    $("summaryModal")?.classList.remove("hidden");
  } catch (err) { showToast(err.message || "Could not answer that question."); }
}

async function summarizeVoicemail(item) {
  try {
    const data = await apiPostJson("/api/voicemail/summarize", {
      transcript: item.original || item.translated || "",
      targetLang: state.outputLang,
    });
    $("summaryTitle").textContent = "Voicemail summary";
    $("summaryContent").innerHTML = `<p>${escapeHtml(data.summary || "No summary available.")}</p>`;
    $("summaryModal")?.classList.remove("hidden");
  } catch (err) { showToast(err.message || "Could not summarize this voicemail."); }
}

const $ = (id) => document.getElementById(id);

function loadPrefs() {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY) || "{}") || {};
  } catch {
    return {};
  }
}

function savePrefs(patch) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify({ ...loadPrefs(), ...patch }));
  } catch {
    // Ignore storage errors
  }
}

function colorForPerson(key) {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return AVATAR_PALETTE[hash % AVATAR_PALETTE.length];
}

function showToast(msg, ms = 4200) {
  const el = $("toastBanner");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add("hidden"), ms);
}

function showPrismAlert(message) {
  let el = $("prismAlert");
  if (!el) {
    el = document.createElement("div");
    el.id = "prismAlert";
    el.className = "prism-alert";
    document.body.appendChild(el);
  }
  el.textContent = `Safety check: ${message}`;
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.remove(), 6500);
}

async function prismCheck(text) {
  if (!text?.trim() || state.prismBusy) return { safe: true };
  state.prismBusy = true;
  try {
    const result = await apiPostJson("/api/prism", { text: text.trim() });
    const blocked = result.scam || result.otp;
    if (result.urgent) showPrismAlert("This message looks urgent. Pause and verify before acting.");
    if (result.otp) showPrismAlert("Possible OTP request detected. Never share a one-time password.");
    else if (result.scam) showPrismAlert("Possible scam language detected. Verify the caller independently.");
    return { ...result, safe: !blocked };
  } catch {
    return { safe: true };
  } finally {
    state.prismBusy = false;
  }
}

function appendCallTranscript(speaker, original, translated) {
  if (!original?.trim() && !translated?.trim()) return;
  state.callTranscript.push({ speaker: speaker || "Family", original: original || translated, translated: translated || original });
  state.callTranscript = state.callTranscript.slice(-40);
}

async function generatePostCallSummary() {
  try {
    const data = await apiPostJson("/api/summarize", { transcripts: state.callTranscript, targetLang: state.outputLang });
    $("summaryTitle").textContent = data.title || "Family Memory Card";
    $("summaryContent").innerHTML = `
      <p>${escapeHtml(data.englishSummary || "A warm family catch-up call.")}</p>
      ${data.nativeSummary ? `<div class="summary-native">${escapeHtml(data.nativeSummary)}</div>` : ""}
      ${Array.isArray(data.highlights) ? `<ul class="summary-highlights">${data.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>` : ""}`;
    $("summaryModal")?.classList.remove("hidden");
  } catch (err) {
    showToast(`Summary unavailable: ${err.message}`);
  }
}

async function handleVoicemailBlob(blob) {
  const lang = $("voicemailLang")?.value || state.outputLang;
  const sourceLang = $("voicemailSourceLang")?.value || "en-IN";
  const status = $("voicemailStatus");
  status?.textContent && (status.textContent = "Transcribing and translating with Sarvam…");
  const form = new FormData();
  form.append("file", blob, "voicemail.webm");
  form.append("sourceLang", sourceLang);
  form.append("targetLangs", lang);
  form.append("tone", "elder");
  form.append("idiomNote", "false");
  try {
    const data = await apiPostForm("/api/translate-speech", form);
    const out = data.outputs?.[lang] || Object.values(data.outputs || {})[0];
    if (!out) throw new Error("No translation returned");
    const resultEl = $("voicemailResult");
    if (resultEl) {
      resultEl.innerHTML = `<label class="voicemail-edit"><strong>Original transcript (edit if a name was misheard)</strong><textarea id="voicemailOriginalEdit">${escapeHtml(data.originalText || "")}</textarea></label><button type="button" id="voicemailRetranslateBtn" class="btn btn-outline btn-sm">Translate corrected text</button><strong style="margin-top:16px">Translated voicemail</strong><div id="voicemailTranslatedText">${escapeHtml(out.translatedText || "")}</div>`;
      resultEl.classList.remove("hidden");
    }
    status?.textContent && (status.textContent = `Voicemail ready to replay in ${langName(lang)}. Speech detected as ${langName(data.detectedLang || sourceLang)}.`);
    if (out.audioBase64) enqueueTtsPlayback(out.audioBase64);
    const safety = await prismCheck(data.originalText || out.translatedText || "");
    const voicemail = {
      id: crypto.randomUUID(), at: Date.now(), sender: state.callPeerName || "Missed call",
      original: data.originalText || "", translated: out.translatedText || "", detectedLang: data.detectedLang || sourceLang,
      priority: voicemailPriority(safety),
    };
    const inbox = loadJson(VOICEMAILS_KEY, []);
    inbox.unshift(voicemail);
    saveJson(VOICEMAILS_KEY, inbox.slice(0, 20));
    renderVoicemailInbox();
    const recipient = state.voicemailRecipient;
    if (recipient) {
      const sent = await apiPostJson("/api/voicemail/put", {
        token: state.authToken,
        recipientNumber: recipient.number,
        original: data.originalText || "",
        translated: out.translatedText || "",
        priority: voicemailPriority(safety),
        detectedLang: data.detectedLang || sourceLang,
      });
      if (sent.ok) showToast(`Voicemail sent to ${recipient.username ? `@${recipient.username}` : recipient.number}.`);
    }
    $("voicemailRetranslateBtn")?.addEventListener("click", async () => {
      const corrected = $("voicemailOriginalEdit")?.value.trim();
      if (!corrected) return;
      const button = $("voicemailRetranslateBtn");
      button.disabled = true;
      button.textContent = "Translating…";
      try {
        const fresh = await apiPostJson("/api/translate", {
          text: corrected,
          sourceLang,
          targetLang: lang,
          tone: "elder",
          speak: true,
          speaker: "anushka",
        });
        $("voicemailTranslatedText").textContent = fresh.translatedText || "";
        if (fresh.audioBase64) enqueueTtsPlayback(fresh.audioBase64);
        status?.textContent && (status.textContent = "Corrected voicemail translated and ready to replay.");
      } catch (err) {
        status?.textContent && (status.textContent = err.message || "Could not re-translate the correction.");
      } finally {
        button.disabled = false;
        button.textContent = "Translate corrected text";
      }
    });
  } catch (err) {
    status?.textContent && (status.textContent = err.message || "Voicemail translation failed.");
  }
}

async function startVoicemailRecording(preResolvedRecipient) {
  if (!state.authToken) { showToast("Sign in with Google to send a voicemail to a registered person."); return false; }
  if (preResolvedRecipient) {
    state.voicemailRecipient = preResolvedRecipient;
  } else {
    state.voicemailRecipient = await resolveVoicemailRecipient();
    if (!state.voicemailRecipient) return false;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    state.voicemailChunks = [];
    const recorder = new MediaRecorder(stream, { audioBitsPerSecond: 128000 });
    state.voicemailRecorder = recorder;
    recorder.ondataavailable = (e) => e.data.size && state.voicemailChunks.push(e.data);
    recorder.onstop = () => { stream.getTracks().forEach((t) => t.stop()); handleVoicemailBlob(new Blob(state.voicemailChunks, { type: "audio/webm" })); };
    recorder.start();
    return true;
  } catch {
    showToast("Microphone permission denied.");
    return false;
  }
}

function stopVoicemailRecording() {
  if (state.voicemailRecorder?.state === "recording") state.voicemailRecorder.stop();
  state.voicemailRecorder = null;
}

function populateSelect(el, items, defaultVal) {
  el.innerHTML = "";
  for (const lang of items) {
    const opt = document.createElement("option");
    opt.value = lang.code;
    opt.textContent = lang.label;
    if (lang.code === defaultVal) opt.selected = true;
    el.appendChild(opt);
  }
}

function langName(code) {
  return LANGUAGES.find((l) => l.code === code)?.label.split(" ")[0] || code;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

async function apiPostJson(url, payload) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, dryRun: state.dryRun }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

async function apiPostForm(url, formData) {
  formData.append("dryRun", String(state.dryRun));
  const res = await fetch(url, { method: "POST", body: formData });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

function base64ToBlobUrl(base64, mime = "audio/wav") {
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  return URL.createObjectURL(new Blob([bytes], { type: mime }));
}

function enqueueTtsPlayback(base64) {
  if (!base64) return;
  state.audioQueue.push(base64);
  if (!state.isPlayingAudio) playNextAudio();
}

function playNextAudio() {
  const next = state.audioQueue.shift();
  if (!next) {
    state.isPlayingAudio = false;
    state.echoGuardActive = false;
    $("echoGuardBadge").classList.add("hidden");
    return;
  }

  state.isPlayingAudio = true;
  state.echoGuardActive = true;
  $("echoGuardBadge").classList.remove("hidden");
  $("echoGuardBadge").textContent = "Echo Guard: Mic Paused";

  const url = base64ToBlobUrl(next);
  const audio = new Audio(url);
  const done = () => {
    URL.revokeObjectURL(url);
    playNextAudio();
  };
  audio.onended = done;
  audio.onerror = done;
  audio.play().catch(done);
}

/* ==================== 1-ON-1 ROOM & WEBRTC ==================== */

function renderVideoGrid() {
  const grid = $("videoGrid");
  grid.innerHTML = "";

  grid.appendChild(
    buildVideoTile({
      id: "self",
      name: `${state.selfName} (You)`,
      outputLang: state.outputLang,
      stream: state.localStream,
      muted: true,
      videoEnabled: state.videoEnabled && Boolean(state.localStream?.getVideoTracks().length),
      micEnabled: state.isRecordingPtt,
    })
  );

  for (const [peerId, entry] of state.peers.entries()) {
    grid.appendChild(
      buildVideoTile({
        id: peerId,
        name: entry.meta.name,
        outputLang: entry.meta.outputLang,
        stream: entry.stream,
        muted: true,
        videoEnabled: entry.meta.videoEnabled && Boolean(entry.stream?.getVideoTracks().length),
        micEnabled: Boolean(entry.meta.micEnabled),
      })
    );
  }

  const count = 1 + state.peers.size;
  if (state.callStartedAt && count > state.callMaxPeers) state.callMaxPeers = count;
  for (const entry of state.peers.values()) {
    if (!state.callPeerName && entry.meta?.name) state.callPeerName = entry.meta.name;
    if (!state.callPeerNumber && entry.meta?.number) state.callPeerNumber = entry.meta.number;
  }
  grid.classList.toggle("group-grid", count > 2);
  $("peerCountBadge").textContent = `${count} in call`;
  const isFull = count >= (state.maxPeers || 2);
  $("activeMeetingUrl").classList.toggle("hidden", isFull);
  $("copyMeetingLinkBtn").classList.toggle("hidden", isFull);
}

function buildVideoTile({ id, name, outputLang, stream, muted, videoEnabled, micEnabled }) {
  const tile = document.createElement("div");
  const bgCls = id === "self" && state.videoBg !== "off" ? ` bg-${state.videoBg}` : "";
  tile.className = `video-tile${micEnabled ? " speaking" : ""}${bgCls}`;
  tile.id = `tile-${id}`;
  const palette = colorForPerson(name + id);

  if (stream && videoEnabled) {
    const video = document.createElement("video");
    video.autoplay = true;
    video.playsInline = true;
    video.muted = muted;
    video.srcObject = stream;
    tile.appendChild(video);
  } else {
    tile.style.background = `linear-gradient(145deg, ${palette.bg}, #131438)`;
    const avatar = document.createElement("div");
    avatar.className = "avatar-fallback";
    avatar.style.background = palette.avatar;
    avatar.textContent = (name[0] || "F").toUpperCase();
    tile.appendChild(avatar);
  }

  const micPill = document.createElement("span");
  micPill.className = `mic-pill ${micEnabled ? "mic-on" : "mic-off"}`;
  micPill.textContent = micEnabled ? "🎙️ Mic On" : "🔇 Mic Off";
  tile.appendChild(micPill);

  const overlay = document.createElement("div");
  overlay.className = "tile-overlay";
  overlay.innerHTML = `<strong>${escapeHtml(name)}</strong><span>${langName(outputLang)}</span>`;
  tile.appendChild(overlay);
  return tile;
}

function createPeerConnection(peerId, initiator) {
  const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
  // Keep a negotiated video slot available when the camera starts off.
  const videoTransceiver = pc.addTransceiver("video", { direction: "sendrecv" });

  if (state.localStream) {
    for (const track of state.localStream.getTracks()) {
      pc.addTrack(track, state.localStream);
    }
  }
  if (!state.localStream?.getVideoTracks().length) {
    videoTransceiver.sender.replaceTrack(null).catch(() => {});
  }

  pc.onicecandidate = (e) => {
    if (e.candidate && state.ws?.readyState === WebSocket.OPEN) {
      state.ws.send(JSON.stringify({ type: "signal", targetId: peerId, signal: { candidate: e.candidate } }));
    }
  };

  pc.ontrack = (e) => {
    const entry = state.peers.get(peerId);
    if (entry) {
      entry.stream = e.streams[0];
      renderVideoGrid();
    }
  };

  if (initiator) {
    pc.createOffer()
      .then((offer) => pc.setLocalDescription(offer))
      .then(() => {
        state.ws?.send(JSON.stringify({ type: "signal", targetId: peerId, signal: { sdp: pc.localDescription } }));
      })
      .catch(() => {});
  }

  return pc;
}

async function handleSignal(fromId, signal) {
  const entry = state.peers.get(fromId);
  if (!entry) return;
  const pc = entry.pc;

  if (signal.sdp) {
    await pc.setRemoteDescription(new RTCSessionDescription(signal.sdp));
    if (signal.sdp.type === "offer") {
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      state.ws?.send(JSON.stringify({ type: "signal", targetId: fromId, signal: { sdp: pc.localDescription } }));
    }
  } else if (signal.candidate) {
    await pc.addIceCandidate(new RTCIceCandidate(signal.candidate));
  }
}

function generateMeetCode() {
  const chars = "abcdefghijkmnpqrstuvwxyz23456789";
  const part = (n) =>
    Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `${part(3)}-${part(3)}-${part(3)}`;
}

function requestStartConfirmation() {
  const name = $("joinName").value.trim();
  if (!name) {
    showToast("Please enter your name first.");
    $("joinName").focus();
    return;
  }
  const outLang = $("joinOutputLang").value;
  const roomType = $("joinRoomType")?.value || "1on1";
  const hasPass = Boolean($("joinPasscode").value.trim());

  $("confirmJoinTitle").textContent = roomType === "group" ? "Start Group Call?" : "Start 1-on-1 Call?";
  $("confirmSummary").innerHTML = `
    <div><strong>Name:</strong> ${escapeHtml(name)}</div>
    <div><strong>Call Type:</strong> ${roomType === "group" ? "Group / Family voice call (up to 6)" : "1-on-1 voice call"}</div>
    <div><strong>Passcode:</strong> ${hasPass ? "Protected" : "Open"}</div>
    <div><strong>Language:</strong> ${langName(outLang)}</div>
    <div><strong>Mic:</strong> On · <strong>Camera:</strong> Off</div>
  `;
  $("confirmJoinModal").classList.remove("hidden");
}

function startCallSession(customRoom = "", peer = null) {
  const name = $("joinName").value.trim();
  if (!name) {
    showToast("Please enter your name first.");
    $("joinName").focus();
    return;
  }
  state.selfName = name;
  state.roomCode = (customRoom || generateMeetCode()).replace(/[^a-zA-Z0-9_-]/g, "-");
  state.passcode = $("joinPasscode").value.trim();
  state.outputLang = $("joinOutputLang").value;
  state.roomType = $("joinRoomType")?.value === "group" ? "group" : "1on1";
  state.maxPeers = state.roomType === "group" ? 6 : 2;
  state.videoEnabled = false;
  state.localStream = null;
  state.callStartedAt = Date.now();
  state.callUsedVideo = false;
  state.callMaxPeers = 1;
  state.callTranscript = [];
  state.callPeerName = peer?.name || state.pendingPeer?.name || "";
  state.callPeerNumber = peer?.number || state.pendingPeer?.number || "";
  state.pendingPeer = null;
  savePrefs({ name: state.selfName, outputLang: state.outputLang });
  applyAppLanguage(state.outputLang);

  history.pushState({}, "", `/${encodeURIComponent(state.roomCode)}${document.body.classList.contains("elder-mode") ? "?mode=elder" : ""}`);

  $("liveOutputLang").value = state.outputLang;
  $("activeRoomLabel").textContent = state.roomType === "group" ? "Group Family Call" : "1-on-1 Call";
  $("activeMeetingUrl").textContent = `${location.origin}/${encodeURIComponent(state.roomCode)}`;
  $("toggleCamBtn").textContent = "Camera: Off";

  const proto = location.protocol === "https:" ? "wss:" : "ws:";
  const peerId = crypto.randomUUID().slice(0, 8);
  const wsUrl = `${proto}//${location.host}/ws/${encodeURIComponent(state.roomCode)}?id=${peerId}&name=${encodeURIComponent(state.selfName)}&number=${encodeURIComponent(state.myNumber || "")}&username=${encodeURIComponent(state.myUsername || "")}&inputLang=auto&outputLang=${state.outputLang}&roomType=${state.roomType}&video=false&passcode=${encodeURIComponent(state.passcode)}`;

  const ws = new WebSocket(wsUrl);
  state.ws = ws;
  state.noAnswerTimer = setTimeout(() => {
    if (state.peers.size === 0 && state.ws?.readyState === WebSocket.OPEN) $("missedCallModal")?.classList.remove("hidden");
  }, 20000);

  ws.onmessage = async (event) => {
    const msg = JSON.parse(event.data);
    if (msg.type === "room-state") {
      state.selfId = msg.selfId;
      state.roomType = msg.roomType === "group" ? "group" : "1on1";
      state.maxPeers = Number(msg.maxPeers || (state.roomType === "group" ? 6 : 2));
      $("activeRoomLabel").textContent = state.roomType === "group" ? "Group Family Call" : "1-on-1 Call";
      for (const peer of msg.peers) {
        const pc = createPeerConnection(peer.id, true);
        state.peers.set(peer.id, { meta: peer, pc, stream: null });
      }
      if (state.peers.size) { clearTimeout(state.noAnswerTimer); state.noAnswerTimer = null; }
      renderVideoGrid();
    } else if (msg.type === "peer-joined") {
      clearTimeout(state.noAnswerTimer);
      state.noAnswerTimer = null;
      const pc = createPeerConnection(msg.peer.id, false);
      state.peers.set(msg.peer.id, { meta: msg.peer, pc, stream: null });
      renderVideoGrid();
      showToast(`${msg.peer.name} joined the call`);
    } else if (msg.type === "peer-updated") {
      const entry = state.peers.get(msg.peer.id);
      if (entry) {
        entry.meta = msg.peer;
        renderVideoGrid();
      }
    } else if (msg.type === "peer-left") {
      const entry = state.peers.get(msg.peerId);
      if (entry) {
        entry.pc.close();
        state.peers.delete(msg.peerId);
        renderVideoGrid();
      }
    } else if (msg.type === "signal") {
      await handleSignal(msg.fromId, msg.signal);
    } else if (msg.type === "translated-utterance") {
      displayIncomingUtterance(msg);
    }
  };

  ws.onclose = (ev) => {
    if (ev.code === 1006 || ev.code === 1008) {
      showToast("Could not join room (check room passcode or 1-on-1 capacity).");
    }
  };
  ws.onerror = () => showToast("Room connection failed — check passcode or network.");

  document.body.classList.add("in-meeting");
  $("callLobby").classList.add("hidden");
  $("joinInviteScreen").classList.add("hidden");
  $("callRoom").classList.remove("hidden");
  renderVideoGrid();

  // Start with Mic: On by default (with noise filtering & silence-skipping)
  if (!state.isRecordingPtt) {
    togglePttRecording();
  }
}

function displayIncomingUtterance(msg) {
  $("subSpeaker").textContent = msg.fromName;
  $("subNative").textContent = msg.translatedText || msg.originalText;
  appendChatBubble(msg.fromName, msg.translatedText || msg.originalText);
  appendCallTranscript(msg.fromName, msg.originalText, msg.translatedText);
  prismCheck(msg.originalText || msg.translatedText);
  if (msg.audioBase64) enqueueTtsPlayback(msg.audioBase64);
}

function appendChatBubble(sender, text) {
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  bubble.innerHTML = `<strong>${escapeHtml(sender)}:</strong> ${escapeHtml(text)}`;
  $("chatLog").appendChild(bubble);
  $("chatLog").scrollTop = $("chatLog").scrollHeight;
}

function getTargetLangs() {
  const langs = new Set();
  for (const entry of state.peers.values()) {
    langs.add(entry.meta.outputLang);
  }
  if (langs.size === 0) langs.add(state.outputLang);
  return [...langs];
}

async function processRecordedUtterance(audioBlob) {
  const targetLangs = getTargetLangs();
  const form = new FormData();
  form.append("file", audioBlob, "utterance.webm");
  form.append("sourceLang", "auto");
  form.append("targetLangs", targetLangs.join(","));
  form.append("tone", "elder");
  form.append("idiomNote", "false");

  try {
    const data = await apiPostForm("/api/translate-speech", form);
    if (!data.originalText) {
      showToast("Didn't catch speech — try speaking a bit closer to the mic.");
      return;
    }

    const selfPreview = data.outputs[state.outputLang] || Object.values(data.outputs)[0];
    const safety = await prismCheck(data.originalText);
    if (!safety.safe) return;
    appendCallTranscript(`${state.selfName} (You)`, data.originalText, selfPreview?.translatedText || data.originalText);
    $("subSpeaker").textContent = `${state.selfName} (You)`;
    $("subNative").textContent = selfPreview?.translatedText || data.originalText;

    // Never play your own speech back to yourself; only send to the other caller
    for (const [peerId, entry] of state.peers.entries()) {
      const out = data.outputs[entry.meta.outputLang] || {
        translatedText: data.originalText,
        audioBase64: "",
      };
      state.ws?.send(
        JSON.stringify({
          type: "translated-utterance",
          targetId: peerId,
          sourceLang: data.detectedLang || "auto",
          targetLang: entry.meta.outputLang,
          originalText: data.originalText,
          translatedText: out.translatedText,
          audioBase64: out.audioBase64,
        })
      );
    }
  } catch (err) {
    showToast(err.message);
  }
}

let vadTimer = null;
let vadCtx = null;

async function releaseMicHardware() {
  clearInterval(vadTimer);
  vadTimer = null;
  if (vadCtx) {
    await vadCtx.close().catch(() => {});
    vadCtx = null;
  }
  for (const entry of state.peers.values()) {
    const sender = entry.pc.getSenders().find((s) => s.track?.kind === "audio");
    if (sender) await sender.replaceTrack(null).catch(() => {});
  }
  state.localStream?.getAudioTracks().forEach((t) => {
    t.stop();
    state.localStream.removeTrack(t);
  });
}

function recordSingleUtterance(filteredStream) {
  if (state.mediaRecorder?.state === "recording") return;
  state.audioChunks = [];
  const mr = new MediaRecorder(filteredStream);
  state.mediaRecorder = mr;

  mr.ondataavailable = (e) => {
    if (e.data.size > 0) state.audioChunks.push(e.data);
  };
  mr.onstop = () => {
    const blob = new Blob(state.audioChunks, { type: "audio/webm" });
    if (blob.size > 800) processRecordedUtterance(blob);
  };
  mr.start();
}

async function togglePttRecording() {
  if (state.echoGuardActive) {
    showToast("Echo Guard active — waiting for voice playback to finish.");
    return;
  }

  if (state.isRecordingPtt) {
    state.isRecordingPtt = false;
    $("pttBtn").classList.remove("recording");
    $("pttLabel").textContent = "Mic: Off";
    if (state.ws?.readyState === WebSocket.OPEN) {
      state.ws.send(JSON.stringify({ type: "lang-update", micEnabled: false }));
    }
    renderVideoGrid();
    if (state.mediaRecorder?.state === "recording") {
      state.mediaRecorder.stop();
    }
    await releaseMicHardware();
    return;
  }

  try {
    const micStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
        channelCount: 1,
      },
    });
    const audioTrack = micStream.getAudioTracks()[0];
    if (!audioTrack) return;
    if (!state.localStream) state.localStream = new MediaStream();
    state.localStream.addTrack(audioTrack);
  } catch {
    showToast("Microphone permission denied.");
    return;
  }

  const rawAudioStream = new MediaStream(state.localStream.getAudioTracks());
  state.isRecordingPtt = true;
  $("pttBtn").classList.add("recording");
  $("pttLabel").textContent = "Mic: On";
  if (state.ws?.readyState === WebSocket.OPEN) {
    state.ws.send(JSON.stringify({ type: "lang-update", micEnabled: true }));
  }
  renderVideoGrid();

  // Noise-filtered audio graph + speech-only recording (0 audio sent during silence)
  try {
    vadCtx = new AudioContext();
    if (vadCtx.state === "suspended") await vadCtx.resume();
    const src = vadCtx.createMediaStreamSource(rawAudioStream);

    // Band-pass voice cleanup: remove <85Hz fan/AC hum & >4kHz hiss
    const highpass = vadCtx.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.value = 85;

    const lowpass = vadCtx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 4000;

    const compressor = vadCtx.createDynamicsCompressor();
    compressor.threshold.value = -24;
    compressor.knee.value = 18;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.15;

    const dest = vadCtx.createMediaStreamDestination();
    const analyser = vadCtx.createAnalyser();
    analyser.fftSize = 1024;

    src.connect(highpass);
    highpass.connect(lowpass);
    if (state.audioEnhance) {
      lowpass.connect(compressor);
      compressor.connect(analyser);
      compressor.connect(dest);
    } else {
      lowpass.connect(analyser);
      lowpass.connect(dest);
    }

    const buf = new Uint8Array(analyser.fftSize);
    let voiceFrames = 0;
    let silenceMs = 0;
    let activeMs = 0;

    vadTimer = setInterval(() => {
      if (!state.isRecordingPtt || state.echoGuardActive) {
        if (state.mediaRecorder?.state === "recording") state.mediaRecorder.stop();
        voiceFrames = 0;
        silenceMs = 0;
        return;
      }

      analyser.getByteTimeDomainData(buf);
      let sumSq = 0;
      for (let i = 0; i < buf.length; i++) {
        const v = (buf[i] - 128) / 128;
        sumSq += v * v;
      }
      const rms = Math.sqrt(sumSq / buf.length);

      if (rms > 0.025) {
        voiceFrames++;
        silenceMs = 0;
        // Start recording only after ~250ms of real speech (ignores clicks/pops)
        if (voiceFrames >= 2 && state.mediaRecorder?.state !== "recording") {
          activeMs = 0;
          recordSingleUtterance(dest.stream);
        }
      } else if (state.mediaRecorder?.state === "recording") {
        silenceMs += 150;
        activeMs += 150;
        if (silenceMs >= 1200 || activeMs >= 20000) {
          voiceFrames = 0;
          silenceMs = 0;
          activeMs = 0;
          state.mediaRecorder.stop();
        }
      } else {
        voiceFrames = 0;
      }
    }, 150);
  } catch {
    // Fallback if AudioContext unavailable
    recordSingleUtterance(rawAudioStream);
  }
}

async function sendTextMessageToRoom(text) {
  const safety = await prismCheck(text);
  if (!safety.safe) return;
  const targetLangs = getTargetLangs();
  for (const targetLang of targetLangs) {
    try {
      const res = await apiPostJson("/api/translate", {
        text,
        sourceLang: "auto",
        targetLang,
        tone: "elder",
        idiomNote: false,
        speak: true,
      });

      for (const [peerId, entry] of state.peers.entries()) {
        if (entry.meta.outputLang !== targetLang) continue;
        state.ws?.send(
          JSON.stringify({
            type: "translated-utterance",
            targetId: peerId,
            sourceLang: "auto",
            targetLang,
            originalText: text,
            translatedText: res.translatedText,
            audioBase64: res.audioBase64,
          })
        );
      }

      appendCallTranscript(`${state.selfName} (You)`, text, res.translatedText || text);

      if (state.peers.size === 0) {
        $("subSpeaker").textContent = `${state.selfName} (You)`;
        $("subNative").textContent = res.translatedText || text;
        appendChatBubble(`${state.selfName} (You)`, res.translatedText || text);
      } else {
        appendChatBubble(`${state.selfName} (You)`, res.translatedText || text);
      }
    } catch (err) {
      showToast(err.message);
    }
  }
}

function endCall() {
  clearTimeout(state.noAnswerTimer);
  state.noAnswerTimer = null;
  if (state.callStartedAt > 0) {
    const durationSec = Math.max(1, (Date.now() - state.callStartedAt) / 1000);
    const items = loadJson(HISTORY_KEY, []);
    items.unshift({
      roomCode: state.roomCode,
      name: state.callPeerName || (state.roomType === "group" ? "Group Family Call" : "Guest"),
      number: state.callPeerNumber || "Guest",
      people: state.callMaxPeers || 1,
      durationSec,
      callType: state.callUsedVideo ? "Video Call" : "Voice Call",
      at: Date.now(),
    });
    saveJson(HISTORY_KEY, items.slice(0, 50));
    state.callStartedAt = 0;
  }
  state.isRecordingPtt = false;
  if (state.mediaRecorder?.state === "recording") state.mediaRecorder.stop();
  releaseMicHardware();
  for (const entry of state.peers.values()) entry.pc.close();
  state.peers.clear();
  state.ws?.close();
  state.localStream?.getTracks().forEach((t) => t.stop());
  state.localStream = null;
  state.videoEnabled = false;
  $("effectsPopover")?.classList.add("hidden");
  document.body.classList.remove("in-meeting");
  history.pushState({}, "", "/");
  $("callRoom").classList.add("hidden");
  $("callLobby").classList.remove("hidden");
  showToast("Call ended.");
  if (state.callTranscript.length) setTimeout(() => generatePostCallSummary(), 200);
}

/* ==================== BOOTSTRAP ==================== */

async function init() {
  const prefs = loadPrefs();
  const defOut = prefs.outputLang || "hi-IN";
  state.authProvider = prefs.authProvider === "google" ? "google" : "";
  state.myNumber = state.authProvider ? (prefs.myNumber || "") : "";
  state.myUsername = state.authProvider ? (prefs.myUsername || "") : "";
  state.authToken = prefs.authToken || "";
  updateAccountUi();
  if (prefs.name) {
    $("joinName").value = prefs.name;
    $("inviteName").value = prefs.name;
  }

  // Load public config & render Google Sign-In button if GOOGLE_CLIENT_ID is configured
  fetch("/api/config")
    .then((r) => r.json())
    .then((cfg) => {
      if (!cfg?.googleClientId) return;
      const tryRender = () => {
        const slot = $("googleSignInSlot");
        if (!slot) return false;
        if (state.authProvider === "google" && state.authToken) {
          slot.innerHTML = "";
          slot.classList.add("hidden");
          return true;
        }
        if (!window.google?.accounts?.id) return false;
        window.google.accounts.id.initialize({
          client_id: cfg.googleClientId,
          callback: async (resp) => {
            if (!resp?.credential) return;
            try {
              const r = await fetch("/api/auth/google", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  credential: resp.credential,
                  name: $("joinName")?.value.trim() || state.selfName || "",
                  outputLang: $("joinOutputLang")?.value || state.outputLang || "hi-IN",
                }),
              });
              const data = await r.json();
              if (!r.ok || !data.number) {
                showToast(data.error || "Google sign-in failed.");
                return;
              }
              state.myNumber = data.number;
              state.myUsername = data.username || "";
              state.authToken = data.token || "";
              state.authProvider = "google";
              if (data.name && !$("joinName").value.trim()) $("joinName").value = data.name;
              savePrefs({ myNumber: state.myNumber, myUsername: state.myUsername, authToken: state.authToken, authProvider: "google", name: data.name || state.selfName });
              updateAccountUi();
              showToast(`Signed in! Your unique BaatCheet ID: ${state.myNumber}`);
            } catch {
              showToast("Google sign-in failed.");
            }
          },
        });
        slot.innerHTML = "";
        window.google.accounts.id.renderButton(slot, {
          theme: "outline",
          size: "large",
          width: 320,
          text: "signin_with",
        });
        slot.style.marginBottom = "10px";
        return true;
      };
      if (!tryRender()) {
        const t = setInterval(() => {
          if (tryRender()) clearInterval(t);
        }, 400);
        setTimeout(() => clearInterval(t), 10000);
      }
    })
    .catch(() => {});

  populateSelect($("joinOutputLang"), LANGUAGES, defOut);
  populateSelect($("inviteOutputLang"), LANGUAGES, defOut);
  populateSelect($("liveOutputLang"), LANGUAGES, defOut);
  populateSelect($("profileLangSelect"), LANGUAGES, defOut);
  populateSelect($("voicemailLang"), LANGUAGES, defOut);
  populateSelect($("voicemailSourceLang"), [{ code: "auto", label: "Auto detect" }, ...LANGUAGES], "en-IN");
  populateSelect($("missedCallLang"), LANGUAGES, defOut);
  renderVoicemailInbox();
  applyAppLanguage(defOut);

  // HOME / CONTACTS TAB SWITCHING
  document.querySelectorAll(".home-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".home-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      document.querySelectorAll(".home-tab-panel").forEach((p) => p.classList.add("hidden"));
      const panel = $("tab-" + tab.dataset.tab);
      if (panel) panel.classList.remove("hidden");
    });
  });
  updateAccountUi();

  const params = new URLSearchParams(location.search);
  const pathCode = location.pathname.replace(/^\/+|\/+$/g, "");
  const invitedRoom = params.get("room") || (pathCode && !pathCode.includes(".") ? pathCode : "");
  if (params.get("mode") === "elder") document.body.classList.add("elder-mode");
  if (invitedRoom) {
    state.roomCode = invitedRoom;
    $("callLobby").classList.add("hidden");
    $("joinInviteScreen").classList.remove("hidden");
    fetch(`/api/room-info/${encodeURIComponent(invitedRoom)}`)
      .then((r) => r.json())
      .then((info) => {
        const joinBtn = $("inviteJoinForm").querySelector('button[type="submit"]');
        if (info.full) {
          $("inviteRoomHeading").textContent = "Call is Full";
          $("inviteRoomSub").textContent =
            info.roomType === "group"
              ? "This group call has reached its 6-person limit."
              : "Two people are already in this 1-on-1 call. Wait until someone leaves.";
          $("invitePasscodeWrap").classList.add("hidden");
          if (joinBtn) joinBtn.disabled = true;
        } else if (info.active && info.hostName) {
          $("inviteRoomHeading").textContent = `${info.hostName} invited you`;
          $("inviteRoomSub").textContent = info.hasPasscode
            ? "This call is passcode protected. Enter your name and passcode to join."
            : "Enter your name and preferred language to join the call.";
          $("invitePasscodeWrap").classList.toggle("hidden", !info.hasPasscode);
          $("invitePasscode").required = Boolean(info.hasPasscode);
          if (joinBtn) joinBtn.disabled = false;
        } else {
          $("inviteRoomHeading").textContent = "Join 1-on-1 Call";
          $("invitePasscodeWrap").classList.remove("hidden");
          if (joinBtn) joinBtn.disabled = false;
        }
      })
      .catch(() => {
        $("invitePasscodeWrap").classList.remove("hidden");
      });
  }

  try {
    const health = await fetch("/api/health").then((r) => r.json());
    state.dryRun = health.mode !== "live";
  } catch {
    // Offline fallback
  }

  ["joinName", "joinOutputLang"].forEach((id) => {
    $(id).addEventListener("change", () => {
      const lang = $("joinOutputLang").value;
      savePrefs({ name: $("joinName").value.trim(), outputLang: lang });
      applyAppLanguage(lang);
    });
  });

  $("joinRoomType")?.addEventListener("change", updateStartButtonLabel);

  $("startCallCardBtn").addEventListener("click", requestStartConfirmation);
  $("enterCodeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("joinName").value.trim();
    if (!name) {
      showToast("Please enter your name first.");
      $("joinName").focus();
      return;
    }
    const raw = $("enterCodeInput").value.trim();
    if (!raw) {
      showToast("Enter a call code or link.");
      $("enterCodeInput").focus();
      return;
    }
    let code = raw;
    try {
      if (raw.includes("://")) {
        const u = new URL(raw);
        code = u.searchParams.get("room") || u.pathname.replace(/^\/+|\/+$/g, "");
      }
    } catch {
      // Use raw as code
    }
    code = code.replace(/[^a-zA-Z0-9_-]/g, "");
    if (!code) {
      showToast("Invalid call code.");
      return;
    }
    startCallSession(code);
  });
  $("confirmStartBtn").addEventListener("click", () => {
    $("confirmJoinModal").classList.add("hidden");
    startCallSession();
  });
  const closeConfirm = () => $("confirmJoinModal").classList.add("hidden");
  $("closeConfirmModal").addEventListener("click", closeConfirm);
  $("cancelConfirmBtn").addEventListener("click", closeConfirm);

  $("inviteJoinForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const invName = $("inviteName").value.trim();
    if (!invName) {
      showToast("Please enter your name first.");
      $("inviteName").focus();
      return;
    }
    $("joinName").value = invName;
    $("joinOutputLang").value = $("inviteOutputLang").value;
    $("joinPasscode").value = $("invitePasscode").value;
    startCallSession(state.roomCode);
  });
  $("inviteBackHomeBtn").addEventListener("click", () => {
    history.pushState({}, "", "/");
    $("joinInviteScreen").classList.add("hidden");
    $("callLobby").classList.remove("hidden");
  });

  $("pttBtn").addEventListener("click", togglePttRecording);
  $("endCallBtn").addEventListener("click", endCall);

  $("liveOutputLang").addEventListener("change", (e) => {
    state.outputLang = e.target.value;
    $("joinOutputLang").value = state.outputLang;
    savePrefs({ outputLang: state.outputLang });
    applyAppLanguage(state.outputLang);
    state.ws?.send(JSON.stringify({ type: "lang-update", outputLang: state.outputLang }));
    renderVideoGrid();
  });

  async function enableLocalCameraNow() {
    state.videoEnabled = true;
    try {
      const camStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 } },
      });
      const vidTrack = camStream.getVideoTracks()[0];
      if (vidTrack) {
        state.callUsedVideo = true;
        if (!state.localStream) state.localStream = new MediaStream();
        state.localStream.addTrack(vidTrack);
        for (const entry of state.peers.values()) {
          const sender = entry.pc.getTransceivers().find((t) => t.receiver.track?.kind === "video")?.sender;
          if (sender) await sender.replaceTrack(vidTrack);
          else entry.pc.addTrack(vidTrack, state.localStream);
        }
      }
    } catch {
      state.videoEnabled = false;
      showToast("Camera unavailable.");
    }
    $("toggleCamBtn").textContent = `Camera: ${state.videoEnabled ? "On" : "Off"}`;
    if (state.ws?.readyState === WebSocket.OPEN) {
      state.ws.send(JSON.stringify({ type: "lang-update", videoEnabled: state.videoEnabled }));
    }
    renderVideoGrid();
  }

  $("toggleCamBtn").addEventListener("click", async () => {
    if (!state.videoEnabled) {
      $("confirmCamModal")?.classList.remove("hidden");
      return;
    }
    state.videoEnabled = false;
    for (const entry of state.peers.values()) {
      const sender = entry.pc.getTransceivers().find((t) => t.receiver.track?.kind === "video")?.sender;
      if (sender) await sender.replaceTrack(null).catch(() => {});
    }
    state.localStream?.getVideoTracks().forEach((t) => {
      t.stop();
      state.localStream.removeTrack(t);
    });
    $("toggleCamBtn").textContent = "Camera: Off";
    if (state.ws?.readyState === WebSocket.OPEN) {
      state.ws.send(JSON.stringify({ type: "lang-update", videoEnabled: false }));
    }
    renderVideoGrid();
  });

  $("confirmCamBtn")?.addEventListener("click", () => {
    $("confirmCamModal")?.classList.add("hidden");
    enableLocalCameraNow();
  });
  const closeCam = () => $("confirmCamModal")?.classList.add("hidden");
  $("cancelCamBtn")?.addEventListener("click", closeCam);
  $("closeCamModal")?.addEventListener("click", closeCam);

  // Account & 8-digit number modal
  $("openAccountBtn")?.addEventListener("click", () => {
    $("accountModal")?.classList.remove("hidden");
  });
  $("closeAccountModal")?.addEventListener("click", () => $("accountModal")?.classList.add("hidden"));
  $("getMyIdBtn")?.addEventListener("click", () => {
    if (state.myNumber) showToast(`Your BaatCheet ID: ${state.myNumber}`);
    else showToast("Sign in with Google to create your permanent BaatCheet number.");
  });
  $("usernameForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state.authToken || !state.myNumber) {
      showToast("Sign in with Google before claiming an @username.");
      return;
    }
    const u = $("usernameInput").value.trim().toLowerCase().replace(/^@/, "");
    const r = await fetch("/api/directory/username", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: state.authToken, username: u }),
    });
    const data = await r.json();
    if (!r.ok) { showToast(data.error || "Could not save username."); return; }
    state.myUsername = data.username;
    savePrefs({ myUsername: state.myUsername });
    updateAccountUi();
    showToast(`Saved @${state.myUsername}`);
  });
  $("profileForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (state.authProvider !== "google") return;
    const name = $("profileNameInput")?.value.trim() || "Family Member";
    const lang = $("profileLangSelect")?.value || "hi-IN";
    $("joinName").value = name;
    $("joinOutputLang").value = lang;
    state.outputLang = lang;
    savePrefs({ name, outputLang: lang });
    applyAppLanguage(lang);
    updateAccountUi();
    showToast("Profile saved.");
  });

  // Translated voicemail and post-call summary
  // Voicemail recording is now triggered only via the missed-call modal (no standalone composer on homepage)
  $("voicemailRingBtn")?.addEventListener("click", () => {
    renderVoicemailInbox();
  });
  setInterval(pollVoicemailInbox, 30000);
  pollVoicemailInbox();
  $("voicemailInboxList")?.addEventListener("click", (e) => {
    const askBtn = e.target.closest("[data-ask-voicemail]");
    if (askBtn) {
      const item = loadJson(VOICEMAILS_KEY, []).find((v) => v.id === askBtn.dataset.askVoicemail);
      if (item) askAboutVoicemail(item);
      return;
    }
    const sumBtn = e.target.closest("[data-summarize-voicemail]");
    if (sumBtn) {
      const item = loadJson(VOICEMAILS_KEY, []).find((v) => v.id === sumBtn.dataset.summarizeVoicemail);
      if (item) summarizeVoicemail(item);
    }
  });
  const closeSummary = () => $("summaryModal")?.classList.add("hidden");
  $("closeSummaryModal")?.addEventListener("click", closeSummary);
  $("summaryModal")?.addEventListener("click", (e) => {
    if (e.target === $("summaryModal")) closeSummary();
  });
  const closeMissed = () => $("missedCallModal")?.classList.add("hidden");
  $("closeMissedCallModal")?.addEventListener("click", closeMissed);
  $("cancelMissedCallBtn")?.addEventListener("click", closeMissed);
  $("leaveMissedVoicemailBtn")?.addEventListener("click", async () => {
    closeMissed();
    endCall();
    $("missedCallPrompt")?.classList.add("hidden");
    $("missedCallRecording")?.classList.remove("hidden");
    $("missedCallPeerName").textContent = state.callPeerName || "Missed caller";
    $("missedCallLang").value = state.outputLang;
    const recipient = state.callPeerNumber ? { number: state.callPeerNumber, name: state.callPeerName || "Missed caller" } : null;
    if (!recipient) {
      showToast("No caller to send voicemail to.");
      $("missedCallRecording")?.classList.add("hidden");
      return;
    }
    const started = await startVoicemailRecording(recipient);
    if (!started) {
      $("missedCallRecording")?.classList.add("hidden");
      $("missedCallPrompt")?.classList.remove("hidden");
    }
  });

  $("missedCallStopBtn")?.addEventListener("click", () => {
    if (state.voicemailRecorder?.state === "recording") state.voicemailRecorder.stop();
    state.voicemailRecorder = null;
    $("missedCallRecording")?.classList.add("hidden");
    $("missedCallPrompt")?.classList.remove("hidden");
    $("missedCallStatus").textContent = "Voicemail sent.";
    setTimeout(() => { $("missedCallStatus").textContent = ""; }, 3000);
  });

  // Search / Dial bar
  async function runDirSearch() {
    const q = $("dirSearchInput")?.value.trim() || "";
    const box = $("dirSearchResults");
    if (!q || !box) { box?.classList.add("hidden"); return; }
    const data = await fetch(`/api/directory/search?q=${encodeURIComponent(q)}`).then((r) => r.json()).catch(() => ({ results: [] }));
    box.classList.remove("hidden");
    if (!data.results?.length) {
      box.innerHTML = `<div class="muted-note">No matching @username or 8-digit number found.</div>`;
      return;
    }
    box.innerHTML = data.results.map((u) => `
      <div class="dir-item">
        <div>
          <strong>${escapeHtml(u.name)}</strong> ${u.username ? `<span>@${escapeHtml(u.username)}</span>` : ""}
          <div class="muted-note">${escapeHtml(u.number)}</div>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-outline btn-sm" data-save-contact='${escapeHtml(JSON.stringify(u))}'>Save</button>
          <button type="button" class="btn btn-primary btn-sm" data-dial="${escapeHtml(u.number)}" data-peer='${escapeHtml(JSON.stringify(u))}'>Call</button>
        </div>
      </div>
    `).join("");
  }
  $("dirSearchBtn")?.addEventListener("click", runDirSearch);
  $("dirSearchInput")?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); runDirSearch(); } });
  $("dirSearchResults")?.addEventListener("click", (e) => {
    const saveBtn = e.target.closest("[data-save-contact]");
    if (saveBtn) {
      const c = JSON.parse(saveBtn.dataset.saveContact);
      const list = loadJson(CONTACTS_KEY, []).filter((x) => x.number !== c.number);
      list.unshift(c);
      saveJson(CONTACTS_KEY, list);
      showToast(`Saved ${c.name} to Contacts.`);
      return;
    }
    const dialBtn = e.target.closest("[data-dial]");
    if (dialBtn) {
      const peer = JSON.parse(dialBtn.dataset.peer || "{}");
      startCallSession(`num-${dialBtn.dataset.dial.replace(/\D/g, "")}`, peer);
    }
  });

  // History & Contacts modal
  $("openHistoryBtn")?.addEventListener("click", () => {
    $("tabHistoryBtn")?.classList.add("active");
    $("tabContactsBtn")?.classList.remove("active");
    $("historyList")?.classList.remove("hidden");
    $("contactsList")?.classList.add("hidden");
    renderHistoryList();
    renderContactsList();
    $("historyModal")?.classList.remove("hidden");
  });
  $("closeHistoryModal")?.addEventListener("click", () => $("historyModal")?.classList.add("hidden"));
  $("tabHistoryBtn")?.addEventListener("click", () => {
    $("tabHistoryBtn").classList.add("active");
    $("tabContactsBtn").classList.remove("active");
    $("historyList").classList.remove("hidden");
    $("contactsList").classList.add("hidden");
  });
  $("tabContactsBtn")?.addEventListener("click", () => {
    $("tabContactsBtn").classList.add("active");
    $("tabHistoryBtn").classList.remove("active");
    $("contactsList").classList.remove("hidden");
    $("historyList").classList.add("hidden");
  });
  $("historyModal")?.addEventListener("click", (e) => {
    const recall = e.target.closest("[data-recall]");
    if (recall) {
      $("historyModal").classList.add("hidden");
      const historyItem = loadJson(HISTORY_KEY, []).find((item) => item.roomCode === recall.dataset.recall);
      startCallSession(recall.dataset.recall, historyItem || null);
    }
    const dial = e.target.closest("[data-dial]");
    if (dial) {
      $("historyModal").classList.add("hidden");
      const peer = JSON.parse(dial.dataset.peer || "{}");
      startCallSession(`num-${dial.dataset.dial.replace(/\D/g, "")}`, peer);
    }
  });

  $("toggleChatBtn").addEventListener("click", () => $("textChatDrawer").classList.toggle("hidden"));
  $("closeChatDrawer").addEventListener("click", () => $("textChatDrawer").classList.add("hidden"));

  $("toggleEffectsBtn")?.addEventListener("click", () => {
    $("effectsPopover")?.classList.toggle("hidden");
  });

  $("bgPresetPills")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".effect-pill");
    if (!btn) return;
    state.videoBg = btn.dataset.bg || "off";
    $("bgPresetPills").querySelectorAll(".effect-pill").forEach((el) => {
      el.classList.toggle("active", el === btn);
    });
    renderVideoGrid();
    showToast(`Video background: ${btn.textContent}`);
  });

  $("audioEnhanceToggle")?.addEventListener("change", (e) => {
    state.audioEnhance = e.target.checked;
    showToast(state.audioEnhance ? "Studio Voice Clarity enabled." : "Studio Voice Clarity off.");
  });

  $("inCallTextForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = $("inCallTextInput").value.trim();
    if (!val) return;
    $("inCallTextInput").value = "";
    sendTextMessageToRoom(val);
  });

  $("copyMeetingLinkBtn").addEventListener("click", () => {
    const link = `${location.origin}/${encodeURIComponent(state.roomCode || generateMeetCode())}`;
    navigator.clipboard.writeText(link).then(() => showToast("Call link copied!"));
  });

  // --- App level tabs: Home | Contacts ---
  function showAppTab(tabId) {
    document.querySelectorAll(".app-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("hidden", p.id !== `tab-${tabId}`);
    });
    if (tabId === "contacts") renderContactsList();
  }
  document.querySelectorAll(".app-tab").forEach((btn) => {
    btn.addEventListener("click", () => showAppTab(btn.dataset.tab));
  });

  // --- Contacts page directory search ---
  async function runContactsSearch() {
    const q = $("contactsSearchInput")?.value.trim() || "";
    const box = $("contactsSearchResults");
    if (!q || !box) { box?.classList.add("hidden"); return; }
    const data = await fetch(`/api/directory/search?q=${encodeURIComponent(q)}`).then((r) => r.json()).catch(() => ({ results: [] }));
    box.classList.remove("hidden");
    if (!data.results?.length) {
      box.innerHTML = `<div class="muted-note">No matching @username or 8-digit number found.</div>`;
      return;
    }
    box.innerHTML = data.results.map((u) => `
      <div class="dir-item">
        <div>
          <strong>${escapeHtml(u.name)}</strong> ${u.username ? `<span>@${escapeHtml(u.username)}</span>` : ""}
          <div class="muted-note">${escapeHtml(u.number)}</div>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-outline btn-sm" data-save-contact='${escapeHtml(JSON.stringify(u))}'>Save</button>
          <button type="button" class="btn btn-primary btn-sm" data-dial="${escapeHtml(u.number)}" data-peer='${escapeHtml(JSON.stringify(u))}'>Call</button>
        </div>
      </div>
    `).join("");
  }
  $("contactsSearchBtn")?.addEventListener("click", runContactsSearch);
  $("contactsSearchInput")?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); runContactsSearch(); } });
  $("contactsSearchResults")?.addEventListener("click", (e) => {
    const saveBtn = e.target.closest("[data-save-contact]");
    if (saveBtn) {
      const c = JSON.parse(saveBtn.dataset.saveContact);
      const list = loadJson(CONTACTS_KEY, []).filter((x) => x.number !== c.number);
      list.unshift(c);
      saveJson(CONTACTS_KEY, list);
      showToast(`Saved ${c.name} to Contacts.`);
      renderContactsList();
      return;
    }
    const dialBtn = e.target.closest("[data-dial]");
    if (dialBtn) {
      const peer = JSON.parse(dialBtn.dataset.peer || "{}");
      startCallSession(`num-${dialBtn.dataset.dial.replace(/\D/g, "")}`, peer);
    }
  });

  // Render saved contacts on load
  renderContactsList();
  initDay5Features();
}

// ============================================================
// DAY 5: SMART FAMILY REMINDERS (Sarvam Dictate), EXPORT & CHIME
// ============================================================
const REMINDERS_KEY = "baatcheet_family_reminders_v1";
const RINGTONE_MUTE_KEY = "baatcheet_ringtone_muted";

function playCallChime() {
  try {
    if (localStorage.getItem(RINGTONE_MUTE_KEY) === "1") return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + idx * 0.16 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.16);
      osc.stop(ctx.currentTime + idx * 0.16 + 0.3);
    });
  } catch {
    // Ignore autoplay restrictions
  }
}

function loadReminders() {
  try {
    return JSON.parse(localStorage.getItem(REMINDERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveReminders(items) {
  localStorage.setItem(REMINDERS_KEY, JSON.stringify(items.slice(0, 100)));
}

function renderReminders() {
  const list = document.getElementById("remindersList");
  if (!list) return;
  const items = loadReminders();
  if (!items.length) {
    list.innerHTML = `<p class="muted-note">No family reminders yet. Record a voice note or add one above.</p>`;
    return;
  }
  list.innerHTML = items
    .map(
      (r, idx) => `
      <div class="reminder-item ${r.done ? "done" : ""}" data-idx="${idx}">
        <div>
          <strong>${escapeHtml(r.title || "")}</strong>
          <div class="reminder-meta">
            <span class="reminder-pill">${escapeHtml(r.when || "Anytime")}</span>
            <span class="reminder-pill">${escapeHtml(r.person || "Family")}</span>
            ${r.note ? `<span>${escapeHtml(r.note)}</span>` : ""}
          </div>
        </div>
        <div class="reminder-actions">
          <button type="button" class="btn-chip" data-action="toggle">${r.done ? "Undo" : "Done"}</button>
          <button type="button" class="btn-chip" data-action="share">Share</button>
          <button type="button" class="btn-chip" data-action="delete">✕</button>
        </div>
      </div>`
    )
    .join("");
}

function initDay5Features() {
  const ringBtn = document.getElementById("ringtoneToggleBtn");
  const updateRingBtn = () => {
    if (!ringBtn) return;
    const muted = localStorage.getItem(RINGTONE_MUTE_KEY) === "1";
    ringBtn.textContent = muted ? "🔇 Muted" : "🔊 Chime";
    ringBtn.setAttribute("aria-pressed", String(muted));
  };
  updateRingBtn();
  ringBtn?.addEventListener("click", () => {
    const next = localStorage.getItem(RINGTONE_MUTE_KEY) === "1" ? "0" : "1";
    localStorage.setItem(RINGTONE_MUTE_KEY, next);
    updateRingBtn();
    if (next === "0") playCallChime();
  });

  // Export transcript / call history as .txt
  document.getElementById("exportTranscriptBtn")?.addEventListener("click", () => {
    let history = [];
    try {
      history = JSON.parse(localStorage.getItem("baatcheet_history") || "[]");
    } catch {
      history = [];
    }
    const lines = [
      "BaatCheet — Call History & Reminders Export",
      `Generated: ${new Date().toLocaleString()}`,
      "",
      "=== CALL HISTORY ===",
      ...(history.length
        ? history.map((h) => `- ${h.peer || h.room || "Call"} | ${h.when || h.time || ""} | ${h.duration || ""}`)
        : ["(No calls recorded yet)"]),
      "",
      "=== FAMILY REMINDERS ===",
      ...loadReminders().map((r) => `- [${r.done ? "x" : " "}] ${r.title} (${r.when || "Anytime"} — ${r.person || "Family"})`),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "baatcheet-export.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    if (typeof showToast === "function") showToast("Exported baatcheet-export.txt");
  });

  // Reminders Modal
  const modal = document.getElementById("remindersModal");
  const openBtn = document.getElementById("openRemindersBtn");
  const closeBtn = document.getElementById("closeRemindersModal");
  const recBtn = document.getElementById("reminderRecordBtn");
  const stopBtn = document.getElementById("reminderStopBtn");
  const langSelect = document.getElementById("reminderLangSelect");
  const statusEl = document.getElementById("reminderStatus");
  const manualForm = document.getElementById("reminderManualForm");
  const manualInput = document.getElementById("reminderManualInput");
  const list = document.getElementById("remindersList");

  openBtn?.addEventListener("click", () => {
    renderReminders();
    modal?.classList.remove("hidden");
  });
  closeBtn?.addEventListener("click", () => modal?.classList.add("hidden"));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  // Escape key closes modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modal?.classList.add("hidden");
      document.getElementById("historyModal")?.classList.add("hidden");
      document.getElementById("accountModal")?.classList.add("hidden");
    }
  });

  manualForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = String(manualInput?.value || "").trim();
    if (!title) return;
    const items = loadReminders();
    items.unshift({ title, when: "Anytime", person: "Family", note: "", done: false });
    saveReminders(items);
    if (manualInput) manualInput.value = "";
    renderReminders();
  });

  list?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const row = btn.closest("[data-idx]");
    if (!row) return;
    const idx = Number(row.dataset.idx);
    const items = loadReminders();
    const item = items[idx];
    if (!item) return;
    const action = btn.dataset.action;
    if (action === "toggle") {
      item.done = !item.done;
      saveReminders(items);
      renderReminders();
    } else if (action === "delete") {
      items.splice(idx, 1);
      saveReminders(items);
      renderReminders();
    } else if (action === "share") {
      const msg = `BaatCheet Reminder: ${item.title} (${item.when || "Anytime"} — ${item.person || "Family"})`;
      if (navigator.share) {
        navigator.share({ text: msg }).catch(() => {});
      } else {
        navigator.clipboard?.writeText(msg).catch(() => {});
        if (typeof showToast === "function") showToast("Reminder copied to clipboard");
      }
    }
  });

  let mediaRec = null;
  let chunks = [];
  let stopTimer = null;

  recBtn?.addEventListener("click", async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks = [];
      mediaRec = new MediaRecorder(stream);
      mediaRec.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };
      mediaRec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        clearTimeout(stopTimer);
        recBtn.classList.remove("hidden");
        stopBtn?.classList.add("hidden");
        if (statusEl) statusEl.textContent = "Transcribing & extracting reminders with Sarvam Dictate…";
        try {
          const blob = new Blob(chunks, { type: "audio/webm" });
          const fd = new FormData();
          fd.append("file", blob, "reminder.webm");
          fd.append("language_code", langSelect?.value || "auto");
          const res = await fetch("/api/dictate", { method: "POST", body: fd });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Dictate failed");
          const added = Array.isArray(data.reminders) ? data.reminders : [];
          if (added.length) {
            const items = loadReminders();
            added.reverse().forEach((r) => items.unshift({ ...r, done: false }));
            saveReminders(items);
            renderReminders();
          }
          if (statusEl) {
            statusEl.textContent = data.degraded
              ? "Added raw transcript (cleanup degraded, no credit billed)."
              : `Added ${added.length} reminder${added.length === 1 ? "" : "s"}.`;
          }
        } catch (err) {
          if (statusEl) statusEl.textContent = err.message || "Could not process voice note.";
        }
      };
      mediaRec.start();
      recBtn.classList.add("hidden");
      stopBtn?.classList.remove("hidden");
      if (statusEl) statusEl.textContent = "Listening… (auto-stops at 30s)";
      stopTimer = setTimeout(() => {
        if (mediaRec && mediaRec.state === "recording") mediaRec.stop();
      }, 30000);
    } catch {
      if (statusEl) statusEl.textContent = "Microphone access denied.";
    }
  });

  stopBtn?.addEventListener("click", () => {
    if (mediaRec && mediaRec.state === "recording") mediaRec.stop();
  });
}

init();
