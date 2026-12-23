<div align="center">
  <img src="assets/ALIKA_BRAND_LOGO_ICON.png" alt="ALIKA AI Logo" width="96" height="96" />
  <h1>ALIKA AI — Multimodal Voice &amp; Vision Companion</h1>
  <p><strong>Midnight Intelligence. Human Warmth.</strong></p>
  <p>
    Local-first desktop &amp; mobile AI companion for <strong>Windows 10 / 11</strong> and <strong>Android 7.0+ (API 24–36)</strong> built on Google Gemini Live WebSockets, local loopback automation, and on-device memory.
  </p>
  <p>
    <a href="https://apps.microsoft.com/detail/9ND5HLW95F8M"><strong>Microsoft Store (9ND5HLW95F8M)</strong></a> &bull;
    <a href="https://alika-ai.vercel.app/"><strong>Official Website</strong></a> &bull;
    <a href="https://github.com/karansankhwar09-tech/Alika-ai-releases/releases/tag/v2.0.0"><strong>v2.0.0 Binary Releases</strong></a> &bull;
    <a href="https://alika-ai.vercel.app/privacy.html"><strong>Privacy Policy</strong></a> &bull;
    <a href="https://alika-ai.vercel.app/terms.html"><strong>Terms of Service</strong></a>
  </p>
</div>

---

## Genuine Visual Showcase

### Windows 10 / 11 Desktop Companion (`1366x768`)

| Main Command Hub (`assets/ALIKA_DASHBOARD_HERO.png`) | Dynamic Notch Overview (`assets/ALIKA_NOTCH_OVERVIEW.png`) |
| :---: | :---: |
| ![ALIKA AI Windows Dashboard](assets/ALIKA_DASHBOARD_HERO.png) | ![ALIKA Dynamic Notch Overview](assets/ALIKA_NOTCH_OVERVIEW.png) |
| **System Doctor Vitals (`assets/ALIKA_DOCTOR_VITALS.png`)** | **5-Pillar Architecture (`assets/ALIKA_ARCHITECTURE_PILLARS.png`)** |
| ![Windows System Doctor](assets/ALIKA_DOCTOR_VITALS.png) | ![ALIKA Architecture Pillars](assets/ALIKA_ARCHITECTURE_PILLARS.png) |

### Android 15 Companion (`com.alika.android v2.0.0`, POCO M6 Pro 5G `1080x2460`)

| Home Console | Maarg Exam Study Hub | Optional Companion Sync UI |
| :---: | :---: | :---: |
| <img src="assets/android/android-home.webp" alt="ALIKA Android Home" width="220" /> | <img src="assets/android/android-study-hub.webp" alt="ALIKA Android Study Hub" width="220" /> | <img src="assets/android/android-companion-sync.webp" alt="ALIKA Android Companion Sync" width="220" /> |

