# ALIKA AI — Product Truth

- **Product:** ALIKA AI (`v2.0.1`), a local-first multimodal voice and vision AI companion for Windows 10/11 and Android 7.0+ (API 24–36).
- **Creator & Publisher:** Karan Gautam (Independent developer, Kanpur, Uttar Pradesh, India).
- **Contacts:** Official / Support: `contact.alikai@gmail.com` · Developer: `karansankhwar09@gmail.com`.
- **Distribution:**
  - **Microsoft Store:** `Alika AI - Assistant` (`9ND5HLW95F8M`)
  - **Windows Direct Installer:** `Alika.AI.Setup.exe` (`312.51 MB`, SHA-256 verified on GitHub Releases `v2.0.1`)
  - **Android Companion APK:** `ALIKA.apk` (`6.38 MB`, `com.alika.android`, SHA-256 verified on GitHub Releases `v2.0.1`)
  - **Product Hunt Launch:** Scheduled Jan 8.
- **Architecture:**
  - Primary mode is direct **Bring-Your-Own-Key (BYOK)** over TLS to Google Gemini Live WebSockets (`wss://`).
  - Optional cloud services (Guest Mode, Google Sign-In, sync) run via Cloudflare Workers when explicitly enabled.
  - Local SQLite memory (`alika_daily_memory.sqlite`) and loopback Windows automation agent (`127.0.0.1:8765`).
- **v2.0.1 Highlights:** Fixed double/echo voice, removed legacy 3D bloat and backdrop blurs, added live web awareness, emotion appraisal, AudioWorklet capture, and hardened subprocesses.
- **Surface Mode (alika-ai.vercel.app):** `Persuade` — visitors understand ALIKA AI's architecture, privacy posture, and interactive demos, then download the verified Windows or Android build.
- **Language:** English headings and controls; conversational Hinglish in setup/FAQ guidance.
