# ALIKA AI — Global Distribution Launch Kit (`v1.0.4`)

**Important Execution Status:** All copy and asset plans below are **prepared drafts awaiting your explicit approval**. Nothing has been submitted, posted, voted on, or published to external platforms. Zero fabricated download figures, user counts, ratings, or testimonials are included.

---

## Asset Checklist (100% Genuine Repository Assets)

Use these exact committed paths from `karansankhwar09-tech/alika-ai-web`:
- **Square App Icon / Avatar (`1080x1080` PNG / `300x300` PNG):** `assets/ALIKA_BRAND_LOGO_MASTER.png` / `assets/ALIKA_BRAND_LOGO_ICON.png`
- **Social / Press Banner (`1280x640` PNG):** `docs/assets/alika-github-social-preview.png`
- **Gallery Image 1 — Windows Console (`1366x768` PNG):** `assets/ALIKA_DASHBOARD_HERO.png`
- **Gallery Image 2 — Dynamic Notch Overview (`1366x768` PNG):** `assets/ALIKA_NOTCH_OVERVIEW.png`
- **Gallery Image 3 — System Doctor Vitals (`1366x768` PNG):** `assets/ALIKA_DOCTOR_VITALS.png`
- **Gallery Image 4 — 5-Pillar Architecture (`1366x768` PNG):** `assets/ALIKA_ARCHITECTURE_PILLARS.png`
- **Gallery Image 5 — Study Syllabus & Focus Hub (`1366x768` PNG):** `assets/ALIKA_STUDY_SYLLABUS.png`
- **Gallery Image 6 — Android Multi-Screen Showcase (`1270x760` PNG):** `docs/assets/alika-product-hunt-android.png` *(Pre-built lossless PNG combining `android-home.webp`, `android-study-hub.webp`, and `android-settings-vitals.webp` so Product Hunt's `.png`/`.jpg` requirement passes cleanly)*

*(Note: Individual raw phone captures also remain at `assets/android/android-*.webp` (`720x1640`) if you convert additional single screens later.)*

---

## 1. Product Hunt Submission Pack

- **Name:** `ALIKA AI`
- **Tagline (`<= 60` chars):** `Local-first voice & vision AI for Windows & Android` *(51 chars)*
- **Topics:** `Artificial Intelligence`, `Productivity`, `Windows`, `Android`, `Developer Tools`
- **Pricing:** `Free` *(Free download + free-tier Google AI Studio BYOK key or optional Guest Mode quotas)*
- **Links:**
  - Website: `https://alika-ai.vercel.app/`
  - Microsoft Store: `https://apps.microsoft.com/detail/9ND5HLW95F8M`
  - Releases / APK: `https://github.com/karansankhwar09-tech/Alika-ai-releases/releases/tag/v1.0.4`
- **Short Description (`<= 260` chars):**
  `ALIKA AI is a Windows & Android multimodal voice and screen companion built around Gemini Live WebSockets. Keep your Google AI Studio API key locally in secrets.json, trigger Alt+Q screen vision on demand, or run local PC actions on 127.0.0.1:8765.` *(248 chars)*
- **First Maker Comment (Copy-Paste Draft):**
  > Hey Product Hunt! I'm Karan, an independent developer from India, and today I'm sharing **ALIKA AI (v1.0.4)** — now live on the Microsoft Store (`9ND5HLW95F8M`) and as a direct Android APK.
  >
  > I built ALIKA because I wanted a personal desktop & study companion that respects local boundaries:
  > - **BYOK by default:** Paste your own Google AI Studio key into `secrets.json` so prompts, Hinglish/English voice (`wss://`), and triggered `Alt+Q` screen frames go directly from your device to Google Gemini without passing your key through any ALIKA server. (There is also an optional Free Guest Mode / Google Sign-In powered by Cloudflare Workers for users trying it without a key.)
  > - **Local Windows Loopback (`127.0.0.1:8765`):** Adjust hardware brightness/volume, launch apps, and manage windows locally via FastAPI/Win32 UIA.
  > - **Dynamic Notch HUD & Maarg Study Suite:** Floating top island with media controls, CPU/RAM vitals, Pomodoro focus timer, Sticky To-Do scratchpad, and local SQLite memory (`alika_daily_memory.sqlite`).
  > - **Android Companion (`minSdk 24` / Android 7.0+):** Floating voice bubble overlay (`SYSTEM_ALERT_WINDOW`), Native Bridge vitals, and Exam Study Hub.
  >
  > Full transparent Privacy Policy (`https://alika-ai.vercel.app/privacy.html`), public SHA-256 checksums for every installer, and source release archive are all linked on the site. I'd genuinely love blunt feedback from this community on UX, onboarding, and desktop workflows!

---

## 2. AlternativeTo Listing Pack

- **Application Name:** `ALIKA AI`
- **Official URL:** `https://alika-ai.vercel.app/`
- **Platforms:** `Windows` (`10`, `11` — Microsoft Store + Direct `.exe`), `Android` (`7.0+` Direct Signed `.apk`)
- **License / Cost Model:** `Free / Proprietary (BYOK — Bring Your Own API Key; optional Guest daily quota mode)`
- **Suggested "Alternative to":** Windows Copilot, ChatGPT Desktop App, Perplexity Desktop, Google Gemini App
- **Summary Description:**
  `ALIKA AI is a Windows 10/11 and Android voice-and-vision companion powered by Google Gemini Live WebSockets. Unlike pure cloud chat wrappers, ALIKA defaults to a Primary Local BYOK model storing user API keys in secrets.json and notes/chronicles in local SQLite (alika_daily_memory.sqlite), while bundling a floating Dynamic Notch HUD, on-demand Alt+Q RAM-only screen inspection, a local Windows loopback agent (127.0.0.1:8765), and study tools (Maarg Syllabus Tracker, Pomodoro, Knowledge Vault).`
- **Tags:** `ai-assistant`, `voice-assistant`, `gemini`, `byok`, `windows-utility`, `study-timer`, `screen-ocr`

---

## 3. Hacker News (`Show HN`) Submission Pack

*(Strict HN style: factual, zero exclamation hype, emphasize architecture and trade-offs.)*

- **Title (`<= 80` chars):**
  `Show HN: ALIKA AI – Local-first Windows & Android Gemini Live companion (BYOK)` *(78 chars)*
- **Submission URL:** `https://alika-ai.vercel.app/` *(or GitHub README/release hub once merged: `https://github.com/karansankhwar09-tech/alika-ai-web`)*
- **Author Comment:**
  > Hi HN — Karan here. I've been building ALIKA AI as an independent project for Windows (`v1.0.4`, live on Microsoft Store `9ND5HLW95F8M` and standalone `.exe`) and Android (`v1.0.4` APK, `minSdk 24`).
  >
  > Architectural choices and boundaries that might interest folks here:
  > 1. **Direct BYOK vs. optional quota proxy:** By default, users supply their own Google AI Studio key (`secrets.json`), and text, PCM audio (`wss://`), and triggered screenshots go direct over TLS to Gemini endpoints. For users without a key, an optional Guest Mode mints short-lived tokens/quotas via a Cloudflare Worker (`alika-cloud-backend.alika-brain.workers.dev`), which is documented explicitly in our Privacy Policy alongside the endpoints it uses.
  > 2. **Strict trigger defaults & volatile RAM capture:** Mic, camera (`Alt+C`), and wake-word (`tools_wakeword`) default to OFF on launch. Screen perception (`Alt+Q`, `Ctrl+Space`, `Ctrl+Alt+T`) captures a frame into volatile RAM only for the triggered request and discards the buffer immediately.
  > 3. **Local Win32 Loopback (`127.0.0.1:8765`):** Rather than exposing external sockets or shell-spawning everything unsafely, system controls (brightness, volume, UIA window management) run through a FastAPI agent bound strictly to localhost loopback.
  > 4. **Local SQLite Persistence (`alika_daily_memory.sqlite`):** Store builds keep data in `%USERPROFILE%\.alika-ai` so MSIX upgrades/uninstalls don't wipe user study notes and chronicles.
  >
  > Binary builds (`Alika.AI.Setup.exe` & `ALIKA-AI-v1.0.4.apk`) publish with SHA-256 digests verified in `Alika-ai-releases`. Curious to hear critiques on the security boundaries, Store packaging, and web UX.

---

## 4. DEV Community (`dev.to`) Pointer

- **Ready Full Technical Article File:** See [`docs/DEVTO_TECHNICAL_ARTICLE.md`](DEVTO_TECHNICAL_ARTICLE.md) (~1,400 words, includes YAML frontmatter, architecture walkthrough, localhost `:8765` boundary design, BYOK vs Cloudflare Worker token flow, and web `backdrop-filter` budget).
- **Tags (`4` max on dev.to):** `#ai`, `#windows`, `#android`, `#webdev`
- **Cover Image (`PNG`):** Upload `docs/assets/alika-github-social-preview.png` (`1280x640`).
- **Canonical URL Note:** Leave `canonical_url` unset when publishing first on DEV Community so it indexes as your primary engineering article.

---

## 5. Indie Hackers Post Draft

- **Title:** `Shipping a Windows & Android AI Companion on a ₹0 Budget from India (Microsoft Store + APK)`
- **Group / Tag:** `Launch`, `Bootstrapped`, `Productivity`
- **Body:**
  > I just shipped **ALIKA AI v1.0.4** across Windows (official Microsoft Store `9ND5HLW95F8M` + GitHub Release `.exe`) and Android (`ALIKA-AI-v1.0.4.apk`, currently in review on PhonePe / Indus Appstore) with **zero paid infrastructure**.
  >
  > **How I kept ongoing server bills at ~₹0 while staying honest with users:**
  > - **Bring Your Own Key (BYOK) Default:** Users bring a free Google AI Studio key stored locally in `secrets.json`, so inference streams directly from their device to Google Gemini with zero bandwidth/API bill hitting me.
  > - **Opt-In Free Guest Mode on Cloudflare Free Tier:** For onboarding frictionless trials without an API key yet, a lightweight Cloudflare Worker + D1 handles anonymous guest daily quotas (`00:00 UTC` reset) and ephemeral Gemini Live WebSocket tokens.
  > - **Static Web Hub on Vercel + Binary Hosting on GitHub Releases:** Plain semantic HTML + Tailwind CDN + vanilla JS (`< 17 KB` gzipped custom JS), no heavy React bundle, and SHA-256 verification right on the page.
  >
  > **What surprised me most:** Preparing for the Microsoft Store forced serious engineering rigor — isolated `%USERPROFILE%\.alika-ai` user directories so upgrades don't wipe local SQLite files, Policy 11.16 *Report AI Content* flows, SmartScreen warnings on unsigned direct `.exe` installers vs MSIX trust, and rewriting every privacy sentence to match actual network calls byte-for-byte.
  >
  > Live hub & screenshots: `https://alika-ai.vercel.app/` — happy to answer any questions about Microsoft Partner Center packaging, Capacitor Android bridges, or BYOK architecture!

---

## 6. Reddit Rule-Compliant Promotion Drafts

*(Always verify current pinned rules & self-promotion flair policies on each subreddit on the day of posting; never spam identical links across subs simultaneously.)*

### Option A — `r/SideProject` (Built to share indie builds)
- **Title:** `Built ALIKA AI: a local-first Windows & Android Gemini Live voice/screen companion (now live on Microsoft Store)`
- **Body:** Focus on story, Microsoft Store ID `9ND5HLW95F8M`, Android APK `v1.0.4` (`minSdk 24`), BYOK `secrets.json` vs optional Guest Mode disclosure, screenshots link (`https://alika-ai.vercel.app/`), and ask specifically for feedback on the Windows Store vs sideload onboarding clarity.

### Option B — `r/indianstartups` or `r/developersIndia` (Only on dedicated Showoff / Feedback days; read flair rules first)
- **Title:** `Showoff: Built a bilingual Hinglish/English Windows & Android AI study companion from India using Gemini Live BYOK (₹0 backend cost)`
- **Body:** Highlight bilingual Hinglish/English voice workflow, SSC CGL *Maarg* study tracker + Pomodoro timer inside the Dynamic Notch HUD, transparent architecture (`127.0.0.1:8765` Win32 loopback, `alika_daily_memory.sqlite`), and exact Microsoft Store + GitHub Release links.

### Option C — `r/androidapps` (`[DEV]` tag mandatory; check 9:1 rule before posting!)
- **Title:** `[DEV] ALIKA AI Companion v1.0.4 — Floating Voice Bubble + Offline Study Hub & BYOK Gemini Live (minSdk 24 APK)`
- **Body:** Disclose signed direct APK + SHA-256 (`ALIKA-AI-v1.0.4.apk`, `6.34 MB`), minimal permissions list (`SYSTEM_ALERT_WINDOW`, `RECORD_AUDIO`, `CAMERA` optional — no contacts/SMS/location), Android 15 screenshots at `https://alika-ai.vercel.app/#android-showcase`, and note PhonePe / Indus Appstore listing is currently *In Review*.

---

## 7. Microsoft Store Promotion Pack (`9ND5HLW95F8M`)

- **Web URL:** `https://apps.microsoft.com/detail/9ND5HLW95F8M`
- **Windows Store Deep-Link (`Win+R` / Web CTA option):** `ms-windows-store://pdp/?productid=9ND5HLW95F8M`
- **Store Subtitle / Short Promo Hook:**
  `Bilingual Hinglish & English Voice + Screen Vision Companion for Windows 10/11 — Live on Microsoft Store.`
- **Store Listing Optimization Checklist (Apply in Partner Center at ₹0):**
  1. Ensure **Short Description** clearly opens with Hinglish/English Gemini Live voice + `Alt+Q` Screen Vision + Dynamic Notch HUD + Study Hub, matching the updated website wording.
  2. Upload `assets/ALIKA_DASHBOARD_HERO.png`, `assets/ALIKA_NOTCH_OVERVIEW.png`, `assets/ALIKA_NOTCH_TOOLS.png`, `assets/ALIKA_DOCTOR_VITALS.png`, `assets/ALIKA_STUDY_SYLLABUS.png`, and `assets/ALIKA_ARCHITECTURE_PILLARS.png` (`1366x768`) cleanly as `16:9` Store screenshots.
  3. Reference the official web Privacy Policy (`https://alika-ai.vercel.app/privacy.html`) and Terms (`https://alika-ai.vercel.app/terms.html`) so reviewers and users see identical `%USERPROFILE%\.alika-ai` and BYOK/Guest Mode boundaries.

---

## 8. LinkedIn Founder Branding Post

- **Post Copy (Draft):**
  > After months of building and refining, **ALIKA AI v1.0.4** is now live on the Microsoft Store for Windows 10/11 (`Alika AI - Assistant`) alongside an Android companion APK (`com.alika.android`).
  >
  > Why build another AI assistant in 2026?
  > Most assistants live inside a browser tab and demand a monthly subscription before you even test your workflow. While preparing competitive exam schedules and switching between code, PDFs, and Hinglish notes, I wanted something closer to a lightweight OS companion:
  >
  > 1. **Privacy-conscious defaults:** Primary Local BYOK mode stores your Gemini key locally in `secrets.json`, mic/camera start OFF on launch, and `Alt+Q` screen captures live only in volatile RAM for the triggered query.
  > 2. **Built for Windows & Android reality:** Windows features a floating Dynamic Notch HUD (media controls, CPU/RAM vitals, Pomodoro, scratchpad) and local loopback automation (`127.0.0.1:8765`); Android offers an opt-in Floating Voice Bubble and Exam Study Hub (`minSdk 24`).
  > 3. **Zero fake promises:** Every installer publishes with full SHA-256 verification checksums, an explicit Data Packet Path breakdown, and an honest Privacy Policy detailing both direct Gemini connections and optional Guest Mode via Cloudflare Workers.
  >
  > Check out the interactive release hub, live screenshots, and verified downloads: `https://alika-ai.vercel.app/`
  > Microsoft Store (`9ND5HLW95F8M`): `https://apps.microsoft.com/detail/9ND5HLW95F8M`
  >
  > Would appreciate honest technical feedback from Windows, Android, and AI engineers in my network!
  >
  > `#IndieDev #BuildInPublic #ALIKAAI #WindowsDev #AndroidDev #MultimodalAI #GeminiLive`
