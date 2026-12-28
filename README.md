# IEM eFootball Cup — GitHub Pages Portal (Managed by IUFC)

This folder is ready to upload directly to a **free GitHub repository** and host on **GitHub Pages** with **zero build tools required**.

## Folder Structure
- `index.html` — Public 5-player registration form (zero admin visibility, live sharing link at the bottom)
- `admin.html` — Separate password-protected Admin Portal (password: `IUFC_ADMIN_2019`)
- `config.js` — Public site settings for GitHub repo info & optional Firebase Firestore live two-way sync
- `data/settings.json` — Published branding, College/Clan logos, tournament title, slot limit & open/closed status
- `data/public_registry.json` — Privacy-safe slot counter, normalized team names & SHA-256 mobile hashes (no phone numbers exposed)
- `firestore.rules` — Starter Firestore rules if you enable live Firebase multi-device sync
- `.nojekyll` — Ensures GitHub Pages serves all files verbatim

---

## Step 1: Host Free on GitHub Pages (3 Minutes)
1. Create a **public** repository on GitHub (e.g., `iem-efootball-cup`).
2. Click **Add file → Upload files** and upload everything inside this folder (including the `data/` folder and `.nojekyll`).
3. Click **Commit changes**.
4. Go to **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → click **Save**.
5. After ~1 minute, your live website URLs will be:
   - **Public Form (share on WhatsApp / Instagram):** `https://<your-username>.github.io/<repo-name>/`
   - **Admin Panel (keep private!):** `https://<your-username>.github.io/<repo-name>/admin.html`

> **Why didn't local files sync before?** Opening `index.html` and `admin.html` directly from your computer (`file://`) isolates browser `localStorage` per file/device. Hosting both on the same GitHub Pages `https://` URL shares the origin cleanly!

---

## Step 2: Sync Admin Changes to Every Visitor (Choose One)

### Option A — GitHub Direct Publish (Built-in, Admin → Public Sync)
Best when you want logo/title/slot/open-close changes made in `admin.html` to publish straight to your GitHub Pages site without creating a Firebase project.
1. On GitHub, go to **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Set **Repository access** to **Only select repositories** → pick your tournament repo.
3. Under **Repository permissions**, set **Contents** to **Read and write**.
4. Open `admin.html` → unlock with `IUFC_ADMIN_2019` → **Cloud & GitHub Sync** tab.
5. Enter your GitHub username, repo name, branch (`main`), and paste the token (it stays **only** in your browser, never pushed to GitHub).
6. Toggle **Auto-publish to GitHub on save** (or click **Publish Changes to GitHub**). GitHub Pages usually updates globally within **30–90 seconds**.

*(Note: Static GitHub Pages alone cannot receive form submissions from players' phones into one central database—use Option B below for live two-way WhatsApp/Instagram registration sync.)*

### Option B — Firebase Firestore (Recommended: Real-Time Two-Way Sync Across ALL Phones)
With Firebase's free Spark plan (no credit card needed):
- Logo/title/open-close edits in `admin.html` update **every open phone in ~1 second**.
- Every team submitted from WhatsApp/Instagram on **any phone** lands immediately in your `admin.html` dashboard.
- Duplicate team names and duplicate mobile numbers are blocked atomically worldwide.

Setup steps:
1. Go to https://console.firebase.google.com/ → **Create project** → add a **Web App** (`</>`).
2. Copy the `firebaseConfig` object into `config.js` (`firebase: { apiKey, authDomain, projectId, ... }`).
3. In Firebase Console → **Build → Firestore Database → Create database**.
4. Paste the starter rules from `firestore.rules` (for strict security against scraping player numbers, enable **Authentication → Email/Password** and restrict `teams` reads/updates/deletes to `request.auth != null`).
5. Commit the updated `config.js` to GitHub. Both `index.html` and `admin.html` switch to **Live Cloud Sync** automatically!

---

## Security Reminder
- Keep `admin.html`'s link private and do **not** commit any GitHub Personal Access Token into `config.js` or any file in your repo.
- Client-side password gating (`IUFC_ADMIN_2019`) blocks casual visitors from using the UI; use Firebase Auth + restricted Firestore Rules if collecting real personal phone numbers publicly.
- If your GitHub repo is **public**, avoid turning on "Commit full `data/teams.json`" in `admin.html` unless you are okay with repo visitors seeing registered player details. Use **Option B (Firebase)** or **Excel exports** instead.
