(function (root) {
  'use strict';

  let deferredPrompt = null;
  let initialized = false;

  function isStandalone() {
    if (typeof window === 'undefined') return false;
    const mql = typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)');
    return Boolean((mql && mql.matches) || (typeof navigator !== 'undefined' && navigator.standalone === true));
  }

  function syncThemeColor(hex) {
    if (typeof document === 'undefined' || !hex) return;
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta && document.head) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    if (meta) meta.setAttribute('content', hex);
  }

  function registerServiceWorker() {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return false;
    if (typeof location === 'undefined') return false;
    // Skip file:// so direct local double-click never triggers a SecurityError
    if (location.protocol !== 'https:' && location.protocol !== 'http:') return false;
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
    return true;
  }

  function updateInstallButton(btn) {
    if (!btn) return;
    btn.style.display = deferredPrompt && !isStandalone() ? '' : 'none';
  }

  function init() {
    if (initialized || typeof window === 'undefined' || typeof document === 'undefined') return;
    initialized = true;
    registerServiceWorker();

    const getBtn = () => document.getElementById('btnInstall');
    const bindBtn = () => {
      const btn = getBtn();
      if (!btn || btn.dataset.pwaBound) return;
      btn.dataset.pwaBound = '1';
      updateInstallButton(btn);
      btn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        const promptEv = deferredPrompt;
        deferredPrompt = null;
        try {
          await promptEv.prompt();
          await promptEv.userChoice;
        } catch (_) {}
        updateInstallButton(btn);
      });
    };

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      bindBtn();
      updateInstallButton(getBtn());
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      updateInstallButton(getBtn());
    });

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bindBtn, { once: true });
    } else {
      bindBtn();
    }
  }

  const api = {
    isStandalone,
    syncThemeColor,
    registerServiceWorker,
    init
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.Chess16PWA = api;
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
