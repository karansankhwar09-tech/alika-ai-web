# Security Policy — ALIKA AI

## Supported Versions & Official Channels

Only builds distributed through the verified channels below are official **ALIKA AI** releases:

| Platform | Channel | Official Source |
|---|---|---|
| **Windows 10 / 11** | Microsoft Store (`Alika AI - Assistant`) | [Microsoft Store ID `9ND5HLW95F8M`](https://apps.microsoft.com/detail/9ND5HLW95F8M) |
| **Windows 10 / 11** | Direct Installer (`Alika.AI.Setup.exe`) | [GitHub Releases (`Alika-ai-releases`)](https://github.com/karansankhwar09-tech/Alika-ai-releases/releases/tag/v2.0.0) |
| **Android 7.0+ (`minSdk 24`)** | Signed Direct APK (`com.alika.android`) | [alika-ai.vercel.app](https://github.com/karansankhwar09-tech/Alika-ai-releases/releases/download/v2.0.0/ALIKA.apk) or [`ALIKA.apk` (`v2.0.0`)](https://github.com/karansankhwar09-tech/Alika-ai-releases/releases/tag/v2.0.0) |

---

## Reporting a Vulnerability (Private Disclosure)

Please **do not** report security vulnerabilities, exposed endpoints, bypasses, or credential handling flaws in public GitHub Issues or Giscus Discussions.

Send private security reports directly to:
- **Email:** `karansankhwar09@gmail.com`

Include where possible:
1. Platform (`Windows MSIX`, `Windows NSIS .exe`, `Android .apk`, or `Website`) and exact version (`e.g. v2.0.0`).
2. Step-by-step reproduction notes or Proof of Concept.
3. Whether the issue affects local loopback execution (`127.0.0.1:8765`), API key handling (`secrets.json`), Android native bridge/permissions, or optional Cloudflare Worker endpoints (`alika-cloud-backend.alika-brain.workers.dev`).

---

## Important Warning: In-App Safety Reports & API Keys

- **Never post your Gemini API key (`secrets.json`), `alika_cloud_token`, `pairing.json`, or `alika_daily_memory.sqlite` files in public GitHub Issues.**
- The desktop/mobile app includes an explicit **Report AI Content** dialog (Policy 11.16) that generates sanitized previews without secrets and opens GitHub Issues **only** after explicit user consent. Issues filed via GitHub are **public**; users preferring private safety submissions can copy the preview and email `karansankhwar09@gmail.com` instead.

---

## Verifying Binary Checksums (`v2.0.0`)

Before running downloaded installers outside the Microsoft Store, verify SHA-256 integrity:

**Windows (`PowerShell`):**
```powershell
Get-FileHash .\Alika.AI.Setup.exe -Algorithm SHA256
# Expected: 63744620a1b9b2bafbdd651f9f9382b2f4f1dabf1730c2699aaac68a36aba69f
```

**Android APK (`sha256sum`):**
```bash
sha256sum ALIKA.apk   # (or ALIKA.apk from GitHub Releases)
# Expected: b2c1dbb5a28e1361f3e53a04879653e26958fc3c6ed098cf9442a97fc8d17674
```

---

## Architectural Boundaries

- **Microphone, Camera (`Alt+C`), and Wake-Word (`tools_wakeword`)** start **OFF** at launch.
- **Screen Vision (`Alt+Q` / `Ctrl+Space` / `Ctrl+Alt+T`)** captures strictly in volatile RAM for the triggered request and discards the RAM buffer immediately afterward.
- **Windows Automation Loop (`127.0.0.1:8765`)** binds strictly to localhost loopback upon user command.
- **Website CSP (`vercel.json`):** Browser camera and microphone access remain explicitly locked (`camera=(), microphone=()`) on `https://alika-ai.vercel.app/`.
