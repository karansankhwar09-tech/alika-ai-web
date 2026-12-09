# PRESS RELEASE — FOR IMMEDIATE RELEASE

**Indie Developer in India Ships ALIKA AI v1.0.4 Across Microsoft Store and Android: A Local-First Voice, Vision & Study Companion**

**INDIA — December 9, 2026** — Independent developer Karan Gautam (`karan`) has released **ALIKA AI v1.0.4**, bringing a local-first bilingual Hinglish and English AI companion to **Windows 10/11** via the Microsoft Store (`9ND5HLW95F8M`) alongside a **6.34 MB** companion **Android APK** (`com.alika.android`). Designed for students, coders, and everyday PC users who prefer predictable privacy boundaries over forced cloud subscriptions, ALIKA AI pairs real-time Google Gemini Live voice conversations with on-demand screen reading, localhost desktop controls, and structured exam preparation tools.

Unlike browser-only chatbots that push users straight into recurring SaaS paywalls, ALIKA AI defaults to a **Primary Local BYOK (Bring Your Own Key)** model. Users store their personal Google AI Studio API key locally on their device (`secrets.json`), allowing voice streams (`wss://`), text queries, and keyboard-triggered screen captures (`Alt+Q`) to connect directly over TLS to Google Gemini endpoints without relaying personal keys through developer servers. For users who want to test ALIKA immediately without an API key, an optional **Free Guest Mode** backed by Cloudflare Workers manages daily quotas (`00:00 UTC` reset) and short-lived session tokens—all clearly documented in the public Privacy Policy.

On **Windows 10 and 11**, ALIKA AI introduces an ice-white **Dynamic Notch HUD** offering glanceable CPU/RAM vitals, media transport controls, Pomodoro focus timers, sticky scratchpads, and user-initiated localhost system commands bound strictly to `127.0.0.1:8765`. User diaries, syllabus progress, and notes live locally inside `alika_daily_memory.sqlite` (under `%USERPROFILE%\.alika-ai` for Microsoft Store installs so updates never overwrite user files). All hardware sensors—including the microphone, camera (`Alt+C`), and wake-word trigger—start turned off at launch, while triggered screen frames stay strictly in volatile RAM for the requested query.

On **Android 7.0+ (`minSdk 24`, `targetSdk 36`)**, the companion APK delivers a full-screen voice overlay with a `450ms` Mic Guard, opt-in Floating Voice Bubble (`SYSTEM_ALERT_WINDOW`), *Maarg* 3-level competitive exam syllabus tracker (demonstrated with SSC CGL 2026 workflows), Knowledge Vault, and Android Native Bridge vitals without requesting contacts, SMS, call logs, or background location. PhonePe / Indus Appstore distribution is currently listed as *In Review* alongside verified direct APK downloads.

Every standalone Windows installer (`Alika.AI.Setup.exe`) and Android APK (`ALIKA-AI-v1.0.4.apk` / `ALIKA.apk`) ships with full public SHA-256 verification checksums on [`https://alika-ai.vercel.app/`](https://alika-ai.vercel.app/) and [`https://github.com/karansankhwar09-tech/Alika-ai-releases`](https://github.com/karansankhwar09-tech/Alika-ai-releases/releases/tag/v1.0.4).

### Availability
- **Windows 10 / 11 (Microsoft Store):** `https://apps.microsoft.com/detail/9ND5HLW95F8M` (*Alika AI - Assistant*, Free)
- **Windows Direct Installer (`Alika.AI.Setup.exe`, `~329 MB`) & Android APK (`v1.0.4`, `6.34 MB`):** `https://alika-ai.vercel.app/#download`
- **Documentation & Source Hub:** `https://github.com/karansankhwar09-tech/alika-ai-web`
- **Media Assets & Fact Sheet:** `https://github.com/karansankhwar09-tech/alika-ai-web/blob/main/docs/MEDIA_KIT.md`

### Press & Developer Contact
**Karan Gautam** (`karan`)  
Email: `karansankhwar09@gmail.com`  
Web: `https://alika-ai.vercel.app/`

### About ALIKA AI
Founded and independently engineered in India by Karan Gautam, ALIKA AI explores human-warmth multimodal software (*Midnight Intelligence. Human Warmth.*) anchored by explicit hardware permission defaults, local SQLite ownership, and transparent client-side BYOK architecture for Windows and Android.
