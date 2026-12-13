// assets/src/cache-buster.js
// Purpose: keep the HTML query strings and the SW cache version in sync.
// This file must NEVER delete caches, NEVER unregister the SW, and NEVER reload.
// All it does is record the app version and tell the SW to check for updates.
(function () {
    // ✅ SINGLE SOURCE OF TRUTH — must match the version in service-worker.js
    //    and the ?v= query strings in index.html.
    const APP_VERSION = '1.0.8';
    const STORAGE_KEY = 'app_version';
    const lastVersion = localStorage.getItem(STORAGE_KEY);

    console.log(`📱 cache-buster: ${APP_VERSION} (previous: ${lastVersion || 'none'})`);

    // Record the version regardless, so we don't keep re-logging.
    if (lastVersion !== APP_VERSION) {
        localStorage.setItem(STORAGE_KEY, APP_VERSION);
    }

    // Ask the SW to check for a new version (safe — SW decides what to do).
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        try {
            // Safe: no ports, no response expected, just a nudge.
            navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });
        } catch (e) {
            // Ignore — postMessage on a dying SW is harmless.
        }
    }

    // That's it. No cache deletes. No unregister. No reload.
})();