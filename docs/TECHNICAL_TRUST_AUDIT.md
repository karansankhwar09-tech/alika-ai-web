# ALIKA AI — Technical Trust & Claims Verification Report

**Audit Date:** 2026-12-09  
**Branch:** `launch/global-devrel-v1.0.4`  
**Verified Sources:** `Alika-ai-releases` GitHub API (`v1.0.0`, `v1.0.1`, `v1.0.4`), local binary manifest (`aapt2.exe` on `ALIKA-AI-v1.0.4.apk`), `privacy.html`, `terms.html`, `vercel.json`, and captured app screenshots.

---

## 1. Windows & Android Release Verification

| Platform | Distribution Channel | Exact Identifier / Version | Binary Size | Status |
|---|---|---|---|---|
| **Windows 10 / 11 (MSIX)** | Microsoft Store | App Name: `Alika AI - Assistant` · ID: `9ND5HLW95F8M` (`https://apps.microsoft.com/detail/9ND5HLW95F8M`) | Store MSIX | **Published / Live** |
| **Windows 10 / 11 (Direct)** | GitHub Releases (`v1.0.4`) | `Alika.AI.Setup.exe` (NSIS installer) | `345,446,888 B` (`~329.44 MB`) | **Live (`HTTP 200`)** |
| **Android 7.0+ (`minSdk 24`)** | Website Direct & GitHub `v1.0.4` | Package: `com.alika.android` · `versionCode: 2` · `versionName: 1.0.4` · `targetSdkVersion: 36` | `6,643,460 B` (`~6.34 MB`) | **Live (`HTTP 200`)** |
| **Android Appstore** | PhonePe / Indus Appstore | — | — | **In Review** (not yet live) |

---

## 2. GitHub Release Assets & SHA-256 Digests (`Alika-ai-releases`)

Verified directly against `https://api.github.com/repos/karansankhwar09-tech/Alika-ai-releases/releases` and local `Get-FileHash`:

| Tag | Published | Asset Filename | Exact Bytes | Verified SHA-256 Digest |
|---|---|---|---|---|
| `v1.0.4` | `2026-11-26T07:36:58Z` (assets updated `2026-12-07`) | `Alika.AI.Setup.exe` | `345,446,888` | `72dafc0b90ff177e65c1bdf915537d44468de2744b9c2560e634549dc4ea2df7` |
| `v1.0.4` | `2026-11-26T07:36:58Z` (assets updated `2026-12-07`) | `ALIKA.apk` *(GitHub)* / `ALIKA-AI-v1.0.4.apk` *(Vercel)* | `6,643,460` | `b00f934c9ed45baf813356210a5a49131336642877b3f28ea20c2f993b911db9` |
| `v1.0.1` | `2026-10-01T02:42:19Z` | `Alika.AI.Setup.exe` | `255,083,103` | `93cb6adb4e5088417932319d17865f9bdecd235dbd68...` |
| `v1.0.1` | `2026-10-01T02:42:19Z` | `ALIKA.apk` | `5,989,667` | `3cf26f6f9f097dc6f5201b338a9b5a285a9435425833...` |
| `v1.0.0` | `2026-09-25T01:22:21Z` | `Alika.Setup.exe` | `166,451,992` | `a3e0c98bffff864c60357f949370504056b5dfa3623f34b...` |

**Note on APK Filename Difference:** The v1.0.4 Android package is named `ALIKA.apk` on GitHub Releases and `ALIKA-AI-v1.0.4.apk` on Vercel (`/public/downloads/ALIKA-AI-v1.0.4.apk` and `/downloads/ALIKA-AI-v1.0.4.apk`). Both distribute the identical `6,643,460 B` binary with matching SHA-256 hash `b00f934c9ed45baf813356210a5a49131336642877b3f28ea20c2f993b911db9`.

---

## 3. Privacy Policy (`privacy.html`) & Terms (`terms.html`) Consistency

- **Publisher & App Alignment:** Both pages consistently attribute `ALIKA AI` to `Developed by karan (Karan Gautam)`, Store listing `Alika AI - Assistant`, and Android package `com.alika.android`.
- **Storage Paths Disclosed Accurately:**
  - Windows Direct (NSIS): `%APPDATA%\Alika AI`
  - Windows Microsoft Store (MSIX): `%USERPROFILE%\.alika-ai` (safe read-only migration from legacy folder on first launch)
  - Android: Private app storage & local database inside `com.alika.android` sandbox
