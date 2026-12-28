# BaatCheet — Live Family Language Bridge

> **Live app:** https://baatcheet.siddhamjain.xyz
> **Hackathon track:** Resolution 06 — Call Family More
> **Built by:** [Siddham Jain](https://github.com/siddhamj201-dotcom)

BaatCheet helps families stay close when they do not share a fluent language. Each person joins with a simple link, chooses the language they want to hear, and speaks naturally. Sarvam converts the conversation into the other caller's preferred language in real time, including code-mixed Indian speech.

## What makes it different

- **Family-first, elder-friendly:** One shared link, large native-script subtitles, camera off by default, and an Elder Mode with only the essential controls.
- **A live voice bridge, not a chatbot:** People speak to each other naturally while Sarvam handles transcription, translation, and voice playback in the background.
- **Privacy-first identity:** Guests can call without an account. Permanent BaatCheet numbers and locked `@usernames` require verified Google sign-in; Gmail addresses are never shown publicly.
- **Family continuity:** Searchable BaatCheet contacts, saved contacts, call history, callback, and per-person output language preferences keep the relationship easy to maintain.

## Sarvam products used

| Sarvam product | Model or endpoint | How BaatCheet uses it |
| --- | --- | --- |
| Saaras Speech-to-Text | `saaras:v4` | Transcribes short voice utterances and detects Indian-language/code-mixed speech. |
| Mayura / Sarvam Translate | `mayura:v1`, `sarvam-translate:v1` | Translates each utterance into the listener's selected output language. |
| Sarvam 105B | `/v1/chat/completions` | Adds respectful family tone and optional idiom notes; also powers post-call summaries. |
| Token Factory | `/v2/chat/completions` | Generates the post-call family memory card through Sarvam's OpenAI-compatible model API. |
| Sarvam Prism | `/v2/systemone` (`sarvam-prism`) | Checks live-call text for urgency, scam language, and OTP-sharing risk before it is sent. |
| Bulbul Text-to-Speech | `bulbul:v4-flash` | Speaks translated text back in a regional voice. |

The live Worker is connected to Sarvam when `SARVAM_API_KEY` is configured. `/api/health` reports `mode: live`; without the key, the app falls back to Dry-Run mode for demos.

## Current features

- 1-on-1 and group family calls through WebRTC, coordinated by Cloudflare Workers and the `CallRoom` Durable Object.
- Independent output language for each caller.
- Live translated voice, native-script subtitles, and in-call text-to-voice chat.
- Guest calling with no login.
- Google sign-in with a permanent BaatCheet number and immutable `@username`.
- Username/number search, saved contacts, call history, callback, and call type/duration/participant tracking.
- Camera confirmation gate and hardware release when mic/camera are turned off.
- Translated voicemail: record once, translate into the recipient's language, and replay with Bulbul voice.
- Prism safety guard for urgent/scam/OTP messages plus a Sarvam 105B post-call family memory card.
- Elder Mode via `?mode=elder`.

## Local development and deployment

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.dev.vars` from `.dev.vars.example` and set `SARVAM_API_KEY`.

3. Run locally:

   ```bash
   npx wrangler dev
   ```

4. Deploy:

   ```bash
   npx wrangler secret put SARVAM_API_KEY
   npx wrangler deploy
   ```

## Repository layout

- `public/` — browser UI, call controls, translation playback, and styling.
- `src/worker.ts` — Cloudflare Worker API routes and Sarvam integrations.
- `src/room-do.ts` — Durable Object signaling, room state, directory, and credit ledger.
- `wrangler.jsonc` — Worker, static assets, and Durable Object configuration.

## License

© 2026 Siddham Jain. All rights reserved. Source code is published for hackathon judging and verification only; unauthorized copying, redistribution, or commercial use is not permitted.
