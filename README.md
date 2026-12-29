# BaatCheet — AI Family Language Bridge

**Live app:** https://baatcheet.siddhamjain.xyz  
**Track:** Sarvam Year-End Hackathon — Resolution 06, *Call Family More*  
**Author:** Siddham Jain · https://github.com/siddhamj201-dotcom/baatcheet

## Product

BaatCheet is a privacy-first calling and missed-call voicemail layer for multilingual families. A caller can speak naturally while every participant hears a translation in their chosen Indian language. When a registered contact cannot answer, the caller can leave an AI voicemail that is transcribed, prioritized, translated, and available for questions later.

The product is designed for grandparents, parents, and family members who may not share a fluent language. It uses one-tap links, large native-script subtitles, camera-off defaults, and an Elder Mode instead of assuming everyone wants a complicated social app.

## What makes BaatCheet different

- **A voice bridge, not a chatbot:** family members talk to each other in real time; AI stays in the background.
- **Missed-call intelligence:** an unanswered call can become a voicemail with a transcript, urgency priority, and question answering.
- **Language continuity:** live calls, voicemail, translated playback, and summaries all preserve each person’s preferred language.
- **Privacy-first identity:** guests can join calls. Permanent BaatCheet numbers and locked `@usernames` require verified Google sign-in. Gmail is never shown publicly.
- **Elder-friendly by design:** one shared link, large subtitles, camera confirmation, simple controls, and an Elder Mode.

## Current feature set

### Calls

- 1-on-1 and group calls for up to six participants.
- Guest join links with no account requirement.
- Independent output language for every participant.
- Live speech-to-text, translation, native-script subtitles, and translated voice playback.
- In-call text translated and spoken aloud.
- Voice and video modes; camera starts off by default.
- Camera confirmation gate before requesting camera hardware.
- Saved contacts, callback, call duration, participant count, and call type history.

### Identity and directory

- Optional Google Identity Services sign-in.
- Permanent 8-digit BaatCheet number per verified Gmail hash.
- Immutable `@username` once claimed.
- Search by registered `@username` or 8-digit number.
- Gmail never appears in directory search results.

### Missed-call AI voicemail

- After 20 seconds with no other participant, BaatCheet offers **No answer — leave a voicemail?**
- A voicemail can only be addressed to a registered BaatCheet person found by `@username` or 8-digit number.
- The sender must be signed in with Google so the message has a trusted sender identity.
- The recipient receives a visible bell/ring indicator when new voicemail arrives.
- The inbox displays sender, timestamp, detected language, transcript, and priority.
- Sarvam Prism flags urgent, scam-like, or OTP-sharing content.
- The recipient can ask a question about a voicemail; Sarvam 105B answers only from its transcript.
- Transcript correction is available when a proper name is misheard.

### Family Memory Card

- After a call with transcript content, BaatCheet generates a private bilingual summary and highlights using Sarvam’s model API.

## Sarvam products and how they are used

| Product | Endpoint/model | Usage |
| --- | --- | --- |
| Saaras | `saaras:v4` | Speech-to-text and detected language for live calls and voicemail. |
| Mayura / Sarvam Translate | `mayura:v1`, `sarvam-translate:v1` | Indian-language and code-mixed translation. |
| Bulbul | `bulbul:v4-flash` | Natural translated speech playback. |
| Sarvam 105B | `/v1/chat/completions` | Family tone, idiom notes, and language-aware generation. |
| Token Factory | `/v2/chat/completions` | Family Memory Cards and voicemail question answering. |
| Sarvam Prism | `/v2/systemone`, `sarvam-prism` | Urgency, scam, and OTP-risk decisions with probabilities. |
| Content Studio | Voice cloning route | Existing voice-clone integration and demo capability. |

## Privacy and safety

- Guest calls remain open for family members who do not want an account.
- Directory operations expose only number, username, display name, and output language.
- Gmail is hashed before directory persistence.
- Voicemail addressing requires a registered recipient identity.
- Prism warnings are shown before risky text is delivered.
- OTPs should never be entered into test messages or shared with anyone.
- Browser call history is local; voicemail metadata is stored by the global directory Durable Object.

## Architecture

