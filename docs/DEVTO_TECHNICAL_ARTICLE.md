<!-- DEV Community Frontmatter (copy above fold when creating post; set published: true when ready)
---
title: "How I Built ALIKA AI: Architecture Notes on a Local-First Windows & Android Gemini Live Companion"
published: false
description: "Separating local OS automation (127.0.0.1:8765), primary BYOK keys, optional Cloudflare Worker Guest quotas, MSIX storage (%USERPROFILE%\\.alika-ai), and a < 17 KB JS launch hub."
tags: ai, windows, android, webdev
---
-->

# How I Built ALIKA AI: Architecture Notes on a Local-First Windows & Android Gemini Live Companion

*By Karan Gautam (`@karansankhwar09-tech`) — Ready for DEV Community (`dev.to`)*

Building an AI companion that touches voice, screen perception, desktop window automation, and mobile study tools teaches you one lesson quickly: **trust isn't a badge in your footer — it's an architectural constraint.**

While shipping **ALIKA AI v1.0.4** across the **Microsoft Store (`9ND5HLW95F8M`)**, standalone Windows NSIS builds, and an **Android companion APK (`com.alika.android`, `minSdk 24`)**, I had to solve several concrete engineering trade-offs on a **₹0 budget**. Here is how the system actually works under the hood.

---

## 1. Separating AI Reasoning from Local OS Execution (`127.0.0.1:8765`)

On Windows Desktop, ALIKA does not grant remote cloud servers arbitrary shell access to your PC. Instead, UI and system operations run across two strictly decoupled layers:

- **ALIKA Cortex (Cloud Inference Over TLS):** Handles bidirectional speech (`wss://` to Google Gemini Live) and triggered screen/camera queries (`Alt+Q`, `Ctrl+Space`, `Ctrl+Alt+T`, `Alt+C`).
- **Semantic Hands (`127.0.0.1:8765`):** A FastAPI agent bound exclusively to localhost loopback that handles authorized Windows UI Automation (UIAutomation) actions, brightness/volume sliders, window focus, and app launching **only upon user-initiated command**.

Keeping automation on `127.0.0.1` eliminates external port exposure while keeping every system call inspectable inside local diagnostics logs (*Windows System Doctor*).

---

## 2. Primary Local BYOK vs. Optional Cloudflare Guest Mode

Strict BYOK (*Bring Your Own Key*) is great for privacy and keeps creator API hosting costs at ₹0, **but creates onboarding friction** for users who don't yet have a Google AI Studio API key.

To solve both cleanly without misleading users:
1. **Default — Primary Local BYOK:** Your personal Gemini API key resides locally in `secrets.json` (or private Android app storage). Prompts, PCM voice frames, and user-triggered screen captures route directly from your device to Google endpoints. Your personal key is never sent to Cloudflare or developer servers.
2. **Opt-In — Free Guest Mode & Cloud Backup:** When a user explicitly enables Guest Mode or Google Sign-In instead of providing their own key, the app authenticates with a Cloudflare Worker (`https://alika-cloud-backend.alika-brain.workers.dev`) using routes such as `/api/auth/guest` and `/api/live/token` to enforce daily quotas (`00:00 UTC` reset) and mint short-lived Gemini Live WebSocket tokens. Even then, real-time audio connects directly to Google Gemini Live rather than archiving conversations in a cloud database.

---

## 3. Microsoft Store MSIX Data Preservation (`%USERPROFILE%\.alika-ai`)

One nasty gotcha when migrating an existing Windows desktop app to the Microsoft Store (MSIX) is **AppData virtualization**. By default, MSIX writes to a virtualized container (`%LOCALAPPDATA%\Packages\...\LocalCache`) that can isolate or complicate clean user backups on uninstall.

ALIKA's Store Edition stores user SQLite databases (`alika_daily_memory.sqlite`), `memories.json`, `targets.json`, and `secrets.json` inside a non-virtualized user directory (`%USERPROFILE%\.alika-ai`). On first launch of the Microsoft Store app, eligible existing config files in `%APPDATA%\Alika AI` are copied safely in read-only mode without deleting or mutating legacy Direct Edition files.

---

## 4. Android Companion Architecture (`minSdk 24` to `targetSdk 36`)

Inspecting `ALIKA-AI-v1.0.4.apk` shows the Android build's minimal permission footprint:
- **Always opt-in hardware & overlay:** `RECORD_AUDIO`, optional `CAMERA`, and `SYSTEM_ALERT_WINDOW` / `FOREGROUND_SERVICE_SPECIAL_USE` (for the Floating Voice Bubble over other apps) stay inactive until manually toggled ON in Settings.
- **No invasive scopes:** Zero requests for Contacts, SMS, Call Logs, Advertising IDs, or background location.
- **Shared Core UI, Native OS Bridge:** Built with Capacitor/WebView + native Android vitals bridge displaying device telemetry (free RAM, battery, storage, native intents) cleanly on Android 7.0+ (`minSdk 24`) up to Android 16 (`targetSdk 36`).

---

## 5. Optimizing the Static 2050 Release Hub (`16.94 KB` Gzipped JS)

When building the official release hub ([alika-ai.vercel.app](https://alika-ai.vercel.app/)), I avoided heavy SPA frameworks and WebGL bloat in favor of native browser primitives:
- **Single-Decoder Living Persona:** Instead of stacking six concurrent `<video>` elements (which crashes or stalls hardware decoders on mobile Android Chrome), one `<video>` swaps `src`/`poster` dynamically over a `256x256` 2D Canvas aura capped at `30fps` and paused offscreen.
- **Strict Compositor Budget (`<= 3` `backdrop-filter` elements):** Heavy CSS blur filters destroy 60fps scrolling on mid-range mobile GPUs. Every card uses rich multi-stop obsidian translucent fills while reserving `backdrop-filter` strictly for the top navigation bar, mobile dock, and `>= 1440px` desktop chapter rail.
- **Reproducible Binary Trust:** Every installer displays full copyable SHA-256 hashes verified directly against GitHub Releases (`Get-FileHash` for `Alika.AI.Setup.exe`, `sha256sum` for `ALIKA-AI-v1.0.4.apk`).

---

## Try It or Inspect the Release Artifacts

- **Live Website:** [https://alika-ai.vercel.app/](https://alika-ai.vercel.app/)
- **Microsoft Store (`9ND5HLW95F8M`):** [Alika AI - Assistant](https://apps.microsoft.com/detail/9ND5HLW95F8M)
- **GitHub Releases (`v1.0.4`):** [karansankhwar09-tech/Alika-ai-releases](https://github.com/karansankhwar09-tech/Alika-ai-releases/releases/tag/v1.0.4)
- **Privacy Policy & Data Boundary:** [https://alika-ai.vercel.app/privacy.html](https://alika-ai.vercel.app/privacy.html)
