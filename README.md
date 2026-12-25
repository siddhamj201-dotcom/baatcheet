# BaatCheet — Live 1-on-1 Translated Calling

> **Live App:** https://baatcheet.siddhamjain.xyz  
> **Hackathon Track:** Call Family More *(Resolution 06 — Sarvam Year-End Hackathon, Dec 25–30, 2026)*  
> **Built by:** [Siddham Jain](https://github.com/siddhamj201-dotcom)

**BaatCheet** removes language barriers on **1-on-1 family calls**. Each person joins with a shareable link, selects their **App & Output Language**, and speaks naturally—even mixing languages like Hindi + Punjabi—while **Sarvam AI** converts everything into the other caller's single preferred language in real time.

---

## Sarvam AI Stack

| Product | Model | Role in VaaniSetu |
| :--- | :--- | :--- |
| **Speech-to-Text** | `saaras:v4` | Auto-detects spoken Indian languages & code-mixed speech |
| **Translation** | `mayura:v1` & `sarvam-translate:v1` | Translates across **23 languages** (22 scheduled Indian languages + English) |
| **Reasoning & Tone** | `sarvam-105b` | Culturally natural phrasing without altering user intent |
| **Text-to-Speech** | `bulbul:v4-flash` & `bulbul:v3` | Natural regional voice playback |

---

## Key Features

- **1-on-1 Live Translated Calls:** WebRTC peer connection coordinated via **Cloudflare Workers + Durable Objects** (`CallRoom`) with optional room passcodes.
- **Independent Output Language:** Each caller chooses the single language they want to hear and read in.
- **Privacy-First Hardware Controls:** Both **Mic** and **Camera** start **Off** by default and fully release hardware tracks (`track.stop()`) when turned off.
- **1-Tap Elder Mode (`?mode=elder`):** Hides extra controls and shows only the call tiles, large native-script subtitles, and `Mic: Off / On`.
- **In-Call Text-to-Voice Chat:** Type a message to translate and speak it aloud to the other caller.

---

## Local Development & Deployment

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure local secrets:**
   Copy `.dev.vars.example` to `.dev.vars` and set `SARVAM_API_KEY`.
3. **Run locally:**
   ```bash
   npx wrangler dev
   ```
4. **Deploy to Cloudflare Workers:**
   ```bash
   npx wrangler secret put SARVAM_API_KEY
   npx wrangler deploy
   ```

---

## License
© 2026 Siddham Jain. All rights reserved. Source code is published for hackathon judging and verification only; unauthorized copying, redistribution, or commercial use is not permitted.
