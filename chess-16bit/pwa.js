(function (root) {
  'use strict';

  let deferredPrompt = null;
  let initialized = false;
  let boardFullscreen = false;
  let enteredNativeFs = false;
  let waitingWorker = null;
  let updateRequested = false;
  let lastUpdateCheck = 0;
  let updateBannerEl = null;
  let updateStyleInjected = false;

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

  function ensureUpdateBanner() {
    if (typeof document === 'undefined' || !document.body) return null;
    if (!updateStyleInjected && document.head) {
      const style = document.createElement('style');
      style.id = 'pwaUpdateStyles';
      style.textContent = `
        #pwaUpdateBanner {
          position: fixed;
          left: 50%;
          bottom: max(14px, calc(10px + env(safe-area-inset-bottom, 0px)));
          transform: translateX(-50%);
          z-index: 50;
          display: none;
          align-items: center;
          gap: 10px;
          max-width: calc(100vw - 24px);
          padding: 8px 12px;
          background: var(--panel, rgba(24, 18, 36, 0.96));
          color: var(--cream, #f4ebd0);
          border: 2px solid var(--aura-main, #f2c14e);
          box-shadow: 0 0 20px rgba(var(--aura-rgb, 255, 224, 110), 0.45), 0 6px 20px rgba(0, 0, 0, 0.78);
          font-family: 'Courier New', Courier, monospace;
          font-size: 12px;
          font-weight: bold;
        }
        #pwaUpdateBanner.open { display: flex; }
        #pwaUpdateBanner .pwa-upd-msg { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        #pwaUpdateBanner .pwa-upd-actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
        #pwaUpdateBanner button { min-height: 30px; padding: 4px 10px; font-size: 11px; }
      `;
      document.head.appendChild(style);
      updateStyleInjected = true;
    }
    if (!updateBannerEl) {
      updateBannerEl = document.createElement('div');
      updateBannerEl.id = 'pwaUpdateBanner';
      updateBannerEl.setAttribute('role', 'status');
      updateBannerEl.setAttribute('aria-live', 'polite');
      updateBannerEl.innerHTML =
        '<span class="pwa-upd-msg">🔄 มีอัปเดตเวอร์ชันใหม่แล้ว!</span>' +
        '<div class="pwa-upd-actions">' +
          '<button type="button" id="btnPwaReload" class="active">อัปเดตเลย</button>' +
          '<button type="button" id="btnPwaDismiss" title="ปิดไว้ก่อน">✕</button>' +
        '</div>';
      document.body.appendChild(updateBannerEl);
      updateBannerEl.querySelector('#btnPwaReload').addEventListener('click', applyUpdate);
      updateBannerEl.querySelector('#btnPwaDismiss').addEventListener('click', () => {
        updateBannerEl.classList.remove('open');
      });
    }
    return updateBannerEl;
  }

  function showUpdateBanner(worker) {
    if (worker) waitingWorker = worker;
    const el = ensureUpdateBanner();
    if (el) el.classList.add('open');
    return Boolean(el);
  }

  function applyUpdate() {
    if (!waitingWorker) return false;
    updateRequested = true;
    const btn = typeof document !== 'undefined' && document.getElementById('btnPwaReload');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'กำลังอัปเดต...';
    }
    try {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    } catch (_) {}
    // Fallback reload if controllerchange does not fire in an older WebView
    if (typeof window !== 'undefined') {
      setTimeout(() => {
        if (updateRequested) {
          updateRequested = false;
          window.location.reload();
        }
      }, 1500);
    }
    return true;
  }

  function registerServiceWorker() {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return false;
    if (typeof location === 'undefined') return false;
    // Skip file:// so direct local double-click never triggers a SecurityError
    if (location.protocol !== 'https:' && location.protocol !== 'http:') return false;

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (updateRequested && typeof window !== 'undefined') {
        updateRequested = false;
        window.location.reload();
      }
    });

    navigator.serviceWorker.register('./sw.js', { scope: './' }).then((reg) => {
      if (!reg) return;
      if (reg.waiting && navigator.serviceWorker.controller) {
        showUpdateBanner(reg.waiting);
      }
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            showUpdateBanner(nw);
          }
        });
      });
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (!document.hidden && Date.now() - lastUpdateCheck > 60000) {
            lastUpdateCheck = Date.now();
            reg.update().catch(() => {});
          }
        });
      }
    }).catch(() => {});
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
    showUpdateBanner,
    applyUpdate,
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
