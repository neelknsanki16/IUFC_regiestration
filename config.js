/**
 * Shared Public Site Configuration — IEM eFootball Cup (IEM × IUFC)
 *
 * SAFE TO HOST PUBLICLY ON GITHUB PAGES:
 * Never put passwords or Personal Access Tokens in this file.
 */
window.IEM_CUP_CONFIG = {
  // Optional: Fill these in so your public share link knows your GitHub Pages URL
  // even when previewed offline.
  github: {
    owner: "",        // e.g. "your-github-username"
    repo: "",         // e.g. "iem-efootball-cup"
    branch: "main"
  },

  // Optional (Recommended for live multi-phone WhatsApp/Instagram registrations):
  // Paste your Firebase Web App config from Firebase Console -> Project Settings.
  // Leave blank to use GitHub Pages static sync (data/settings.json) + localStorage.
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  }
};
