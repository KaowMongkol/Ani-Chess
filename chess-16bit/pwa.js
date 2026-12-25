(function (root) {
  'use strict';

  let deferredPrompt = null;
  let initialized = false;
  let boardFullscreen = false;
  let enteredNativeFs = false;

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

  function getNativeFsEl() {
    if (typeof document === 'undefined') return null;
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function isBoardFullscreen() {
    return boardFullscreen;
  }

  function setBoardFullscreen(enable) {
    const next = Boolean(enable);
    boardFullscreen = next;
    if (typeof document === 'undefined') return boardFullscreen;

    document.documentElement.classList.toggle('board-fullscreen', next);
    const fsBtn = document.getElementById('btnFullscreen');
    if (fsBtn) {
      fsBtn.classList.toggle('active', next);
      fsBtn.setAttribute('aria-pressed', String(next));
    }

    if (next) {
      const el = document.documentElement;
      const req = el && (el.requestFullscreen || el.webkitRequestFullscreen);
      if (typeof req === 'function' && !getNativeFsEl()) {
        try {
          const p = req.call(el);
          if (p && typeof p.then === 'function') {
            p.then(() => { enteredNativeFs = true; }).catch(() => { enteredNativeFs = false; });
          } else {
            enteredNativeFs = true;
          }
        } catch (_) {
          enteredNativeFs = false;
        }
      }
    } else {
      enteredNativeFs = false;
      if (getNativeFsEl()) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (typeof exit === 'function') {
          try {
            const p = exit.call(document);
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } catch (_) {}
        }
      }
    }
    return boardFullscreen;
  }

  function toggleBoardFullscreen(force) {
    return setBoardFullscreen(typeof force === 'boolean' ? force : !boardFullscreen);
  }

  function init() {
    if (initialized || typeof window === 'undefined' || typeof document === 'undefined') return;
    initialized = true;
    registerServiceWorker();

    const getBtn = () => document.getElementById('btnInstall');
    const bindUi = () => {
      const btn = getBtn();
      if (btn && !btn.dataset.pwaBound) {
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
      }

      const fsBtn = document.getElementById('btnFullscreen');
      if (fsBtn && !fsBtn.dataset.fsBound) {
        fsBtn.dataset.fsBound = '1';
        fsBtn.addEventListener('click', () => toggleBoardFullscreen());
      }

      const fsExit = document.getElementById('btnFsExit');
      if (fsExit && !fsExit.dataset.fsBound) {
        fsExit.dataset.fsBound = '1';
        fsExit.addEventListener('click', () => setBoardFullscreen(false));
      }
    };

    const onNativeFsChange = () => {
      if (!getNativeFsEl() && enteredNativeFs && boardFullscreen) {
        enteredNativeFs = false;
        setBoardFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onNativeFsChange);
    document.addEventListener('webkitfullscreenchange', onNativeFsChange);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && boardFullscreen && !getNativeFsEl()) {
        if (!document.querySelector('.overlay.open, .promo-overlay.open')) {
          setBoardFullscreen(false);
        }
      }
    });

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      bindUi();
      updateInstallButton(getBtn());
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      updateInstallButton(getBtn());
    });

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bindUi, { once: true });
    } else {
      bindUi();
    }
  }

  const api = {
    isStandalone,
    syncThemeColor,
    registerServiceWorker,
    isBoardFullscreen,
    toggleBoardFullscreen,
    init
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.Chess16PWA = api;
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