- `public/index.html` — lobby, call UI, account modal, voicemail inbox, and missed-call prompt.
- `public/styles.css` — warm cream visual system, responsive cards, badges, and modals.
- `public/app.js` — WebRTC, WebSocket signaling, local history, recording, inbox polling, Prism checks, and question UI.
- `src/worker.ts` — Cloudflare Worker API, Sarvam integrations, auth, directory proxy, voicemail routes, and credit ledger.
- `src/room-do.ts` — `CallRoom` Durable Object for signaling, directory persistence, voicemail metadata, and credits.
- `wrangler.jsonc` — Worker, static assets, and Durable Object bindings.

## API routes

- `GET /api/health` — live/demo status.
- `GET /api/config` — public Google configuration.
- `POST /api/auth/google` — verify Google ID token and create/retrieve identity.
- `GET /api/directory/search?q=` — search registered recipients without exposing email.
- `POST /api/directory/username` — claim a locked username.
- `POST /api/translate-speech` — Saaras → Translate → Bulbul pipeline.
- `POST /api/translate` — text translation and optional speech.
- `POST /api/prism` — urgency/scam/OTP classification.
- `POST /api/summarize` — post-call Family Memory Card.
- `POST /api/voicemail/put` — persist a voicemail for a registered recipient.
- `POST /api/voicemail/inbox` — retrieve the signed-in recipient’s inbox.
- `POST /api/voicemail/ask` — answer a question from one voicemail transcript.
- `POST /api/voicemail/summarize` — summarize a voicemail in the target language via Sarvam 105B.
- `POST /api/dictate` — Sarvam Dictate voice-to-reminder extraction (`dictate-v1`).

## Completed roadmap

### Day 4 — AI Voicemail & Token Factory (complete)

- AI Voicemail — unanswered calls surface a missed-call modal after 20 seconds; caller records a voice message that is transcribed, translated, prioritized, and saved to the inbox.
- Sarvam Prism — analyzes each voicemail for urgency, scams, OTP requests, or emergencies; assigns priority (normal / important / urgent).
- Token Factory — transcribes the voicemail via Sarvam Saaras, generates a concise summary via Sarvam 105B, and lets the recipient ask questions answered only from the transcript.

### Day 5 — Smart Family Reminders & Polish (complete)

- **Sarvam Dictate (`/api/dictate`)** — speak naturally (up to 30s) in any Indian language to create structured family reminders (medicine, meals, follow-up calls) with `degraded` fallback handling.
- **Reminders Modal** — `localStorage` persistence, Done/Undo, Delete, manual add, and 1-tap Share / Copy.
- **Transcript & Reminders Export** — 1-click `.txt` download from the History modal.
- **Soft Incoming-Call Chime** — Web Audio API ringtone with mute toggle in the top bar.
- **Accessibility & Keyboard Polish** — `Escape` closes modals, responsive topbar actions for mobile (`390x844`), and clean call-platform styling.

### Post-hackathon hardening

- Durable audio storage with explicit retention and delete controls.
- Push notifications and background ringing for new voicemail.
- Read/unread state synchronized across devices.
- Recipient-side playback controls and downloaded translated audio.
- Stronger sender/recipient authorization and abuse throttling.
- Human-friendly corrections for names, places, and medicine terms.

## Local development

1. Install dependencies: `npm install`
2. Copy `.dev.vars.example` to `.dev.vars` and set `SARVAM_API_KEY`.
3. Set `GOOGLE_CLIENT_ID` for live Google sign-in.
4. Run locally: `npx wrangler dev`
5. Verify syntax: `node --check public/app.js`
6. Deploy: `npx wrangler deploy`

The app supports Dry-Run mode for UI demos. `/api/health` reports `mode: live` only when the Sarvam key is configured and `DRY_RUN` is not true.

## Testing checklist

- Guest opens and joins a call link.
- Google sign-in creates one permanent number.
- Username cannot be changed after claiming.
- Search finds a registered username/number only.
- Unanswered call shows the voicemail fallback.
- Voicemail refuses an unregistered recipient.
- Recipient receives a bell indicator and inbox card.
- Prism warning appears for a fake OTP/scam phrase.
- Ask button answers only from the transcript.
- Call history records duration, call type, and participant count.
- Camera confirmation appears before camera hardware access.

## License

© 2026 Siddham Jain. Source is published for hackathon judging and verification.
