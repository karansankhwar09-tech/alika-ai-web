# Building ALIKA AI in India on a ₹0 Budget: Founder Story & Positioning Draft

*Authentic developer narrative by Karan Gautam (`karan`). Every release milestone, Store ID, and architectural detail below corresponds directly to published builds and documentation.*

---

## The Problem Close to Home

Most AI software today is designed like a SaaS subscription portal for Silicon Valley desktops: browser-heavy, subscription-gated from day one, and blind to how students and developers actually work across India.

If you are studying for competitive exams like **SSC CGL**, switching between Hinglish voice thoughts, heavy PDFs, code errors on Windows 10/11, and quick revision sessions on a mid-range Android phone, opening ten browser tabs to copy-paste screenshots breaks your focus before you even ask a question.

I wanted a companion that felt personal, spoke comfortably across **Hinglish and English**, lived neatly at the edge of my screen instead of swallowing it, and kept my study notes on my own disk without forcing me into a paid subscription paywall.

That experiment became **ALIKA AI**.

---

## Shipping Step by Step on Zero Budget

Without funding or a paid cloud team, every architecture choice had to earn its keep:

1. **First Windows Prototype (`v1.0.0`, Sept 2026 -> `v1.0.1`, Oct 2026):**
   Started as a standalone executable (`Alika.Setup.exe`) connecting directly over TLS WebSockets (`wss://`) to Google Gemini Live using a user-supplied Google AI Studio API key (`BYOK`). Adding on-demand `Alt+Q` RAM-only screen reading meant you could highlight a traceback or math question right off your screen and discuss it out loud without saving temporary screenshots to disk.
2. **Building the Daily Study & OS Layer (`v1.0.4`, Nov–Dec 2026):**
   Added the **Dynamic Notch HUD** (inspired by clean glanceable OS bars — holding media controls, system vitals, Pomodoro focus clock, sticky scratchpad), **Windows System Doctor** diagnostics, local **SQLite episodic chronicle (`alika_daily_memory.sqlite`)**, and the **Maarg 3-Level Syllabus Tracker & Knowledge Vault**.
3. **Crossing the Microsoft Store Bar (`9ND5HLW95F8M`):**
   Getting *Alika AI - Assistant* published live on the **Microsoft Store** pushed real software hygiene: non-virtualized user storage under `%USERPROFILE%\.alika-ai` so updates never erase a student's local notes, in-app safety reporting (Policy 11.16) with clear public GitHub Issue consent warnings, and an exhaustive Privacy Policy explaining every local file and optional endpoint.
4. **Bringing ALIKA to Pocket Screens (`com.alika.android v1.0.4`):**
   Students don't carry laptops everywhere. Built and packaged the lightweight **6.34 MB** signed Android companion (`minSdk 24` / Android 7.0+ through target Android 16) featuring an opt-in Floating Voice Bubble, Memory Core, Knowledge Vault, and Exam Study Hub — with PhonePe / Indus Appstore distribution currently *In Review* alongside verified direct APK downloads.

---

## Honest Engineering Over Hype

Bootstrapping solo from India means users naturally scrutinize trust — especially for downloadable `.exe` and `.apk` software:
- **Zero hidden servers in default BYOK:** Your Google AI Studio key stays on your device (`secrets.json`).
- **Clear separation for Guest Mode:** When users don't have a key yet and opt into Free Guest Mode, traffic passes through a lightweight Cloudflare Worker solely for quota limits and short-lived Live tokens — never pretending *"100% offline magic"* when cloud APIs are used.
- **Reproducible checksums:** Every Windows `.exe` (`Alika.AI.Setup.exe`) and Android `.apk` (`ALIKA-AI-v1.0.4.apk`) publishes its full SHA-256 digest publicly so anyone can verify integrity locally via `Get-FileHash` or `sha256sum`.

ALIKA AI is still an early, solo-engineered indie project (`karansankhwar09-tech`). Every milestone — from fixing Windows SmartScreen confusion via Microsoft Store publishing to optimizing mobile video decoders cleanly on a mid-range 5G phone — has been built in the open, one real constraint at a time.

---

## Short Founder Bios (Ready for Profiles & Submissions)

- **One-Line Bio (Product Hunt / DEV / GitHub Profile):**
  `Independent software developer from India building ALIKA AI — a local-first Windows (Microsoft Store) & Android voice/vision companion.`
- **Short Paragraph Bio (Podcasts / AlternativeTo / About):**
  `Karan Gautam is an independent developer in India and creator of ALIKA AI, a bilingual Hinglish/English voice, screen vision, and study companion published on the Microsoft Store (Alika AI - Assistant) and Android (com.alika.android). Focused on local-first BYOK software architecture, transparent data boundaries, and practical desktop productivity tools on zero cloud overhead.`
