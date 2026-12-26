(function (root) {
  'use strict';

  const STORAGE_KEY = 'chess16_skins_v1';
  const PIECE_TYPES = ['k', 'q', 'r', 'b', 'n', 'p'];
  const COLORS = ['w', 'b'];

  const PIECE_LABELS = {
    k: 'King (คิง)',
    q: 'Queen (ควีน)',
    r: 'Rook (เรือ)',
    b: 'Bishop (บิชอป)',
    n: 'Knight (ม้า)',
    p: 'Pawn (เบี้ย)'
  };

  // Shared 5x4 animation layout (Row 0 = down/front, Row 1 = walk, Row 2 = run, Row 3 = jump/ready, Row 4 = up/back)
  const STANDARD_SHEET_SPEC = {
    type: 'sheet',
    cellSize: 32,
    frames: {
      k: [0, 2],
      q: [0, 0],
      r: [0, 1],
      b: [1, 0],
      n: [3, 0],
      p: [0, 3]
    },
    anims: {
      ready: [3, 3],
      walk: [[1, 0], [1, 1], [1, 2], [1, 3]],
      jump: [[3, 3], [3, 1], [3, 2], [3, 0]],
      stomp: [[3, 3], [3, 1], [3, 2], [3, 3]]
    },
    dirAnims: {
      down: {
        idle: [0, 0],
        ready: [0, 1],
        walk: [[0, 0], [0, 1], [0, 3], [0, 2]],
        jump: [[0, 1], [0, 2], [0, 2], [0, 0]],
        stomp: [[0, 1], [0, 2], [0, 2], [0, 1]]
      },
      up: {
        idle: [4, 0],
        ready: [4, 1],
        walk: [[4, 0], [4, 1], [4, 3], [4, 2]],
        jump: [[4, 1], [4, 2], [4, 2], [4, 0]],
        stomp: [[4, 1], [4, 2], [4, 2], [4, 1]]
      },
      side: {
        idle: [1, 0],
        ready: [3, 3],
        walk: [[1, 0], [1, 1], [1, 2], [1, 3]],
        jump: [[3, 3], [3, 1], [3, 2], [3, 0]],
        stomp: [[3, 3], [3, 1], [3, 2], [3, 3]]
      }
    }
  };

  // Skin registry: add new skins here by ID.
  // Naming/grouping rule:
  // - series: anime/game title (skins sharing a series auto-group under that category)
  // - character: character name
  // - variant: distinctive feature (shown automatically when character name repeats)
  const SKINS = {
    classic: {
      id: 'classic',
      name: 'Classic 16-Bit',
      series: null,
      character: 'Classic 16-Bit',
      variant: null,
      accent: '#f2c14e',
      quote: 'หมากตานี้... ข้าขอปิดเกมให้ดูเอง!',
      type: 'classic'
    },
    'zero-two': Object.assign({
      id: 'zero-two',
      name: 'Zero Two (ชุดแดง)',
      series: 'Darling in the FranXX',
      character: 'Zero Two',
      variant: 'ชุดแดง',
      accent: '#ff3868',
      quote: 'ดาร์ลิ่ง~ มาสนุกกับฉันให้สุดเหวี่ยงไปเลย!',
      src: 'skins/zero-two.png'
    }, STANDARD_SHEET_SPEC),
    'zero-two-true-apus': {
      id: 'zero-two-true-apus',
      name: 'Zero Two (ชุดขาวเขายาว)',
      series: 'Darling in the FranXX',
      character: 'Zero Two',
      variant: 'ชุดขาวเขายาว',
      accent: '#ff7eb6',
      quote: 'ด้วยปีกสีขาวนี้... ไม่มีใครหยุดเราได้หรอก!',
      type: 'sheet',
      src: 'skins/zero-two-true-apus.png',
      cellSize: 32,
      frames: {
        k: [0, 2],
        q: [0, 0],
        r: [0, 1],
        b: [1, 0],
        n: [3, 2],
        p: [0, 3]
      },
      anims: {
        ready: [3, 1],
        walk: [[1, 0], [1, 1], [1, 2], [1, 3]],
        jump: [[3, 0], [2, 1], [2, 2], [2, 3]],
        stomp: [[3, 0], [2, 1], [2, 2], [3, 2]]
      },
      dirAnims: {
        down: {
          idle: [0, 0],
          ready: [0, 2],
          walk: [[0, 0], [0, 1], [0, 3], [0, 2]],
          jump: [[0, 1], [0, 2], [0, 2], [0, 0]],
          stomp: [[0, 1], [0, 2], [0, 2], [0, 1]]
        },
        up: {
          idle: [4, 0],
          ready: [4, 2],
          walk: [[4, 0], [4, 1], [4, 3], [4, 2]],
          jump: [[4, 1], [4, 2], [4, 2], [4, 0]],
          stomp: [[4, 1], [4, 2], [4, 2], [4, 1]]
        },
        side: {
          idle: [1, 0],
          ready: [3, 1],
          walk: [[1, 0], [1, 1], [1, 2], [1, 3]],
          jump: [[3, 0], [2, 1], [2, 2], [2, 3]],
          stomp: [[3, 0], [2, 1], [2, 2], [3, 2]]
        }
      }
    },
    'violet-evergarden': Object.assign({
      id: 'violet-evergarden',
      name: 'Violet Evergarden',
      series: 'Violet Evergarden',
      character: 'Violet Evergarden',
      variant: 'ชุดโบว์แดง',
      accent: '#3ad1b8',
      quote: 'คำสั่งที่ได้รับมอบหมาย... จะทำให้สำเร็จอย่างงดงามค่ะ',
      src: 'skins/violet-evergarden.png'
    }, STANDARD_SHEET_SPEC),
    reze: Object.assign({
      id: 'reze',
      name: 'Reze',
      series: 'Chainsaw Man',
      character: 'Reze',
      variant: 'เสื้อขาวแขนกุด',
      accent: '#a876ff',
      quote: 'บูม! เตรียมรับเซอร์ไพรส์สุดระเบิดได้เลยนะ~',
      src: 'skins/reze.png'
    }, STANDARD_SHEET_SPEC),
    makima: Object.assign({
      id: 'makima',
      name: 'Makima',
      series: 'Chainsaw Man',
      character: 'Makima',
      variant: 'โค้ทสีเบจ',
      accent: '#ff4252',
      quote: 'จงเชื่อฟังซะ... ทุกอย่างอยู่ในการควบคุมของฉันแล้ว',
      src: 'skins/makima.png'
    }, STANDARD_SHEET_SPEC),
    barbatos: Object.assign({
      id: 'barbatos',
      name: 'Gundam Barbatos (ถือกระบอง)',
      series: 'Mobile Suit Gundam: Iron-Blooded Orphans',
      character: 'Gundam Barbatos',
      variant: 'ถือกระบอง',
      accent: '#f5b82e',
      quote: 'ไม่ว่าจะขวางหน้ากี่คน... ฉันจะทุบให้แหลกให้หมด!',
      src: 'skins/barbatos.png'
    }, STANDARD_SHEET_SPEC),
    'barbatos-lupus-rex': Object.assign({
      id: 'barbatos-lupus-rex',
      name: 'Gundam Barbatos (Lupus Rex กรงเล็บทอง)',
      series: 'Mobile Suit Gundam: Iron-Blooded Orphans',
      character: 'Gundam Barbatos',
      variant: 'Lupus Rex กรงเล็บทอง',
      accent: '#ff9e1b',
      quote: 'ปลดล็อกขีดจำกัด! จงคำรามออกมา... บาร์บาทอส!',
      src: 'skins/barbatos-lupus-rex.png'
    }, STANDARD_SHEET_SPEC),
    'crimson-wing': Object.assign({
      id: 'crimson-wing',
      name: 'Crimson Wing',
      series: null,
      character: 'Crimson Wing',
      variant: 'เกราะดำปีกแดง',
      accent: '#ff2e4c',
      quote: 'ปีกสีชาดจุดระเบิดเต็มกำลัง — พุ่งทะยานสู่ชัยชนะ!',
      src: 'skins/crimson-wing.png'
    }, STANDARD_SHEET_SPEC),
    'eva-01': Object.assign({
      id: 'eva-01',
      name: 'EVA-01',
      series: 'Neon Genesis Evangelion',
      character: 'EVA-01',
      variant: 'เกราะม่วงเขียว',
      accent: '#74ff47',
      quote: 'ซิงโครไนซ์ 400%! เข้าสู่โหมดคลั่งไร้ขีดจำกัด!',
      src: 'skins/eva-01.png'
    }, STANDARD_SHEET_SPEC),
    shinobu: Object.assign({
      id: 'shinobu',
      name: 'Shinobu Kocho',
      series: 'Demon Slayer',
      character: 'Shinobu Kocho',
      variant: 'ฮาโอริปีกผีเสื้อ',
      accent: '#c084fc',
      quote: 'ปราณแมลง~ อะระ อะระ... จบเกมตรงนี้นะคะ',
      src: 'skins/shinobu.png'
    }, STANDARD_SHEET_SPEC),
    kanao: Object.assign({
      id: 'kanao',
      name: 'Kanao Tsuyuri',
      series: 'Demon Slayer',
      character: 'Kanao Tsuyuri',
      variant: 'ผ้าคลุมขาวหางม้าข้าง',
      accent: '#f472b6',
      quote: 'เหรียญแห่งโชคชะตาตัดสินแล้ว... ถึงตาฉันลงมือ!',
      src: 'skins/kanao.png'
    }, STANDARD_SHEET_SPEC),
    kanae: Object.assign({
      id: 'kanae',
      name: 'Kanae Kocho',
      series: 'Demon Slayer',
      character: 'Kanae Kocho',
      variant: 'ผมยาวติดกิ๊บผีเสื้อคู่',
      accent: '#ff8da8',
      quote: 'ด้วยรอยยิ้มและปราณบุปผา... ขอรับชัยชนะนี้ไปนะคะ',
      src: 'skins/kanae.png'
    }, STANDARD_SHEET_SPEC)
  };

  function createDefaultSelection() {
    const sel = { w: {}, b: {} };
    for (const c of COLORS) {
      for (const t of PIECE_TYPES) sel[c][t] = 'classic';
    }
    return sel;
  }

  function isValidSkin(skinId) {
    return typeof skinId === 'string' && Object.prototype.hasOwnProperty.call(SKINS, skinId);
  }

  function normalizeSelection(raw) {
    const sel = createDefaultSelection();
    if (!raw || typeof raw !== 'object') return sel;
    for (const c of COLORS) {
      if (!raw[c] || typeof raw[c] !== 'object') continue;
      for (const t of PIECE_TYPES) {
        if (isValidSkin(raw[c][t])) sel[c][t] = raw[c][t];
      }
    }
    return sel;
  }

  function setPieceSkin(selection, color, type, skinId) {
    const next = normalizeSelection(selection);
    if (COLORS.includes(color) && PIECE_TYPES.includes(type) && isValidSkin(skinId)) {
      next[color][type] = skinId;
    }
    return next;
  }

  function setSideSkin(selection, color, skinId) {
    const next = normalizeSelection(selection);
    if (COLORS.includes(color) && isValidSkin(skinId)) {
      for (const t of PIECE_TYPES) next[color][t] = skinId;
    }
    return next;
  }

  function getSkinFor(selection, color, type) {
    const id = selection && selection[color] && selection[color][type];
    return isValidSkin(id) ? SKINS[id] : SKINS.classic;
  }

  function getSkinDisplayName(skinId, registry) {
    const reg = registry || SKINS;
    const skin = reg[skinId];
    if (!skin) return '';
    const charName = skin.character || skin.name || skin.id;
    let sameCharCount = 0;
    for (const s of Object.values(reg)) {
      if ((s.series || '') === (skin.series || '') && (s.character || s.name) === charName) {
        sameCharCount++;
      }
    }
    if (sameCharCount >= 2 && skin.variant) {
      return `${charName} (${skin.variant})`;
    }
    return charName;
  }

  function getSkinGroups(registry) {
    const reg = registry || SKINS;
    const list = Object.values(reg);
    const seriesCount = {};
    for (const s of list) {
      if (s.series) seriesCount[s.series] = (seriesCount[s.series] || 0) + 1;
    }

    const ungrouped = [];
    const groupedMap = new Map();
    for (const s of list) {
      const item = { id: s.id, label: getSkinDisplayName(s.id, reg) };
      if (s.series && seriesCount[s.series] >= 2) {
        if (!groupedMap.has(s.series)) groupedMap.set(s.series, []);
        groupedMap.get(s.series).push(item);
      } else {
        ungrouped.push(item);
      }
    }

    const groups = [];
    if (ungrouped.length > 0) groups.push({ label: null, items: ungrouped });
    for (const [label, items] of groupedMap.entries()) {
      groups.push({ label, items });
    }
    return groups;
  }

  function getSkinCutInData(skinId, registry) {
    const reg = registry || SKINS;
    const skin = (typeof skinId === 'string' && reg[skinId]) || reg.classic || SKINS.classic;
    return {
      id: skin.id,
      name: getSkinDisplayName(skin.id, reg),
      series: skin.series || '16-Bit Anime Arena',
      quote: skin.quote || SKINS.classic.quote,
      accent: skin.accent || '#f2c14e',
      skin
    };
  }

  function classifyMoveAnim(move, movingPiece) {
    if (move && move.capture) return 'stomp';
    if (movingPiece && movingPiece.type === 'n') return 'jump';
    return 'walk';
  }

  function resolveMoveDirection(dvc, dvr) {
    if (dvc > 0) return 'right';
    if (dvc < 0) return 'left';
    if (dvr > 0) return 'down';
    if (dvr < 0) return 'up';
    return null;
  }

  function buildFacingMap(history) {
    const map = Array.from({ length: 8 }, () => Array(8).fill(null));
    if (!Array.isArray(history)) return map;
    for (const entry of history) {
      const m = entry && entry.move;
      if (!m) continue;
      map[m.fromR][m.fromC] = null;
      if (m.ep) map[m.fromR][m.toC] = null;
      map[m.toR][m.toC] = { dr: m.toR - m.fromR, dc: m.toC - m.fromC };
      if (m.castle === 'K') {
        map[m.fromR][7] = null;
        map[m.fromR][5] = { dr: 0, dc: -2 };
      } else if (m.castle === 'Q') {
        map[m.fromR][0] = null;
        map[m.fromR][3] = { dr: 0, dc: 3 };
      }
    }
    return map;
  }

  function getAnimFrame(skin, pieceType, animState, progress, dir) {
    const defaultIdle = (skin && skin.frames && skin.frames[pieceType]) || [0, 0];
    const dirKey = dir === 'left' || dir === 'right' ? 'side' : dir;
    const dirSet = dirKey && skin && skin.dirAnims ? skin.dirAnims[dirKey] : null;
    const anims = dirSet || (skin && skin.anims);
    const idle = (dirSet && dirSet.idle) || defaultIdle;

    if (!animState || animState === 'idle') return idle;
    if (!anims) return idle;

    if (animState === 'ready') {
      return anims.ready || idle;
    }

    const seq = anims[animState];
    if (!Array.isArray(seq) || seq.length === 0) return idle;
    const safeP = Number.isFinite(progress) ? progress : 0;
    const t = Math.max(0, Math.min(0.9999, safeP));

    if (animState === 'walk') {
      const cycles = 2;
      const idx = Math.floor(t * cycles * seq.length) % seq.length;
      return seq[idx];
    }

    // jump / stomp: crouch takeoff -> rise -> airborne apex -> land
    if (seq.length >= 4) {
      if (t < 0.14) return seq[0];
      if (t < 0.36) return seq[1];
      if (t < 0.74) return seq[2];
      return seq[3];
    }
    return seq[Math.floor(t * seq.length)];
  }

  const api = {
    STORAGE_KEY,
    PIECE_TYPES,
    PIECE_LABELS,
    SKINS,
    createDefaultSelection,
    normalizeSelection,
    setPieceSkin,
    setSideSkin,
    getSkinFor,
    getSkinDisplayName,
    getSkinGroups,
    getSkinCutInData,
    classifyMoveAnim,
    resolveMoveDirection,
    buildFacingMap,
    getAnimFrame
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.Chess16Skins = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
