// Dev-only live reload. Chrome caches content-script files when the extension
// loads, so a CSS edit needs an extension reload plus a page reload. Open tabs
// ping this worker (see content.js); it re-reads the files from disk and
// reloads the extension when one changed. The tabs then notice their context
// died and reload themselves.
//
// Store builds carry an update_url, unpacked ones don't: this stays inert there.
const manifest = chrome.runtime.getManifest();
const DEV = !("update_url" in manifest);

// Popup files are not watched: Chrome reads them from disk on every open.
const WATCHED = [
  ...new Set([
    "manifest.json",
    manifest.background.service_worker,
    ...manifest.content_scripts.flatMap((s) => [...(s.css ?? []), ...(s.js ?? [])]),
  ]),
];

async function snapshot() {
  const texts = await Promise.all(
    WATCHED.map(async (path) => {
      const res = await fetch(chrome.runtime.getURL(path), { cache: "no-store" });
      return res.text();
    })
  );
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texts.join("\0")));
  return { manifest: texts[0], hash: btoa(String.fromCharCode(...new Uint8Array(digest))) };
}

// The baseline lives in session storage, not in a variable: Chrome stops
// this worker after 30 s without a ping (while every Twitch tab is hidden,
// behind the editor say), and a restarted worker would otherwise take the
// files already edited as its baseline and miss the change. Session storage
// survives the worker and is cleared when the extension reloads.
let checking = false;

async function check() {
  if (checking) return;
  checking = true;
  try {
    const current = await snapshot();
    const { rsDevBaseline } = await chrome.storage.session.get("rsDevBaseline");
    if (!rsDevBaseline) {
      await chrome.storage.session.set({ rsDevBaseline: current.hash });
    } else if (current.hash !== rsDevBaseline) {
      // A broken manifest would leave the extension disabled: wait for a valid one.
      JSON.parse(current.manifest);
      chrome.runtime.reload();
    }
  } catch {
    // File mid-save or manifest not valid yet: try again on the next ping.
  } finally {
    checking = false;
  }
}

if (DEV) {
  check();
  chrome.runtime.onMessage.addListener((message) => {
    if (message?.type === "rs-dev-check") check();
  });
}