> **Video Previews:** See the live interactive demos at [`https://alika-ai.vercel.app/`](https://alika-ai.vercel.app/) or inspect the bundled MP4 captures in this repository (`assets/alika-preview-3.mp4`, `assets/alika-preview.mp4`, `assets/alika-preview-2.mp4`).

---

## Architecture Overview

ALIKA AI separates local OS control, private credential storage, and real-time Gemini reasoning into clear boundaries:

1. **ALIKA Cortex (Gemini Live Multimodal Engine):** Bidirectional TLS WebSockets (`wss://`) for Hinglish & English spoken Q&A and barge-in interruption.
2. **ALIKA Chronicle & Life (`alika_daily_memory.sqlite`):** Local SQLite persistence for daily chronicles, Maarg 3-level exam syllabus tracking, Pomodoro focus sessions, and Knowledge Vault items.
   - Windows Store MSIX stores user data in `%USERPROFILE%\.alika-ai`.
   - Windows Direct NSIS stores user data in `%APPDATA%\Alika AI`.
   - Android keeps workspace notes and preferences inside its private app sandbox.
3. **Semantic Hands (`127.0.0.1:8765`):** FastAPI Windows loopback service executing user-requested UIA/hardware controls strictly on `localhost` with zero external port exposure.
4. **Screen & Camera Perception (Strict User Trigger):** `Alt+Q`, `Ctrl+Space`, `Ctrl+Alt+T`, and `Alt+C` capture single frames in volatile RAM, transmit only for the requested query, and immediately discard buffers (`track.stop()` on camera). Microphone, camera, and `tools_wakeword` background listeners start **OFF** at launch.
5. **Primary BYOK vs. Optional Cloud Modes:**
   - **Default (Primary Local BYOK):** Your Google AI Studio key stays local in `secrets.json` (or Android settings storage); traffic connects directly over TLS to Google Gemini endpoints without passing your personal API key through developer servers.
   - **Optional Guest Mode / Google Sign-In / Cloud Backup / Pairing:** Opt-in modes use Cloudflare Workers & D1 (`https://alika-cloud-backend.alika-brain.workers.dev`) for anonymous guest daily quotas (`/api/auth/guest`), OAuth login, short-lived Gemini Live tokens (`/api/live/token`), optional Daily Targets sync (`/api/targets`), and QR pairing (`/api/sync`, `/api/sync/events`). Devices stay **Offline / Local** unless explicitly enabled. Note: live cross-device PC–Android sync has not been independently verified end-to-end in this web hub repository audit.
6. **Optional Third-Party Services:** Live lookup commands query DuckDuckGo (`lite.duckduckgo.com` / `html.duckduckgo.com`); Policy 11.16 *Report AI Content* opens a sanitized pre-filled **public** GitHub Issue only after explicit user consent.

---

## Platform Comparison & Features

| Capability | Windows 10 / 11 (`v2.0.0`) | Android (`v2.0.0`, API 24–36) |
|---|---|---|
| **Distribution** | Microsoft Store (`9ND5HLW95F8M`) & Direct `.exe` | Signed Direct `.apk` (`PhonePe / Indus Appstore: In Review`) |
| **Voice Conversation** | Gemini Live `wss://` (`Alt+M`), Voice Interrupt | Fullscreen Voice Overlay (`450ms Mic Guard`) |
| **Screen / Visual Assist** | Volatile RAM Capture (`Alt+Q`, `Ctrl+Space`, OCR) | Camera Vision & Torch Intent |
| **Floating Companion UI** | Ice-White Dynamic Notch HUD (Media, Vitals, Tools, Notes) | Opt-In Floating Overlay Bubble (`SYSTEM_ALERT_WINDOW`) |
| **OS Control** | Loopback Win32 Agent (`127.0.0.1:8765`) | Android Native Bridge (Volume, Brightness, Intents) |
| **Study & Productivity** | Maarg Syllabus Tracker, Sticky To-Do, Pomodoro, Knowledge Vault | Exam Study Hub, Daily Targets, Break Nudge, Knowledge Vault |
| **Diagnostics & Help** | 5-Vital Windows System Doctor + User Manual | Android System Doctor + 12-Chapter User Manual |

---

## Installation & Verified SHA-256 Checksums (`v2.0.0`)

| Platform | Package / Channel | Exact Size | Verified SHA-256 Digest |
|---|---|---|---|
| **Windows (Recommended)** | [Microsoft Store — `Alika AI - Assistant`](https://apps.microsoft.com/detail/9ND5HLW95F8M) | MSIX Package | Store-signed (`9ND5HLW95F8M`) |
| **Windows Direct** | [`Alika.AI.Setup.exe`](https://github.com/karansankhwar09-tech/Alika-ai-releases/releases/download/v2.0.0/Alika.AI.Setup.exe) | `345,548,824 B` (`~329 MB`) | `63744620a1b9b2bafbdd651f9f9382b2f4f1dabf1730c2699aaac68a36aba69f` |
| **Android APK** | [`ALIKA.apk`](https://github.com/karansankhwar09-tech/Alika-ai-releases/releases/download/v2.0.0/ALIKA.apk) / [`ALIKA.apk`](https://github.com/karansankhwar09-tech/Alika-ai-releases/releases/tag/v2.0.0) | `6,845,394 B` (`~6.53 MB`) | `b2c1dbb5a28e1361f3e53a04879653e26958fc3c6ed098cf9442a97fc8d17674` |

**Verify Checksums Locally:**
```powershell
# Windows (PowerShell)
Get-FileHash .\Alika.AI.Setup.exe -Algorithm SHA256
```
```bash
# Android APK
sha256sum ALIKA.apk
```

*SmartScreen note:* For direct `.exe` installs outside Microsoft Store, verify the hash above before choosing *More info -> Run anyway*, or install from Microsoft Store (`9ND5HLW95F8M`) for automatic Store verification and updates.

---

## Documentation, Security & Community

- **Changelog:** [CHANGELOG.md](CHANGELOG.md)
- **Security & Vulnerability Disclosure:** [SECURITY.md](SECURITY.md) (`karansankhwar09@gmail.com`)
- **Technical Trust Audit:** [docs/TECHNICAL_TRUST_AUDIT.md](docs/TECHNICAL_TRUST_AUDIT.md)
- **Feedback & Bug Reports:** Open a [GitHub Issue](https://github.com/karansankhwar09-tech/alika-ai-web/issues) or join [GitHub Discussions](https://github.com/karansankhwar09-tech/alika-ai-web/discussions) *(never include API keys or `secrets.json`)*
- **Global Launch, Media Kit & Founder Docs:** [GitHub Presence Guide](docs/GITHUB_PRESENCE_GUIDE.md) &bull; [Media Kit](docs/MEDIA_KIT.md) &bull; [Press Release](docs/PRESS_RELEASE.md) &bull; [Video & Reel Scripts](docs/VIDEO_REEL_SCRIPTS.md) &bull; [Launch Kit](docs/LAUNCH_KIT_GLOBAL.md) &bull; [Engineering Deep-Dive](docs/DEVTO_TECHNICAL_ARTICLE.md) &bull; [Founder Story](docs/FOUNDER_STORY_INDIA.md)

---

<details>
<summary>Recommended GitHub Repository Metadata &amp; Social Preview Config (For Repo Settings)</summary>

See the full copy-paste pack for both `alika-ai-web` and `Alika-ai-releases` plus profile bio in [`docs/GITHUB_PRESENCE_GUIDE.md`](docs/GITHUB_PRESENCE_GUIDE.md):

- **Description (`alika-ai-web`):** `ALIKA AI v2.0.0 — Local-first multimodal voice & vision AI companion for Windows (Microsoft Store 9ND5HLW95F8M) & Android, powered by Gemini Live & BYOK.`
- **Website Homepage:** `https://alika-ai.vercel.app/`
- **Recommended Repository Topics:** `alika-ai`, `gemini-live`, `ai-assistant`, `voice-assistant`, `multimodal-ai`, `windows-app`, `android-app`, `microsoft-store`, `byok`, `local-first`, `sqlite`, `productivity`, `study-assistant`, `desktop-companion`, `vercel`
- **Social Preview Upload Image (GitHub Settings -> Options -> Social Preview):** Upload [`docs/assets/alika-github-social-preview.png`](docs/assets/alika-github-social-preview.png) (`1280x640` PNG).

</details>

**Publisher:** Developed by **karan (Karan Gautam)** &bull; Contact: `karansankhwar09@gmail.com` &bull; [Privacy Policy](https://alika-ai.vercel.app/privacy.html) &bull; [Terms of Service](https://alika-ai.vercel.app/terms.html)
