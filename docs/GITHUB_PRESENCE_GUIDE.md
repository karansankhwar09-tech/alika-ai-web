# GitHub Profile & Repository Metadata Guide — ALIKA AI

**Execution Note:** Neither `gh` CLI nor a GitHub `user`/`repo` Personal Access Token is configured in this shell session, so GitHub profile bio and repository settings could **not** be mutated automatically. All copy-paste metadata, asset locations, and ready `gh api` / PowerShell commands below are finalized for instant execution once you authorize and authenticate.

---

## 1. GitHub Profile (`karansankhwar09-tech`)

Currently `Name`, `Bio`, and `Blog` on [`github.com/karansankhwar09-tech`](https://github.com/karansankhwar09-tech) are blank. Apply the exact settings below under **Settings -> Profile**:

- **Name:** `Karan Gautam (karan)`
- **Bio (`117` chars, limit `160`):**
  `Independent software developer in India building ALIKA AI — voice & vision companion for Windows (MS Store) & Android.`
- **Website / URL:** `https://alika-ai.vercel.app/`
- **Location:** `India`
- **Pinned Repositories (Order):**
  1. `karansankhwar09-tech/alika-ai-web` *(Official Website, Documentation & Security Policy)*
  2. `karansankhwar09-tech/Alika-ai-releases` *(Signed Binary Releases & Verified SHA-256 Digests)*

---

## 2. Repository 1: `karansankhwar09-tech/alika-ai-web`

Current live metadata on GitHub (`description`) still calls ALIKA *"100% private client-side BYOK architecture"* and omits `topics` and Microsoft Store context (`issues=True`, `discussions=True`).

- **Description (`152` chars):**
  `ALIKA AI v1.0.4 — Local-first multimodal voice & vision AI companion for Windows (Microsoft Store 9ND5HLW95F8M) & Android, powered by Gemini Live & BYOK.`
- **Homepage Website:** `https://alika-ai.vercel.app/`
- **Recommended Topics (exact lowercase slugs, 15 max):**
  ```text
  alika-ai, gemini-live, ai-assistant, voice-assistant, multimodal-ai, windows-app, android-app, microsoft-store, byok, local-first, sqlite, productivity, study-assistant, desktop-companion, vercel
  ```
- **Social Preview Image (`1280x640` PNG):**
  Upload `docs/assets/alika-github-social-preview.png` (`285 KB`, exact `1280x640` PNG) under **Settings -> General -> Social preview**.

---

## 3. Repository 2: `karansankhwar09-tech/Alika-ai-releases`

Currently on GitHub:
- `homepage` points to stale `https://alika-ai-web-eta.vercel.app`
- `topics` are empty `[]`
- `README.md` is only `329 B`
- Release `v1.0.4` title still reads `ALIKA AI v1.0.4 (Windows & Android Production GA)`

Apply these exact fixes:

- **Description (`148` chars):**
  `Official verified Windows & Android v1.0.4 release binaries and SHA-256 checksums for ALIKA AI — published on Microsoft Store (9ND5HLW95F8M) & APK.`
- **Homepage Website:** `https://alika-ai.vercel.app/`
- **Recommended Topics:**
  ```text
  alika-ai, releases, windows-installer, android-apk, microsoft-store, msix, gemini-live, voice-assistant, sha256, desktop-app
  ```
- **Social Preview Image:** Upload `docs/assets/alika-github-social-preview.png` (`1280x640`).
- **Recommended Release `v1.0.4` Title:**
  `ALIKA AI v1.0.4 — Windows (Microsoft Store + Direct .exe) & Android Companion APK`

### Replacement `README.md` for `Alika-ai-releases` (Copy-Paste Ready)

```markdown
# ALIKA AI — Official Release Binaries & Checksums (`v1.0.4`)

Official binary release archive for **ALIKA AI**, a local-first multimodal voice & vision companion for **Windows 10 / 11** and **Android 7.0+ (`minSdk 24`, `targetSdk 36`)** built by **karan (Karan Gautam)**.

- **Official Hub & Documentation:** https://alika-ai.vercel.app/
- **Microsoft Store (`Alika AI - Assistant`):** https://apps.microsoft.com/detail/9ND5HLW95F8M
- **Main Source/Docs & Issue Tracker:** https://github.com/karansankhwar09-tech/alika-ai-web
- **Security Policy & Vulnerability Contact:** [`SECURITY.md`](https://github.com/karansankhwar09-tech/alika-ai-web/blob/main/SECURITY.md) (`karansankhwar09@gmail.com`)

## Verified `v1.0.4` Artifacts

| Platform | Asset / Channel | Exact Size | SHA-256 Digest |
|---|---|---|---|
| **Windows 10/11 (Recommended)** | [Microsoft Store (`9ND5HLW95F8M`)](https://apps.microsoft.com/detail/9ND5HLW95F8M) | MSIX Package | Store-signed |
| **Windows 10/11 Direct** | `Alika.AI.Setup.exe` | `345,446,888 B` (`~329 MB`) | `72dafc0b90ff177e65c1bdf915537d44468de2744b9c2560e634549dc4ea2df7` |
| **Android `com.alika.android`** | `ALIKA.apk` *(matches Vercel `ALIKA-AI-v1.0.4.apk`)* | `6,643,460 B` (`~6.34 MB`) | `b00f934c9ed45baf813356210a5a49131336642877b3f28ea20c2f993b911db9` |

Verify downloaded installers before running:

```powershell
# Windows
Get-FileHash .\Alika.AI.Setup.exe -Algorithm SHA256
```

```bash
# Android APK
sha256sum ALIKA.apk
```
```

---

## 4. Optional One-Shot PowerShell API Commands (After Creating Authenticated GitHub Token)

Run only after explicitly deciding to apply live metadata (`$env:GH_TOKEN` with `repo` and `user` scopes — never commit tokens):

```powershell
$headers = @{
  Authorization = "Bearer $env:GH_TOKEN"
  Accept = "application/vnd.github+json"
  "X-GitHub-Api-Version" = "2022-11-28"
}

# 1. Update alika-ai-web metadata & topics
Invoke-RestMethod -Method Patch -Uri "https://api.github.com/repos/karansankhwar09-tech/alika-ai-web" -Headers $headers -Body (@{
  description = "ALIKA AI v1.0.4 — Local-first multimodal voice & vision AI companion for Windows (Microsoft Store 9ND5HLW95F8M) & Android, powered by Gemini Live & BYOK."
  homepage = "https://alika-ai.vercel.app/"
} | ConvertTo-Json) -ContentType "application/json"

Invoke-RestMethod -Method Put -Uri "https://api.github.com/repos/karansankhwar09-tech/alika-ai-web/topics" -Headers $headers -Body (@{
  names = @("alika-ai","gemini-live","ai-assistant","voice-assistant","multimodal-ai","windows-app","android-app","microsoft-store","byok","local-first","sqlite","productivity","study-assistant","desktop-companion","vercel")
} | ConvertTo-Json) -ContentType "application/json"

# 2. Update Alika-ai-releases metadata & topics
Invoke-RestMethod -Method Patch -Uri "https://api.github.com/repos/karansankhwar09-tech/Alika-ai-releases" -Headers $headers -Body (@{
  description = "Official verified Windows & Android v1.0.4 release binaries and SHA-256 checksums for ALIKA AI — published on Microsoft Store (9ND5HLW95F8M) & APK."
  homepage = "https://alika-ai.vercel.app/"
} | ConvertTo-Json) -ContentType "application/json"

Invoke-RestMethod -Method Put -Uri "https://api.github.com/repos/karansankhwar09-tech/Alika-ai-releases/topics" -Headers $headers -Body (@{
  names = @("alika-ai","releases","windows-installer","android-apk","microsoft-store","msix","gemini-live","voice-assistant","sha256","desktop-app")
} | ConvertTo-Json) -ContentType "application/json"
```
