(function (root) {
  'use strict';

  const DEFAULT_DURATION = 1580;
  const imgCache = {};
  let styleInjected = false;
  let rootEl = null;
  let activeState = null;
  let audioCtx = null;

  function parseHex(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || '#f2c14e');
    const n = m ? parseInt(m[1], 16) : 0xf2c14e;
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function rgbStr(c) {
    return `${c.r}, ${c.g}, ${c.b}`;
  }

  function mixRgb(a, b, t) {
    const k = Math.max(0, Math.min(1, t));
    return {
      r: Math.round(a.r + (b.r - a.r) * k),
      g: Math.round(a.g + (b.g - a.g) * k),
      b: Math.round(a.b + (b.b - a.b) * k)
    };
  }

  function toHex(c) {
    const h = (v) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0');
    return `#${h(c.r)}${h(c.g)}${h(c.b)}`;
  }

  function resolveSkinsApi() {
    if (root && root.Chess16Skins) return root.Chess16Skins;
    if (typeof require === 'function') {
      try { return require('./skins.js'); } catch (_) {}
    }
    return null;
  }

  function buildCutInPayload(opts) {
    const o = opts || {};
    const skinsApi = resolveSkinsApi();
    const meta = skinsApi && typeof skinsApi.getSkinCutInData === 'function'
      ? skinsApi.getSkinCutInData(o.skinId)
      : { id: o.skinId || 'classic', name: 'Classic 16-Bit', series: '16-Bit Anime Arena', quote: 'ถึงเวลาปิดเกมแล้ว!', accent: '#f2c14e', skin: null };

    const accent = o.accent || meta.accent || '#f2c14e';
    const baseRgb = parseHex(accent);
    const brightHex = toHex(mixRgb(baseRgb, { r: 255, g: 255, b: 255 }, 0.62));
    const deepHex = toHex(mixRgb({ r: 8, g: 5, b: 18 }, baseRgb, 0.26));

    return {
      skinId: meta.id,
      skin: meta.skin,
      name: o.name || meta.name,
      series: o.series !== undefined ? o.series : meta.series,
      quote: o.quote || meta.quote,
      badge: o.badge || '★ SPECIAL MOVE!',
      subTag: o.subTag || '',
      accent,
      brightHex,
      deepHex,
      rgb: rgbStr(baseRgb),
      duration: Math.max(700, Number(o.duration) || DEFAULT_DURATION)
    };
  }

  function playCutInChime() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const notes = [
        { f1: 740, f2: 1480, dur: 0.14, delay: 0, type: 'triangle', vol: 0.065 },
        { f1: 1110, f2: 1760, dur: 0.16, delay: 0.045, type: 'square', vol: 0.042 },
        { f1: 1568, f2: 2093, dur: 0.20, delay: 0.09, type: 'triangle', vol: 0.05 }
      ];
      for (const n of notes) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = n.type;
        osc.frequency.setValueAtTime(n.f1, now + n.delay);
        osc.frequency.exponentialRampToValueAtTime(n.f2, now + n.delay + n.dur);
        gain.gain.setValueAtTime(n.vol, now + n.delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + n.delay + n.dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + n.delay);
        osc.stop(now + n.delay + n.dur);
      }
    } catch (_) {}
  }

  function ensureStylesAndDom() {
    if (typeof document === 'undefined') return null;
    if (!styleInjected) {
      const style = document.createElement('style');
      style.id = 'animeCutinStyles';
      style.textContent = `
        #animeCutinRoot {
          position: fixed;
          inset: 0;
          z-index: 45;
          pointer-events: none;
          display: none;
          overflow: hidden;
          font-family: 'Courier New', Courier, monospace;
        }
        #animeCutinRoot.open { display: block; }
        .cutin-scrim {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at center, rgba(10, 6, 20, 0.16) 0%, rgba(6, 3, 14, 0.52) 100%);
          opacity: 0;
          will-change: opacity;
        }
        .cutin-flash {
          position: absolute;
          inset: 0;
          background: linear-gradient(108deg, transparent 22%, rgba(255, 255, 255, 0.78) 50%, transparent 78%);
          opacity: 0;
          will-change: opacity, transform;
        }
        .cutin-stage {
          position: absolute;
          left: -4vw;
          right: -4vw;
          top: 46%;
          transform: translateY(-50%) rotate(-2.4deg);
          display: flex;
          align-items: center;
          justify-content: center;
          will-change: transform, opacity;
        }
        .cutin-ribbon {
          position: relative;
          width: 100%;
          height: 132px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow:
            0 0 36px rgba(var(--ci-rgb), 0.55),
            0 12px 32px rgba(4, 2, 10, 0.82);
          will-change: transform, opacity;
        }
        .cutin-fx-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          image-rendering: auto;
        }
        .cutin-inner {
          position: relative;
          z-index: 2;
          width: min(860px, 92vw);
          height: 132px;
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 0 22px;
          overflow: visible;
        }
        .cutin-portrait-wrap {
          position: relative;
          width: 176px;
          height: 176px;
          flex-shrink: 0;
          margin-top: -6px;
          will-change: transform, opacity;
        }
        .cutin-portrait-canvas {
          display: block;
          width: 176px;
          height: 176px;
          image-rendering: pixelated;
        }
        .cutin-copy {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 5px;
          transform: rotate(1.1deg);
          will-change: transform, opacity;
        }
        .cutin-top-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
        }
        .cutin-badge {
          display: inline-block;
          padding: 3px 12px;
          transform: skewX(-16deg);
          background: linear-gradient(90deg, var(--ci-accent) 0%, var(--ci-bright) 100%);
          border: 2px solid #09060e;
          box-shadow:
            0 0 14px rgba(var(--ci-rgb), 0.85),
            3px 3px 0 #09060e;
        }
        .cutin-badge span {
          display: inline-block;
          transform: skewX(16deg);
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 1px;
          color: #0b0614;
          text-transform: uppercase;
        }
        .cutin-series {
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: var(--ci-bright);
          text-shadow: 2px 2px 0 #09060e, 0 0 10px rgba(var(--ci-rgb), 0.7);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 340px;
        }
        .cutin-name-row {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 8px;
        }
        .cutin-name {
          font-size: clamp(19px, 3vw, 27px);
          font-weight: 900;
          letter-spacing: 0.6px;
          color: #ffffff;
          line-height: 1.1;
          text-shadow:
            3px 3px 0 #080410,
            -1px -1px 0 #080410,
            0 0 16px rgba(var(--ci-rgb), 0.92),
            0 0 30px rgba(var(--ci-rgb), 0.45);
        }
        .cutin-subtag {
          font-size: 12px;
          font-weight: bold;
          color: var(--ci-bright);
          background: rgba(8, 5, 16, 0.72);
          border: 1.5px solid var(--ci-accent);
          padding: 1px 7px;
          text-shadow: 1px 1px 0 #080410;
        }
        .cutin-quote {
          display: inline-block;
          align-self: flex-start;
          max-width: 100%;
          padding: 5px 12px 5px 11px;
          background: linear-gradient(90deg, rgba(10, 6, 20, 0.86) 0%, rgba(10, 6, 20, 0.56) 100%);
          border-left: 4px solid var(--ci-accent);
          box-shadow: 0 0 12px rgba(var(--ci-rgb), 0.28);
          font-size: clamp(13px, 1.8vw, 16px);
          font-weight: bold;
          color: #fff8ea;
          line-height: 1.35;
          text-shadow: 2px 2px 0 #080410;
        }
        @media (max-width: 620px) {
          .cutin-ribbon, .cutin-inner { height: 102px; }
          .cutin-inner { gap: 10px; padding: 0 12px; width: 96vw; }
          .cutin-portrait-wrap, .cutin-portrait-canvas { width: 112px; height: 112px; }
          .cutin-copy { gap: 3px; }
          .cutin-badge { padding: 2px 8px; }
          .cutin-badge span { font-size: 10px; letter-spacing: 0.6px; }
          .cutin-series { display: none; }
          .cutin-name { font-size: clamp(15px, 4.4vw, 21px); }
          .cutin-subtag { font-size: 10px; padding: 1px 5px; }
          .cutin-quote { font-size: 11px; line-height: 1.25; padding: 3px 8px; }
        }
      `;
      document.head.appendChild(style);
      styleInjected = true;
    }

    if (!rootEl) {
      rootEl = document.createElement('div');
      rootEl.id = 'animeCutinRoot';
      rootEl.setAttribute('aria-hidden', 'true');
      rootEl.innerHTML = `
        <div class="cutin-scrim"></div>
        <div class="cutin-flash"></div>
        <div class="cutin-stage">
          <div class="cutin-ribbon">
            <canvas class="cutin-fx-canvas" width="960" height="140"></canvas>
            <div class="cutin-inner">
              <div class="cutin-portrait-wrap">
                <canvas class="cutin-portrait-canvas" width="176" height="176"></canvas>
              </div>
              <div class="cutin-copy">
                <div class="cutin-top-row">
                  <div class="cutin-badge"><span></span></div>
                  <div class="cutin-series"></div>
                </div>
                <div class="cutin-name-row">
                  <div class="cutin-name"></div>
                  <div class="cutin-subtag"></div>
                </div>
                <div class="cutin-quote"></div>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(rootEl);
    }
    return rootEl;
  }

  function resolveSpriteImage(skin, providedImg) {
    if (providedImg && providedImg.complete && providedImg.naturalWidth > 0) return providedImg;
    if (!skin || skin.type !== 'sheet' || !skin.src || typeof Image === 'undefined') return null;
    if (!imgCache[skin.id]) {
      const img = new Image();
      img.src = skin.src;
      imgCache[skin.id] = img;
    }
    const cached = imgCache[skin.id];
    return cached.complete && cached.naturalWidth > 0 ? cached : null;
  }

  function drawStar(tctx, cx, cy, rOut, rIn, rot, fill, glow) {
    tctx.save();
    tctx.translate(cx, cy);
    tctx.rotate(rot);
    if (glow) {
      tctx.shadowColor = glow;
      tctx.shadowBlur = 8;
    }
    tctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const r = i % 2 === 0 ? rOut : rIn;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) tctx.moveTo(px, py); else tctx.lineTo(px, py);
    }
    tctx.closePath();
    tctx.fillStyle = fill;
    tctx.fill();
    tctx.restore();
  }

  function drawHexPolygon(tctx, cx, cy, r, rot) {
    tctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = rot + (i / 6) * Math.PI * 2;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) tctx.moveTo(px, py); else tctx.lineTo(px, py);
    }
    tctx.closePath();
  }

  function drawRibbonFx(fctx, W, H, sec, enterP, payload, lines, sparks, secondaryRgb, specialMode) {
    fctx.clearRect(0, 0, W, H);

    // 1. Rich deep gradient ribbon body synced to special mode (NERV / Makima / Reze) or character accent
    const bg = fctx.createLinearGradient(0, 0, W, H * 0.6);
    if (specialMode === 'eva-nerv') {
      bg.addColorStop(0, '#050103');
      bg.addColorStop(0.26, '#24050b');
      bg.addColorStop(0.62, 'rgba(230, 25, 46, 0.42)');
      bg.addColorStop(0.86, '#210409');
      bg.addColorStop(1, '#050103');
    } else if (specialMode === 'csm-makima') {
      bg.addColorStop(0, '#060103');
      bg.addColorStop(0.26, '#2b0610');
      bg.addColorStop(0.62, 'rgba(217, 20, 43, 0.40)');
      bg.addColorStop(0.86, '#240b08');
      bg.addColorStop(1, '#060103');
    } else if (specialMode === 'csm-reze') {
      bg.addColorStop(0, '#060414');
      bg.addColorStop(0.24, '#24104a');
      bg.addColorStop(0.58, 'rgba(255, 61, 138, 0.36)');
      bg.addColorStop(0.84, '#281140');
      bg.addColorStop(1, '#060414');
    } else if (specialMode === 'violet-leiden') {
      bg.addColorStop(0, '#081324');
      bg.addColorStop(0.26, '#14304a');
      bg.addColorStop(0.60, 'rgba(75, 232, 184, 0.34)');
      bg.addColorStop(0.84, '#213347');
      bg.addColorStop(1, '#081324');
    } else if (specialMode === 'franxx-mistilteinn') {
      bg.addColorStop(0, '#0d0308');
      bg.addColorStop(0.24, '#360b20');
      bg.addColorStop(0.58, 'rgba(255, 43, 94, 0.42)');
      bg.addColorStop(0.84, '#241430');
      bg.addColorStop(1, '#0d0308');
    } else if (specialMode === 'slayer-wisteria') {
      bg.addColorStop(0, '#080414');
      bg.addColorStop(0.24, '#24144a');
      bg.addColorStop(0.58, 'rgba(192, 132, 252, 0.40)');
      bg.addColorStop(0.84, '#1b2b44');
      bg.addColorStop(1, '#080414');
    } else if (specialMode === 'gundam-mars') {
      bg.addColorStop(0, '#090304');
      bg.addColorStop(0.24, '#300c0d');
      bg.addColorStop(0.58, 'rgba(255, 36, 50, 0.42)');
      bg.addColorStop(0.84, '#2e160c');
      bg.addColorStop(1, '#090304');
    } else {
      bg.addColorStop(0, '#07040e');
      bg.addColorStop(0.24, payload.deepHex);
      bg.addColorStop(0.62, `rgba(${payload.rgb}, 0.42)`);
      bg.addColorStop(0.86, payload.deepHex);
      bg.addColorStop(1, '#07040e');
    }
    fctx.fillStyle = bg;
    fctx.fillRect(0, 5, W, H - 10);

    // Subtle slanted anime manga speed-band stripes or Special Mode animated textures!
    fctx.save();
    fctx.beginPath();
    fctx.rect(0, 12, W, H - 24);
    fctx.clip();

    if (specialMode === 'eva-nerv') {
      const hr = 18;
      const hxStep = hr * 1.5;
      const hyStep = hr * 1.732;
      const drift = (sec * 95) % (hxStep * 2);
      fctx.strokeStyle = 'rgba(255, 36, 56, 0.28)';
      fctx.lineWidth = 1.2;
      for (let c = -1; c < W / hxStep + 2; c++) {
        for (let r = 0; r < H / hyStep + 2; r++) {
          const cx = c * hxStep - drift;
          const cy = r * hyStep + (c % 2 === 0 ? 0 : hyStep / 2);
          drawHexPolygon(fctx, cx, cy, hr - 1.5, 0);
          fctx.stroke();
        }
      }
    } else if (specialMode === 'csm-makima') {
      // Expanding hypnotic concentric golden Makima eye rings across the ribbon!
      for (const [rx, ry, off] of [[240, H / 2, 0], [640, H / 2, 0.4], [840, H / 2, 0.75]]) {
        for (let k = 0; k < 4; k++) {
          const rad = 16 + ((sec * 52 + off * 90 + k * 28) % 120);
          const a = Math.max(0, 1 - rad / 120) * 0.45;
          fctx.strokeStyle = k % 2 === 0 ? `rgba(245, 184, 46, ${a.toFixed(2)})` : `rgba(230, 20, 48, ${a.toFixed(2)})`;
          fctx.lineWidth = k % 2 === 0 ? 2 : 1.4;
          fctx.beginPath();
          fctx.arc(rx, ry, rad, 0, Math.PI * 2);
          fctx.stroke();
        }
      }
    } else if (specialMode === 'csm-reze') {
      // Animated mini neon fireworks bursting inside the ribbon!
      const fws = [[320, 42, '#ff3d8a', 0], [560, 88, '#4de8ff', 0.35], [760, 52, '#ffaa2b', 0.7]];
      for (const [fx, fy, col, off] of fws) {
        const fp = (sec * 1.1 + off) % 1;
        const fr = 6 + fp * 54;
        const fa = Math.max(0, 1 - fp);
        fctx.fillStyle = col;
        fctx.globalAlpha = fa * 0.85;
        for (let j = 0; j < 12; j++) {
          const a = (j / 12) * Math.PI * 2 + fp;
          fctx.fillRect(fx + Math.cos(a) * fr - 2, fy + Math.sin(a) * fr - 2, 4, 4);
        }
      }
      fctx.globalAlpha = 1;
    } else if (specialMode === 'violet-leiden') {
      // Drifting Auto Memories Doll letters with crimson/emerald wax seals gliding inside the ribbon!
      for (let i = 0; i < 14; i++) {
        const lx = ((i * 86 + sec * (90 + (i % 4) * 28)) % (W + 40)) - 20;
        const ly = 22 + ((i * 29) % (H - 44)) + Math.sin(sec * 3 + i) * 6;
        fctx.save();
        fctx.translate(lx, ly);
        fctx.rotate(Math.sin(sec * 2.5 + i) * 0.25);
        fctx.fillStyle = '#fffaf0';
        fctx.fillRect(-9, -6, 18, 12);
        fctx.strokeStyle = '#d4b886';
        fctx.lineWidth = 1;
        fctx.strokeRect(-9, -6, 18, 12);
        fctx.fillStyle = i % 2 === 0 ? '#e0485e' : '#4be8b8';
        fctx.beginPath();
        fctx.arc(0, 0, 2.6, 0, Math.PI * 2);
        fctx.fill();
        fctx.restore();
      }
    } else if (specialMode === 'franxx-mistilteinn') {
      // Swirling Sakura Petals + Intertwined Crimson-Pink & Partner-Azure Sync Wave inside ribbon!
      for (const [col, phase] of [['rgba(255, 71, 126, 0.55)', 0], ['rgba(92, 238, 255, 0.50)', Math.PI]]) {
        fctx.strokeStyle = col;
        fctx.lineWidth = 2.5;
        fctx.beginPath();
        for (let x = 0; x <= W; x += 14) {
          const y = H / 2 + Math.sin(x * 0.02 + sec * 7 + phase) * 24;
          if (x === 0) fctx.moveTo(x, y); else fctx.lineTo(x, y);
        }
        fctx.stroke();
      }
      for (let i = 0; i < 20; i++) {
        const px = ((i * 64 + sec * (120 + (i % 4) * 35)) % (W + 30)) - 15;
        const py = 20 + ((i * 27) % (H - 40)) + Math.sin(sec * 4 + i) * 6;
        fctx.save();
        fctx.translate(px, py);
        fctx.rotate(sec * 2 + i);
        fctx.fillStyle = i % 3 === 0 ? '#fff0f6' : '#ff85b3';
        fctx.beginPath();
        fctx.ellipse(0, 0, 6, 3, 0, 0, Math.PI * 2);
        fctx.fill();
        fctx.restore();
      }
    } else if (specialMode === 'slayer-wisteria') {
      // Fluttering Moonlit Butterflies & Hanging Wisteria Petals gliding across ribbon!
      for (let i = 0; i < 16; i++) {
        const bx = ((i * 74 + sec * (105 + (i % 4) * 32)) % (W + 40)) - 20;
        const by = 24 + ((i * 29) % (H - 48)) + Math.sin(sec * 5.5 + i) * 7;
        const flap = 0.45 + 0.55 * Math.abs(Math.sin(sec * 12 + i));
        const col = i % 3 === 0 ? '#5eead4' : (i % 3 === 1 ? '#d8a6ff' : '#ff99cc');
        fctx.save();
        fctx.translate(bx, by);
        fctx.fillStyle = col;
        fctx.beginPath();
        fctx.ellipse(-5, -2, 6 * flap, 4, -0.35, 0, Math.PI * 2);
        fctx.ellipse(5, -2, 6 * flap, 4, 0.35, 0, Math.PI * 2);
        fctx.fill();
        fctx.fillStyle = '#ffffff';
        fctx.fillRect(-1, -4, 2, 8);
        fctx.restore();
      }
    } else if (specialMode === 'gundam-mars') {
      // Twin Ahab Reactor Oscilloscope Waves + Blazing Barbatos Crimson Optical Lightning!
      for (const [col, phase] of [['rgba(56, 242, 184, 0.52)', 0], ['rgba(255, 184, 28, 0.56)', Math.PI]]) {
        fctx.strokeStyle = col;
        fctx.lineWidth = 2.4;
        fctx.beginPath();
        for (let x = 0; x <= W; x += 14) {
          const y = H / 2 + Math.sin(x * 0.024 + sec * 8 + phase) * 26;
          if (x === 0) fctx.moveTo(x, y); else fctx.lineTo(x, y);
        }
        fctx.stroke();
      }
      // Blazing crimson Barbatos optical eye-trail streaks
      for (let i = 0; i < 5; i++) {
        const sy = 22 + i * 24;
        const sx = ((i * 210 + sec * 520) % (W + 260)) - 130;
        fctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 36, 50, 0.85)' : 'rgba(255, 184, 28, 0.72)';
        fctx.lineWidth = i % 2 === 0 ? 3 : 2;
        fctx.beginPath();
        fctx.moveTo(sx, sy);
        fctx.lineTo(sx + 95, sy - 6);
        fctx.lineTo(sx + 165, sy + 2);
        fctx.stroke();
      }
    } else {
      fctx.fillStyle = `rgba(${payload.rgb}, 0.09)`;
      const bandShift = (sec * 180) % 72;
      for (let x = -120 + bandShift; x < W + 120; x += 72) {
        fctx.beginPath();
        fctx.moveTo(x, 6);
        fctx.lineTo(x + 24, 6);
        fctx.lineTo(x - 18, H - 6);
        fctx.lineTo(x - 42, H - 6);
        fctx.closePath();
        fctx.fill();
      }
    }

    // 2. High-speed layered anime horizontal kinetic lines
    for (const ln of lines) {
      const lx = ((ln.x + sec * ln.speed) % (W + ln.len + 120)) - ln.len - 60;
      const grad = fctx.createLinearGradient(lx, 0, lx + ln.len, 0);
      const col = ln.bright ? '255, 255, 255' : (ln.alt ? secondaryRgb : payload.rgb);
      grad.addColorStop(0, `rgba(${col}, 0)`);
      grad.addColorStop(0.35, `rgba(${col}, ${ln.alpha})`);
      grad.addColorStop(0.75, `rgba(${col}, ${ln.alpha})`);
      grad.addColorStop(1, `rgba(${col}, 0)`);
      fctx.fillStyle = grad;
      fctx.fillRect(lx, ln.y, ln.len, ln.h);
    }

    // 3. Pulsing geometric anime chevrons (>>>) on far right flank
    for (let i = 0; i < 4; i++) {
      const cx = W - 130 + i * 28 + ((sec * 95) % 28);
      const ca = Math.max(0.08, 0.32 - i * 0.06);
      fctx.strokeStyle = `rgba(${payload.rgb}, ${ca.toFixed(2)})`;
      fctx.lineWidth = 4;
      fctx.beginPath();
      fctx.moveTo(cx - 12, 24);
      fctx.lineTo(cx + 12, H / 2);
      fctx.lineTo(cx - 12, H - 24);
      fctx.stroke();
    }

    // 4. Sweeping katana specular light beam across banner on entrance
    if (sec < 0.45) {
      const sp = sec / 0.45;
      const sx = -180 + sp * (W + 380);
      const sg = fctx.createLinearGradient(sx - 90, 0, sx + 90, 0);
      sg.addColorStop(0, 'rgba(255, 255, 255, 0)');
      sg.addColorStop(0.45, `rgba(${payload.rgb}, ${(0.45 * (1 - sp * 0.6)).toFixed(2)})`);
      sg.addColorStop(0.52, `rgba(255, 255, 255, ${(0.88 * (1 - sp * 0.5)).toFixed(2)})`);
      sg.addColorStop(1, 'rgba(255, 255, 255, 0)');
      fctx.fillStyle = sg;
      fctx.beginPath();
      fctx.moveTo(sx - 75, 6);
      fctx.lineTo(sx + 75, 6);
      fctx.lineTo(sx + 25, H - 6);
      fctx.lineTo(sx - 125, H - 6);
      fctx.closePath();
      fctx.fill();
    }

    // 5. Floating luminous anime 4-point crystal sparkles
    for (const sp of sparks) {
      const sx = (sp.x + sec * sp.vx) % (W + 40) - 20;
      const sy = sp.y + Math.sin(sec * 5 + sp.phase) * 5;
      const tw = 0.45 + 0.55 * Math.sin(sec * 8 + sp.phase);
      const r = sp.r * (0.75 + 0.35 * tw);
      fctx.globalAlpha = tw * 0.92;
      drawStar(fctx, sx, sy, r, r * 0.28, sec * 1.4 + sp.phase, sp.white ? '#ffffff' : payload.brightHex, payload.accent);
    }
    fctx.globalAlpha = 1;
    fctx.restore();

    // 6. Top & bottom rails customized for each special mode (NERV Hazard / Makima Chains / Reze Fuse)
    if (specialMode === 'eva-nerv') {
      const hShift = (sec * 110) % 28;
      for (const ry of [0, H - 11]) {
        fctx.save();
        fctx.beginPath();
        fctx.rect(0, ry, W, 11);
        fctx.clip();
        fctx.fillStyle = '#080204';
        fctx.fillRect(0, ry, W, 11);
        fctx.fillStyle = '#e6192e';
        for (let x = -40 + hShift; x < W + 40; x += 28) {
          fctx.beginPath();
          fctx.moveTo(x, ry);
          fctx.lineTo(x + 14, ry);
          fctx.lineTo(x + 4, ry + 11);
          fctx.lineTo(x - 10, ry + 11);
          fctx.closePath();
          fctx.fill();
        }
        fctx.fillStyle = '#ffd1d6';
        fctx.fillRect(0, ry === 0 ? 10 : ry, W, 2);
        fctx.restore();
      }
    } else if (specialMode === 'csm-makima') {
      const cShift = (sec * 85) % 24;
      for (const ry of [0, H - 10]) {
        fctx.save();
        fctx.fillStyle = '#090204';
        fctx.fillRect(0, ry, W, 10);
        for (let x = -24 + cShift; x < W + 24; x += 24) {
          fctx.strokeStyle = '#d9142b';
          fctx.lineWidth = 2.4;
          fctx.beginPath();
          fctx.ellipse(x, ry + 5, 8, 3.2, 0, 0, Math.PI * 2);
          fctx.stroke();
          fctx.fillStyle = '#ffcf40';
          fctx.fillRect(x + 10, ry + 3.5, 4, 3);
        }
        fctx.fillStyle = '#f5b82e';
        fctx.fillRect(0, ry === 0 ? 9 : ry, W, 1.5);
        fctx.restore();
      }
    } else if (specialMode === 'csm-reze') {
      const fShift = (sec * 150) % 64;
      for (const ry of [0, H - 10]) {
        fctx.save();
        fctx.fillStyle = '#0a061a';
        fctx.fillRect(0, ry, W, 10);
        for (let x = -64 + fShift; x < W + 64; x += 64) {
          fctx.fillStyle = '#b96bff';
          fctx.fillRect(x, ry + 2, 16, 6);
          fctx.fillStyle = '#ff3d8a';
          fctx.fillRect(x + 18, ry + 2, 16, 6);
          fctx.fillStyle = '#ffaa2b';
          fctx.fillRect(x + 36, ry + 1, 10, 8);
          fctx.fillStyle = '#4de8ff';
          fctx.fillRect(x + 48, ry + 2, 12, 6);
        }
        fctx.fillStyle = '#ffffff';
        fctx.fillRect(0, ry === 0 ? 9 : ry, W, 1.5);
        fctx.restore();
      }
    } else if (specialMode === 'violet-leiden') {
      // Refined Antique Brass-Gold & Emerald Brooch Filigree Rails
      const vShift = (sec * 75) % 48;
      for (const ry of [0, H - 10]) {
        fctx.save();
        fctx.fillStyle = '#0c1b30';
        fctx.fillRect(0, ry, W, 10);
        fctx.fillStyle = '#f0c96e';
        fctx.fillRect(0, ry + 1, W, 2);
        fctx.fillRect(0, ry + 7, W, 2);
        for (let x = -48 + vShift; x < W + 48; x += 48) {
          fctx.fillStyle = '#4be8b8';
          fctx.beginPath();
          fctx.moveTo(x, ry + 1);
          fctx.lineTo(x + 7, ry + 5);
          fctx.lineTo(x, ry + 9);
          fctx.lineTo(x - 7, ry + 5);
          fctx.closePath();
          fctx.fill();
        }
        fctx.restore();
      }
    } else if (specialMode === 'franxx-mistilteinn') {
      // Flowing Zero Two Crimson × Sakura-Pink × Partner-Azure Energy Rails
      const zShift = (sec * 130) % 64;
      for (const ry of [0, H - 10]) {
        fctx.save();
        fctx.fillStyle = '#12040a';
        fctx.fillRect(0, ry, W, 10);
        for (let x = -64 + zShift; x < W + 64; x += 64) {
          fctx.fillStyle = '#ff2b5e';
          fctx.fillRect(x, ry + 2, 22, 6);
          fctx.fillStyle = '#ff9ec2';
          fctx.fillRect(x + 24, ry + 2, 16, 6);
          fctx.fillStyle = '#5ceeff';
          fctx.fillRect(x + 42, ry + 2, 16, 6);
        }
        fctx.fillStyle = '#ffe3ee';
        fctx.fillRect(0, ry === 0 ? 9 : ry, W, 1.5);
        fctx.restore();
      }
    } else if (specialMode === 'slayer-wisteria') {
      const wShift = (sec * 95) % 64;
      for (const ry of [0, H - 10]) {
        fctx.save();
        fctx.fillStyle = '#0e0821';
        fctx.fillRect(0, ry, W, 10);
        for (let x = -64 + wShift; x < W + 64; x += 64) {
          fctx.fillStyle = '#a855f7';
          fctx.fillRect(x, ry + 2, 18, 6);
          fctx.fillStyle = '#5eead4';
          fctx.fillRect(x + 20, ry + 2, 18, 6);
          fctx.fillStyle = '#ff85b3';
          fctx.fillRect(x + 40, ry + 2, 16, 6);
        }
        fctx.fillStyle = '#f5e6ff';
        fctx.fillRect(0, ry === 0 ? 9 : ry, W, 1.5);
        fctx.restore();
      }
    } else if (specialMode === 'gundam-mars') {
      const bShift = (sec * 140) % 36;
      for (const ry of [0, H - 11]) {
        fctx.save();
        fctx.beginPath();
        fctx.rect(0, ry, W, 11);
        fctx.clip();
        fctx.fillStyle = '#090304';
        fctx.fillRect(0, ry, W, 11);
        for (let x = -48 + bShift; x < W + 48; x += 36) {
          fctx.fillStyle = '#ffb81c';
          fctx.beginPath();
          fctx.moveTo(x, ry); fctx.lineTo(x + 12, ry); fctx.lineTo(x + 4, ry + 11); fctx.lineTo(x - 8, ry + 11);
          fctx.closePath();
          fctx.fill();
          fctx.fillStyle = '#ff2432';
          fctx.beginPath();
          fctx.moveTo(x + 18, ry); fctx.lineTo(x + 26, ry); fctx.lineTo(x + 18, ry + 11); fctx.lineTo(x + 10, ry + 11);
          fctx.closePath();
          fctx.fill();
        }
        fctx.fillStyle = '#fff0b8';
        fctx.fillRect(0, ry === 0 ? 10 : ry, W, 2);
        fctx.restore();
      }
    } else {
      for (const ry of [7, H - 7]) {
        fctx.save();
        fctx.fillStyle = '#07040e';
        fctx.fillRect(0, ry - 4, W, 8);
        fctx.shadowColor = payload.accent;
        fctx.shadowBlur = 12;
        fctx.fillStyle = payload.accent;
        fctx.fillRect(0, ry - 2.5, W, 5);
        fctx.fillStyle = '#ffffff';
        fctx.fillRect(0, ry - 1, W, 2);
        fctx.restore();
      }
    }
  }

  function drawDefaultCrest(pctx, cx, cy, size, payload) {
    const s = size / 16;
    pctx.save();
    pctx.translate(cx - size / 2, cy - size / 2);
    pctx.fillStyle = '#09060e';
    pctx.fillRect(3 * s, 4 * s, 10 * s, 9 * s);
    pctx.fillStyle = payload.accent;
    pctx.fillRect(4 * s, 5 * s, 8 * s, 7 * s);
    pctx.fillStyle = '#ffffff';
    pctx.fillRect(5 * s, 6 * s, 2 * s, 3 * s);
    pctx.fillRect(9 * s, 6 * s, 2 * s, 2 * s);
    pctx.restore();
  }

  function drawPortraitFx(pctx, S, sec, enterP, payload, opts, specialMode) {
    pctx.clearRect(0, 0, S, S);
    const cx = S / 2;
    const cy = S / 2 + 4;

    // 1. Radiant sunburst halo & concentric ring (customized for NERV / Makima / Reze!)
    pctx.save();
    pctx.translate(cx, cy);
    const haloGrad = pctx.createRadialGradient(0, 0, 12, 0, 0, S * 0.48);
    haloGrad.addColorStop(0, `rgba(255, 255, 255, 0.82)`);
    haloGrad.addColorStop(
      0.38,
      specialMode === 'eva-nerv' ? 'rgba(255, 36, 56, 0.60)' :
      specialMode === 'csm-makima' ? 'rgba(245, 184, 46, 0.58)' :
      specialMode === 'csm-reze' ? 'rgba(255, 61, 138, 0.60)' :
      specialMode === 'violet-leiden' ? 'rgba(75, 232, 184, 0.60)' :
      specialMode === 'franxx-mistilteinn' ? 'rgba(255, 71, 126, 0.62)' :
      specialMode === 'slayer-wisteria' ? 'rgba(192, 132, 252, 0.62)' :
      specialMode === 'gundam-mars' ? 'rgba(255, 36, 50, 0.64)' :
      `rgba(${payload.rgb}, 0.56)`
    );
    haloGrad.addColorStop(
      0.75,
      specialMode === 'eva-nerv' ? 'rgba(180, 12, 32, 0.22)' :
      specialMode === 'csm-makima' ? 'rgba(217, 20, 43, 0.25)' :
      specialMode === 'csm-reze' ? 'rgba(185, 107, 255, 0.24)' :
      specialMode === 'violet-leiden' ? 'rgba(240, 201, 110, 0.26)' :
      specialMode === 'franxx-mistilteinn' ? 'rgba(92, 238, 255, 0.26)' :
      specialMode === 'slayer-wisteria' ? 'rgba(94, 234, 212, 0.26)' :
      specialMode === 'gundam-mars' ? 'rgba(255, 184, 28, 0.28)' :
      `rgba(${payload.rgb}, 0.14)`
    );
    haloGrad.addColorStop(1, `rgba(${payload.rgb}, 0)`);
    pctx.fillStyle = haloGrad;
    pctx.beginPath();
    pctx.arc(0, 0, S * 0.48, 0, Math.PI * 2);
    pctx.fill();

    if (specialMode === 'eva-nerv') {
      // Multi-layer pulsing crimson NERV AT-Field hexagons behind portrait!
      for (let k = 0; k < 3; k++) {
        const rr = 46 + k * 14 + Math.sin(sec * 7 + k) * 2.5;
        pctx.save();
        pctx.rotate(sec * (k % 2 === 0 ? 0.5 : -0.4));
        drawHexPolygon(pctx, 0, 0, rr, Math.PI / 6);
        pctx.strokeStyle = k === 0 ? '#ffd1d6' : (k === 1 ? '#ff2438' : '#ff6b4a');
        pctx.lineWidth = k === 1 ? 3 : 2;
        pctx.shadowColor = '#ff2438';
        pctx.shadowBlur = 12;
        pctx.stroke();
        pctx.restore();
      }
    } else if (specialMode === 'csm-makima') {
      // Makima's iconic glowing Concentric Golden-Crimson Ringed Eye behind portrait!
      for (let k = 0; k < 4; k++) {
        const rr = 34 + k * 13 + Math.sin(sec * 5 + k) * 2;
        pctx.strokeStyle = k % 2 === 0 ? '#ffcf40' : '#e61430';
        pctx.lineWidth = k % 2 === 0 ? 2.8 : 2;
        pctx.shadowColor = k % 2 === 0 ? '#f5b82e' : '#e61430';
        pctx.shadowBlur = 10;
        pctx.beginPath();
        pctx.arc(0, 0, rr, 0, Math.PI * 2);
        pctx.stroke();
      }
    } else if (specialMode === 'csm-reze') {
      // Reze's jagged explosive multi-color Bomb-Devil starburst halo!
      pctx.save();
      pctx.rotate(sec * 0.9);
      const spikes = 16;
      pctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const a = (i / (spikes * 2)) * Math.PI * 2;
        const r = i % 2 === 0 ? (74 + Math.sin(sec * 10 + i) * 4) : 44;
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        if (i === 0) pctx.moveTo(px, py); else pctx.lineTo(px, py);
      }
      pctx.closePath();
      pctx.strokeStyle = '#ffaa2b';
      pctx.lineWidth = 3;
      pctx.shadowColor = '#ff3d8a';
      pctx.shadowBlur = 14;
      pctx.stroke();
      pctx.restore();
    } else if (specialMode === 'violet-leiden') {
      // Faceted Emerald Brooch Octagon & Antique Gold Filigree Crest behind portrait!
      pctx.save();
      pctx.shadowColor = '#4be8b8';
      pctx.shadowBlur = 14;
      for (let k = 0; k < 2; k++) {
        pctx.save();
        pctx.rotate(sec * (k === 0 ? 0.35 : -0.25));
        const r = k === 0 ? 64 : 52;
        pctx.strokeStyle = k === 0 ? '#f5d278' : '#4be8b8';
        pctx.lineWidth = k === 0 ? 3 : 2.2;
        pctx.beginPath();
        pctx.moveTo(0, -r); pctx.lineTo(r * 0.78, 0); pctx.lineTo(0, r); pctx.lineTo(-r * 0.78, 0);
        pctx.closePath();
        pctx.stroke();
        pctx.restore();
      }
      pctx.restore();
    } else if (specialMode === 'franxx-mistilteinn') {
      // Twin Jian Wing Emblem (Crimson-Pink Left × Partner-Azure Right) + Strelizia Ring!
      pctx.save();
      for (const [side, col] of [[-1, '#ff477e'], [1, '#5ceeff']]) {
        pctx.save();
        pctx.strokeStyle = col;
        pctx.shadowColor = col;
        pctx.shadowBlur = 12;
        pctx.lineWidth = 3;
        pctx.beginPath();
        pctx.moveTo(side * 16, 12);
        pctx.quadraticCurveTo(side * 66, -18 - Math.sin(sec * 6) * 5, side * 74, -46);
        pctx.quadraticCurveTo(side * 58, 18, side * 16, 26);
        pctx.stroke();
        pctx.restore();
      }
      pctx.strokeStyle = '#ffb8d4';
      pctx.lineWidth = 2;
      pctx.beginPath();
      pctx.arc(0, 0, 56, 0, Math.PI * 2);
      pctx.stroke();
      pctx.restore();
    } else if (specialMode === 'slayer-wisteria') {
      // Luminous Twin Butterfly Wings (Lavender-Violet & Mint-Teal) + Full Moon Ring behind portrait!
      pctx.save();
      const beat = Math.sin(sec * 8) * 6;
      for (const [side, col] of [[-1, '#c084fc'], [1, '#5eead4']]) {
        pctx.strokeStyle = col;
        pctx.shadowColor = col;
        pctx.shadowBlur = 12;
        pctx.lineWidth = 3;
        pctx.beginPath();
        pctx.moveTo(side * 12, 0);
        pctx.bezierCurveTo(side * 68, -54 + beat, side * 78, -4 + beat, side * 18, 12);
        pctx.bezierCurveTo(side * 66, 22 - beat, side * 52, 56 - beat, side * 12, 16);
        pctx.stroke();
      }
      pctx.strokeStyle = '#ffe899';
      pctx.lineWidth = 1.8;
      pctx.beginPath();
      pctx.arc(0, 0, 54, 0, Math.PI * 2);
      pctx.stroke();
      pctx.restore();
    } else if (specialMode === 'gundam-mars') {
      // Blazing Barbatos Crimson Eye-Trail Lightning + Golden V-Fin Tactical Octagon behind portrait!
      pctx.save();
      pctx.strokeStyle = '#ffb81c';
      pctx.shadowColor = '#ff2432';
      pctx.shadowBlur = 14;
      pctx.lineWidth = 3;
      pctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = sec * 0.4 + (i / 8) * Math.PI * 2 + Math.PI / 8;
        const px = Math.cos(a) * 62, py = Math.sin(a) * 62;
        if (i === 0) pctx.moveTo(px, py); else pctx.lineTo(px, py);
      }
      pctx.closePath();
      pctx.stroke();
      for (const side of [-1, 1]) {
        pctx.strokeStyle = '#ff2432';
        pctx.lineWidth = 3.5;
        pctx.beginPath();
        pctx.moveTo(side * 12, -10);
        pctx.quadraticCurveTo(side * 46, -24 + Math.sin(sec * 14) * 5, side * 78, -36);
        pctx.stroke();
      }
      pctx.restore();
    } else {
      // Rotating 14-ray sunburst spokes
      pctx.rotate(sec * 0.75);
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        pctx.fillStyle = i % 2 === 0 ? `rgba(255, 255, 255, 0.24)` : `rgba(${payload.rgb}, 0.28)`;
        pctx.beginPath();
        pctx.moveTo(0, 0);
        pctx.lineTo(Math.cos(a - 0.08) * S * 0.47, Math.sin(a - 0.08) * S * 0.47);
        pctx.lineTo(Math.cos(a + 0.08) * S * 0.47, Math.sin(a + 0.08) * S * 0.47);
        pctx.closePath();
        pctx.fill();
      }

      // Slanted diamond emblem frame behind portrait
      pctx.rotate(-sec * 0.75);
      const dR = 64 + Math.sin(sec * 6) * 2;
      pctx.strokeStyle = '#09060e';
      pctx.lineWidth = 6;
      pctx.beginPath();
      pctx.moveTo(0, -dR);
      pctx.lineTo(dR * 0.92, 0);
      pctx.lineTo(0, dR);
      pctx.lineTo(-dR * 0.92, 0);
      pctx.closePath();
      pctx.stroke();

      pctx.shadowColor = payload.accent;
      pctx.shadowBlur = 12;
      pctx.strokeStyle = payload.brightHex;
      pctx.lineWidth = 2.5;
      pctx.stroke();
    }
    pctx.restore();

    // 2. Heroic enlarged pixel-art character sprite with entrance afterimage ghosts + neon rim glow
    const skin = payload.skin;
    const img = resolveSpriteImage(skin, opts.spriteImg);
    const skinsApi = resolveSkinsApi();
    const bob = Math.sin(sec * 5.2) * 3.5;
    const charSize = Math.round(S * 0.76);
    const drawX = Math.round((S - charSize) / 2);
    const drawY = Math.round((S - charSize) / 2 - 4 - bob);

    pctx.imageSmoothingEnabled = false;

    if (img && skin && skinsApi) {
      const cs = skin.cellSize || 32;
      const animState = sec < 0.28 ? 'stomp' : 'ready';
      const animProg = Math.min(0.99, sec / 0.28);
      const [fr, fc] = skinsApi.getAnimFrame(skin, opts.pieceType || 'q', animState, animProg, 'right');

      // Entrance velocity afterimage ghost silhouettes
      if (enterP < 1) {
        const lagOffset = (1 - enterP) * 28;
        for (const [k, alpha] of [[1.4, 0.24], [0.7, 0.42]]) {
          pctx.save();
          pctx.globalAlpha = alpha * (1 - enterP * 0.5);
          pctx.shadowColor = payload.accent;
          pctx.shadowBlur = 10;
          pctx.drawImage(img, fc * cs, fr * cs, cs, cs, drawX - lagOffset * k, drawY, charSize, charSize);
          pctx.restore();
        }
      }

      // Main crisp hero sprite with glowing anime silhouette rim
      pctx.save();
      pctx.shadowColor = payload.accent;
      pctx.shadowBlur = 16;
      pctx.drawImage(img, fc * cs, fr * cs, cs, cs, drawX, drawY, charSize, charSize);
      pctx.shadowColor = '#ffffff';
      pctx.shadowBlur = 4;
      pctx.drawImage(img, fc * cs, fr * cs, cs, cs, drawX, drawY, charSize, charSize);
      pctx.restore();
    } else if (typeof opts.drawFallback === 'function') {
      pctx.save();
      pctx.shadowColor = payload.accent;
      pctx.shadowBlur = 14;
      opts.drawFallback(pctx, drawX, drawY, charSize);
      pctx.restore();
    } else {
      drawDefaultCrest(pctx, cx, cy - bob, charSize * 0.7, payload);
    }

    // 3. Foreground lens glints orbiting portrait corners
    drawStar(pctx, cx + 52, cy - 52, 10 + Math.sin(sec * 9) * 2.5, 2.5, sec * 1.8, '#ffffff', payload.accent);
    drawStar(pctx, cx - 56, cy + 44, 7 + Math.cos(sec * 7) * 2, 2, -sec * 1.4, payload.brightHex, payload.accent);
  }

  function clear() {
    if (activeState && activeState.rafId) {
      cancelAnimationFrame(activeState.rafId);
    }
    activeState = null;
    if (rootEl) {
      rootEl.classList.remove('open');
    }
  }

  function show(opts) {
    if (typeof document === 'undefined' || typeof requestAnimationFrame === 'undefined') return null;
    clear();

    const o = opts || {};
    const payload = buildCutInPayload(o);
    const el = ensureStylesAndDom();
    if (!el) return null;

    el.style.setProperty('--ci-accent', payload.accent);
    el.style.setProperty('--ci-bright', payload.brightHex);
    el.style.setProperty('--ci-deep', payload.deepHex);
    el.style.setProperty('--ci-rgb', payload.rgb);

    const scrimEl = el.querySelector('.cutin-scrim');
    const flashEl = el.querySelector('.cutin-flash');
    const ribbonEl = el.querySelector('.cutin-ribbon');
    const portraitEl = el.querySelector('.cutin-portrait-wrap');
    const copyEl = el.querySelector('.cutin-copy');
    const fxCanvas = el.querySelector('.cutin-fx-canvas');
    const pCanvas = el.querySelector('.cutin-portrait-canvas');

    const specialMode = (document.documentElement && document.documentElement.dataset.specialTheme) || '';
    el.querySelector('.cutin-badge span').textContent =
      specialMode === 'eva-nerv' ? `⚠ ${payload.badge}` :
      specialMode === 'csm-makima' ? `◉ ${payload.badge}` :
      specialMode === 'csm-reze' ? `💥 ${payload.badge}` :
      specialMode === 'violet-leiden' ? `✉ ${payload.badge}` :
      specialMode === 'franxx-mistilteinn' ? `♦ ${payload.badge}` :
      specialMode === 'slayer-wisteria' ? `❀ ${payload.badge}` :
      specialMode === 'gundam-mars' ? `⬡ ${payload.badge}` :
      payload.badge;
    el.querySelector('.cutin-series').textContent =
      specialMode === 'eva-nerv' ? `NERV MAGI // ${payload.series || 'CENTRAL DOGMA'}` :
      specialMode === 'csm-makima' ? `PUBLIC SAFETY DIV. 4 // ${payload.series || 'CONTROL DEVIL'}` :
      specialMode === 'csm-reze' ? `BOMB DEVIL // ${payload.series || 'MIDNIGHT FIREWORKS'}` :
      specialMode === 'violet-leiden' ? `CH POSTAL // AUTO MEMORIES DOLL` :
      specialMode === 'franxx-mistilteinn' ? `STRELIZIA // CODE: 002 × 016 — DARLING!` :
      specialMode === 'slayer-wisteria' ? `DEMON SLAYER CORPS // BUTTERFLY MANSION` :
      specialMode === 'gundam-mars' ? `ALAYA-VIJNANA // ASW-G-08 BARBATOS` :
      (payload.series || '');
    el.querySelector('.cutin-name').textContent = payload.name;

    const subEl = el.querySelector('.cutin-subtag');
    if (payload.subTag) {
      subEl.textContent = payload.subTag;
      subEl.style.display = 'inline-block';
    } else {
      subEl.style.display = 'none';
    }
    el.querySelector('.cutin-quote').textContent = `「${payload.quote}」`;

    // Deterministic-feel varied kinetic speed-lines & sparkles
    const lines = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 97) % 1060),
      y: 12 + ((i * 37) % 114),
      len: 70 + ((i * 53) % 190),
      h: i % 5 === 0 ? 3 : (i % 2 === 0 ? 2 : 1),
      speed: 620 + ((i * 113) % 680),
      alpha: (0.22 + ((i * 19) % 55) / 100).toFixed(2),
      bright: i % 6 === 0,
      alt: i % 4 === 1
    }));
    const sparks = Array.from({ length: 18 }, (_, i) => ({
      x: (i * 61) % 980,
      y: 16 + ((i * 29) % 108),
      vx: 75 + (i % 5) * 32,
      r: 4 + (i % 4) * 2.2,
      phase: i * 1.1,
      white: i % 3 === 0
    }));

    const secondaryRgb = (o.themeAura && o.themeAura.selectRgb) || payload.rgb;
    const fctx = fxCanvas.getContext('2d');
    const pctx = pCanvas.getContext('2d');

    if (o.sfxEnabled !== false) playCutInChime();

    el.classList.add('open');
    let start = null;
    const enterMs = 190;
    const exitMs = 250;
    const dur = payload.duration;

    activeState = { rafId: null };

    const tick = (now) => {
      if (!activeState) return;
      if (start === null) start = now;
      const elapsed = Math.max(0, now - start);
      if (elapsed >= dur) {
        clear();
        return;
      }

      const sec = elapsed / 1000;
      const enterP = Math.min(1, elapsed / enterMs);
      const exitStart = dur - exitMs;
      const exitP = elapsed > exitStart ? Math.min(1, (elapsed - exitStart) / exitMs) : 0;

      // Ease curves
      const enterEase = 1 - Math.pow(1 - enterP, 3);
      const exitEase = exitP * exitP * exitP;
      const holdFrac = Math.max(0, Math.min(1, (elapsed - enterMs) / Math.max(1, exitStart - enterMs)));

      // Scrim & brief katana entrance flash
      scrimEl.style.opacity = String((enterEase * (1 - exitEase)).toFixed(3));
      const flashAlpha = elapsed < 220 ? Math.sin((elapsed / 220) * Math.PI) * 0.42 : 0;
      flashEl.style.opacity = String(flashAlpha.toFixed(3));
      flashEl.style.transform = `translateX(${(-35 + (elapsed / 220) * 70).toFixed(1)}%)`;

      // Ribbon razor snap-open / slice-shut
      const scaleY = exitP > 0 ? Math.max(0.04, 1 - exitEase * 0.96) : (0.08 + enterEase * 0.92);
      const ribAlpha = exitP > 0 ? Math.max(0, 1 - exitEase) : Math.min(1, enterP * 1.4);
      ribbonEl.style.transform = `scaleY(${scaleY.toFixed(3)})`;
      ribbonEl.style.opacity = String(ribAlpha.toFixed(3));

      // Parallax choreography: portrait & text glide subtly opposite directions during hold
      const pX = exitP > 0
        ? 10 + exitEase * 120
        : -115 * (1 - enterEase) + holdFrac * 10;
      const pScale = exitP > 0 ? 1 + exitEase * 0.08 : 0.82 + enterEase * 0.18;
      portraitEl.style.transform = `translateX(${pX.toFixed(1)}px) scale(${pScale.toFixed(3)})`;
      portraitEl.style.opacity = String((Math.min(1, enterP * 1.5) * (1 - exitEase)).toFixed(3));

      const copyDelayP = Math.max(0, Math.min(1, (elapsed - 55) / (enterMs - 20)));
      const copyEase = 1 - Math.pow(1 - copyDelayP, 3);
      const cX = exitP > 0
        ? -8 - exitEase * 90
        : 78 * (1 - copyEase) - holdFrac * 8;
      copyEl.style.transform = `rotate(1.1deg) translateX(${cX.toFixed(1)}px)`;
      copyEl.style.opacity = String((copyEase * (1 - exitEase)).toFixed(3));

      drawRibbonFx(fctx, fxCanvas.width, fxCanvas.height, sec, enterP, payload, lines, sparks, secondaryRgb, specialMode);
      drawPortraitFx(pctx, pCanvas.width, sec, enterP, payload, o, specialMode);

      activeState.rafId = requestAnimationFrame(tick);
    };

    activeState.rafId = requestAnimationFrame(tick);
    return payload;
  }

  const api = {
    DEFAULT_DURATION,
    buildCutInPayload,
    show,
    clear
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.AnimeCutIn = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