- **Android Declared Permissions vs Policy:** Binary `AndroidManifest.xml` (`aapt2`) declares `INTERNET`, `RECORD_AUDIO`, `MODIFY_AUDIO_SETTINGS`, `CAMERA`, `VIBRATE`, `SYSTEM_ALERT_WINDOW`, `POST_NOTIFICATIONS`, `FOREGROUND_SERVICE`, and `FOREGROUND_SERVICE_SPECIAL_USE`. Zero permissions for contacts, SMS, call logs, background location, or ad IDs — matches `privacy.html` Section 4 word-for-word.
- **Website CSP Policy Alignment:** `vercel.json` locks `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()`. Website mic simulation (`js/main.js`) no longer calls `getUserMedia`.

---

## 4. Local Agent (`127.0.0.1:8765`) Security Documentation

- On Windows Desktop, FastAPI local automation (`Semantic Hands`) binds to loopback `127.0.0.1:8765` strictly upon user-initiated commands (window management, hardware brightness/volume controls, app launches, UIA actions).
- **Important Technical Boundary:** We document that `:8765` binds to loopback on user command (`privacy.html` Section 5 & `#privacy-trust`). We do **not** claim an external penetration test or formal third-party security audit has been conducted on the local desktop daemon.

---

## 5. Primary BYOK vs Optional Guest Mode & Sync Architecture

1. **Default — Primary Local BYOK (`secrets.json`):** User's personal Google AI Studio Gemini key is stored locally (`secrets.json` on Windows; local app storage on Android). Requests, voice audio (`wss://`), and user-triggered frames travel over TLS directly to Google Gemini endpoints without passing the user's BYOK key through developer servers.
2. **Optional — Free Guest Mode, Google Sign-In & Cloud Backup:** Hosted via Cloudflare Worker (`https://alika-cloud-backend.alika-brain.workers.dev`) and Cloudflare D1 (`/api/auth/guest`, `/api/auth/register`, `/api/auth/google/*`, `GET /api/me`, `POST /api/live/token`, `/api/targets*`, `/api/sync`, `/api/sync/events`). Daily free quotas reset `00:00 UTC`; session JWTs (`alika_cloud_token`, `alika_pairing_session`) remain client-clearable in Settings.
3. **Sync Caveat:** Both `SyncService` in `ALIKA-AI-v1.0.4.apk` and `android-companion-sync.webp` show the QR pairing UI & `/api/sync` routes, while defaults remain **Offline / Local**. End-to-end Windows ↔ Android pairing sync across live physical devices has **not** been runtime-verified in this repository's web QA.

---

## 6. Third-Party AI & Service Disclosures

Disclosed across `privacy.html`, `index.html`, and updated `README.md`:
- **Google LLC:** Gemini API, Gemini Live WebSockets, Google OAuth 2.0, and optional Python/Web Speech wake-phrase helper when enabled (`tools_wakeword` background listener is OFF at launch).
- **Cloudflare, Inc.:** Workers & D1 (`alika-cloud-backend.alika-brain.workers.dev`) only when opting into Guest Mode, Google Sign-In, Cloud Backup ephemeral tokens, or Target/Companion pairing sync.
- **DuckDuckGo:** `lite.duckduckgo.com` / `html.duckduckgo.com` strictly upon explicit live search/lookup commands.
- **GitHub, Inc.:** Giscus embedded discussions on the web hub and user-consented **public** GitHub Issues via Policy 11.16 *Report AI Content* (`karansankhwar09-tech/alika-ai-web/issues`).

---

## 7. Claims Audit & Remediation Status

| Area | Original Gap / Issue | Resolution Status |
|---|---|---|
| `README.md` Release URL | Linked to dead `karansankhwar09-tech/Alika-releases/releases` | **Fixed** on branch -> `Alika-ai-releases/releases` |
| `README.md` Scope & Privacy | Claimed *"100% private client-side BYOK"*, omitted Android & Cloudflare Guest Mode | **Fixed** on branch -> Full BYOK vs Guest Mode & multi-platform documentation |
| `index.html` Latency Copy | Contained unmeasured *"sub-second"* phrasing on 3 lines (`L807`, `L1332`, `L1479`) | **Fixed** on branch -> Changed to factual *"low-latency"* |
| `index.html` Gallery Card 13 | Cites *"Encrypted Keystore"* from app UI capture (`android-settings-vitals.webp`) | **Scoped** cleanly -> Verified UI capture label only; storage governed by `privacy.html` |
| `alika-ai-web` / `Alika-ai-releases` GitHub Settings & Release Title | Repo descriptions say *"100% private client-side BYOK"*, `topics=[]`, `Alika-ai-releases` homepage points to `alika-ai-web-eta.vercel.app`, `v1.0.4` release title says `"Android Production GA"` | **Prepared / Pending Auth & Approval** (cannot alter remote GitHub repository settings without user-authorized `repo` token) |
