(function (root) {
  'use strict';

  const BOARD_SIZE = 32;
  const SIDE_STEPS = 8; // 9x9 outer ring (8 steps per side = 32 tiles)
  const START_CASH = 12000;
  const PASS_START_BONUS = 2500;
  const BAIL_COST = 600;
  const FESTIVAL_BONUS = 1200;
  const TAX_AMOUNT = 1000;
  const MONOPOLY_SETS_TO_WIN = 3;
  const MAX_SKILLS = 5;

  const DICE_SKILLS = {
    odd:    { id: 'odd',    label: 'แต้มคี่',   short: 'คี่',    desc: 'บังคับผลรวมลูกเต๋าเป็นเลขคี่', color: '#ff6b9d' },
    even:   { id: 'even',   label: 'แต้มคู่',   short: 'คู่',    desc: 'บังคับผลรวมลูกเต๋าเป็นเลขคู่', color: '#4de8f0' },
    double: { id: 'double', label: 'ดับเบิล!', short: '×2 ทอย', desc: 'ออกหน้าเหมือนกัน ได้ทอยต่อ!',  color: '#ffe066' },
    plus1:  { id: 'plus1',  label: '+1 ช่อง',  short: '+1',     desc: 'เดินเพิ่มจากแต้มลูกเต๋า +1 ช่อง', color: '#7ef0a8' },
    minus1: { id: 'minus1', label: '-1 ช่อง',  short: '-1',     desc: 'เดินลดจากแต้มลูกเต๋า -1 ช่อง',   color: '#c56cf0' }
  };
  const DICE_SKILL_IDS = Object.keys(DICE_SKILLS);

  // 32-tile square loop (9x9 outer ring: indices 0..31 clockwise from top-left)
  const BOARD_TILES = [
    // Top edge (0..7)
    { id: 0,  type: 'start',    name: 'START',         sub: '+¥2,500',   color: '#f2c14e' },
    { id: 1,  type: 'property', name: 'Akihabara',     group: 'tokyo',   color: '#ff6b9d', price: 1200, rent: [250, 600, 1200, 2200], upgrade: 700 },
    { id: 2,  type: 'property', name: 'Shibuya',       group: 'tokyo',   color: '#ff6b9d', price: 1400, rent: [300, 700, 1400, 2500], upgrade: 700 },
    { id: 3,  type: 'chance',   name: 'CHANCE',        sub: 'การ์ดดวง',  color: '#7ce8ff' },
    { id: 4,  type: 'property', name: 'Shinjuku',      group: 'tokyo',   color: '#ff6b9d', price: 1500, rent: [320, 750, 1500, 2700], upgrade: 750 },
    { id: 5,  type: 'property', name: 'Sakura Shrine', group: 'kyoto',   color: '#ff9f43', price: 1600, rent: [350, 800, 1600, 2800], upgrade: 800 },
    { id: 6,  type: 'property', name: 'Fushimi Torii', group: 'kyoto',   color: '#ff9f43', price: 1800, rent: [400, 900, 1800, 3100], upgrade: 800 },
    { id: 7,  type: 'property', name: 'Bamboo Path',   group: 'kyoto',   color: '#ff9f43', price: 1900, rent: [420, 950, 1900, 3300], upgrade: 850 },

    // Right edge (8..15)
    { id: 8,  type: 'jail',     name: 'ISLAND',        sub: 'พัก 1 ตา',  color: '#a699b8' },
    { id: 9,  type: 'property', name: 'Butterfly Est', group: 'slayer',  color: '#5ce8d6', price: 2000, rent: [450, 1000, 2000, 3400], upgrade: 900 },
    { id: 10, type: 'property', name: 'Wisteria Peak', group: 'slayer',  color: '#5ce8d6', price: 2200, rent: [500, 1100, 2200, 3700], upgrade: 900 },
    { id: 11, type: 'property', name: 'Sword Village', group: 'slayer',  color: '#5ce8d6', price: 2300, rent: [520, 1180, 2350, 3950], upgrade: 950 },
    { id: 12, type: 'tax',      name: 'CITY TAX',      sub: '-¥1,000',   color: '#ff5a5f' },
    { id: 13, type: 'property', name: 'Tekkadan Base', group: 'mecha',   color: '#54a0ff', price: 2400, rent: [550, 1250, 2500, 4200], upgrade: 1000 },
    { id: 14, type: 'property', name: 'NERV HQ',       group: 'mecha',   color: '#54a0ff', price: 2600, rent: [600, 1400, 2800, 4600], upgrade: 1000 },
    { id: 15, type: 'property', name: 'Neo Tokyo-3',   group: 'mecha',   color: '#54a0ff', price: 2700, rent: [620, 1450, 2900, 4800], upgrade: 1050 },

    // Bottom edge (16..23)
    { id: 16, type: 'festival', name: 'FESTIVAL',      sub: '×2 ค่าเช่า', color: '#ffe066' },
    { id: 17, type: 'property', name: 'Sky Meadow',    group: 'sky',     color: '#58b878', price: 2800, rent: [650, 1500, 3000, 5000], upgrade: 1100 },
    { id: 18, type: 'property', name: 'Evergarden',    group: 'sky',     color: '#58b878', price: 3000, rent: [700, 1650, 3300, 5400], upgrade: 1100 },
    { id: 19, type: 'property', name: 'Laputa Spire',  group: 'sky',     color: '#58b878', price: 3100, rent: [720, 1720, 3450, 5700], upgrade: 1150 },
    { id: 20, type: 'chance',   name: 'CHANCE',        sub: 'การ์ดดวง',  color: '#7ce8ff' },
    { id: 21, type: 'property', name: 'Div. 4 HQ',     group: 'devil',   color: '#c56cf0', price: 3200, rent: [750, 1800, 3600, 6000], upgrade: 1200 },
    { id: 22, type: 'property', name: 'Café Cross',    group: 'devil',   color: '#c56cf0', price: 3400, rent: [850, 1950, 3900, 6400], upgrade: 1200 },
    { id: 23, type: 'property', name: 'Control Hall',  group: 'devil',   color: '#c56cf0', price: 3500, rent: [880, 2020, 4050, 6700], upgrade: 1300 },

    // Left edge (24..31)
    { id: 24, type: 'portal',   name: 'WARP GATE',     sub: 'วาร์ป!',     color: '#4de8f0' },
    { id: 25, type: 'property', name: 'Mistilteinn',   group: 'franxx',  color: '#ff4769', price: 3600, rent: [900, 2100, 4200, 7000], upgrade: 1400 },
    { id: 26, type: 'property', name: 'Crevasse',      group: 'franxx',  color: '#ff4769', price: 3800, rent: [950, 2250, 4500, 7500], upgrade: 1400 },
    { id: 27, type: 'chance',   name: 'CHANCE',        sub: 'การ์ดดวง',  color: '#7ce8ff' },
    { id: 28, type: 'tax',      name: 'GUILD TAX',     sub: '-¥1,000',   color: '#ff5a5f' },
    { id: 29, type: 'property', name: 'Star Tower',    group: 'royal',   color: '#f2c14e', price: 4200, rent: [1100, 2600, 5200, 8500], upgrade: 1600 },
    { id: 30, type: 'chance',   name: 'CHANCE',        sub: 'การ์ดดวง',  color: '#7ce8ff' },
    { id: 31, type: 'property', name: 'Anime Castle',  group: 'royal',   color: '#f2c14e', price: 4800, rent: [1300, 3000, 6000, 9800], upgrade: 1800 }
  ];

  const CHANCE_CARDS = [
    { id: 'bonus',   title: 'โบนัสกิลด์อนิเมะ!', desc: 'รับเงินรางวัล +¥1,800', delta: 1800 },
    { id: 'ramen',   title: 'เลี้ยงราเมงเพื่อนทั้งเมือง', desc: 'จ่ายค่าอาหาร -¥900', delta: -900 },
    { id: 'gift',    title: 'แฟนคลับมอบของขวัญ', desc: 'เก็บเงินจากผู้เล่นอื่นคนละ ¥500', collectEach: 500 },
    { id: 'advance', title: 'รถไฟชินคันเซ็น!', desc: 'พุ่งไปข้างหน้า +3 ช่อง', moveSteps: 3 },
    { id: 'start',   title: 'ตั๋วกลับจุดเริ่มต้น', desc: 'วาร์ปไป START รับ +¥2,500', warpTo: 0 },
    { id: 'repair',  title: 'ซ่อมบำรุงแลนด์มาร์ก', desc: 'จ่ายค่าซ่อมช่องละ ¥300', perProperty: -300 }
  ];

  const PLAYER_COLORS = ['#ff6b9d', '#4de8f0', '#ffe066', '#7ef0a8'];

  // Map tile index 0..31 to (row, col) on the 9x9 outer ring
  function tileToGrid(idx) {
    const i = ((idx % BOARD_SIZE) + BOARD_SIZE) % BOARD_SIZE;
    if (i <= SIDE_STEPS) return { r: 0, c: i };
    if (i <= SIDE_STEPS * 2) return { r: i - SIDE_STEPS, c: SIDE_STEPS };
    if (i <= SIDE_STEPS * 3) return { r: SIDE_STEPS, c: SIDE_STEPS * 3 - i };
    return { r: BOARD_SIZE - i, c: 0 };
  }

  // Movement direction when stepping from tile i to (i+1)%32
  function stepDirection(fromIdx) {
    const i = ((fromIdx % BOARD_SIZE) + BOARD_SIZE) % BOARD_SIZE;
    if (i < SIDE_STEPS) return 'right';
    if (i < SIDE_STEPS * 2) return 'down';
    if (i < SIDE_STEPS * 3) return 'left';
    return 'up';
  }

  function createGame(playerConfigs) {
    const defaults = [
      { name: 'Player 1', skinId: 'zero-two', isCpu: false },
      { name: 'CPU 2', skinId: 'makima', isCpu: true },
      { name: 'CPU 3', skinId: 'shinobu', isCpu: true },
      { name: 'CPU 4', skinId: 'barbatos', isCpu: true }
    ];
    const cfgs = (Array.isArray(playerConfigs) && playerConfigs.length >= 2 ? playerConfigs : defaults).slice(0, 4);
    const players = cfgs.map((cfg, idx) => ({
      id: idx,
      name: cfg.name || `Player ${idx + 1}`,
      skinId: cfg.skinId || 'classic',
      isCpu: !!cfg.isCpu,
      color: PLAYER_COLORS[idx],
      cash: START_CASH,
      pos: 0,
      jailTurns: 0,
      bankrupt: false,
      skills: ['odd', 'even', 'double']
    }));

    const ownership = {}; // tileId -> { owner: playerId, level: 0..3 }
    return {
      players,
      ownership,
      festivalTile: null,
      turn: 0,
      round: 1,
      lastDice: null,
      doubleStreak: 0,
      winner: null,
      winReason: null,
      log: ['เริ่มเกมเศรษฐี 16-Bit Anime (32 ช่อง)! ทุกคนเริ่มต้นด้วย ¥12,000']
    };
  }

  function hasFullGroup(state, playerId, group) {
    const members = BOARD_TILES.filter(t => t.type === 'property' && t.group === group);
    return members.length > 0 && members.every(t => state.ownership[t.id] && state.ownership[t.id].owner === playerId);
  }

  function countMonopolies(state, playerId) {
    const groups = new Set(BOARD_TILES.filter(t => t.type === 'property').map(t => t.group));
    let count = 0;
    for (const g of groups) {
      if (hasFullGroup(state, playerId, g)) count++;
    }
    return count;
  }

  function calcRent(state, tileId) {
    const tile = BOARD_TILES[tileId];
    const own = state.ownership[tileId];
    if (!tile || tile.type !== 'property' || !own) return 0;
    let amount = tile.rent[Math.min(own.level, 3)];
    if (hasFullGroup(state, own.owner, tile.group)) amount = Math.round(amount * 1.5);
    if (state.festivalTile === tileId) amount *= 2;
    return amount;
  }

  function calcTakeoverCost(tile, level) {
    return Math.round((tile.price + level * tile.upgrade) * 1.5);
  }

  function calcPropertySellValue(tile, level) {
    return Math.round((tile.price + (level || 0) * tile.upgrade) * 0.75);
  }

  function getPlayerPropertyIds(state, playerId) {
    return Object.keys(state.ownership)
      .map(Number)
      .filter(id => state.ownership[id].owner === playerId)
      .sort((a, b) => a - b);
  }

  function getLiquidationValue(state, playerId) {
    let sum = 0;
    for (const id of getPlayerPropertyIds(state, playerId)) {
      sum += calcPropertySellValue(BOARD_TILES[id], state.ownership[id].level);
    }
    return sum;
  }

  function rollDice(rng, skillId) {
    const rand = rng || Math.random;
    let d1 = Math.floor(rand() * 6) + 1;
    let d2 = Math.floor(rand() * 6) + 1;
    const validSkill = skillId && DICE_SKILLS[skillId] ? skillId : null;

    if (validSkill === 'double') {
      d2 = d1;
    } else if (validSkill === 'odd' && (d1 + d2) % 2 === 0) {
      d2 = d2 < 6 ? d2 + 1 : d2 - 1;
    } else if (validSkill === 'even' && (d1 + d2) % 2 !== 0) {
      d2 = d2 < 6 ? d2 + 1 : d2 - 1;
    }

    const mod = validSkill === 'plus1' ? 1 : (validSkill === 'minus1' ? -1 : 0);
    const total = Math.max(1, d1 + d2 + mod);
    return { d1, d2, total, isDouble: d1 === d2, skillUsed: validSkill, mod };
  }

  function consumeSkill(state, playerId, skillId) {
    const p = state.players[playerId];
    if (!p || !Array.isArray(p.skills) || !DICE_SKILLS[skillId]) return false;
    const idx = p.skills.indexOf(skillId);
    if (idx === -1) return false;
    p.skills.splice(idx, 1);
    pushLog(state, `🎴 ${p.name} ใช้การ์ดสกิล [${DICE_SKILLS[skillId].label}]!`);
    return true;
  }

  function grantRandomSkill(state, playerId, rng) {
    const p = state.players[playerId];
    if (!p || !Array.isArray(p.skills) || p.skills.length >= MAX_SKILLS) return null;
    const rand = rng || Math.random;
    const sk = DICE_SKILL_IDS[Math.floor(rand() * DICE_SKILL_IDS.length)];
    p.skills.push(sk);
    pushLog(state, `🎴 ${p.name} ได้รับการ์ดสกิล [${DICE_SKILLS[sk].label}]`);
    return sk;
  }

  function pickCpuSkill(state, playerId, rng) {
    const p = state.players[playerId];
    if (!p || !Array.isArray(p.skills) || p.skills.length === 0) return null;
    const rand = rng || Math.random;
    // Keep CPU skill usage lively (~30% chance) rather than every turn
    if (rand() > 0.30) return null;
    if (p.skills.includes('double') && state.doubleStreak === 0 && p.cash >= 3200) return 'double';
    // Check if an unowned property ahead favors odd or even step count (2..12)
    let oddHits = 0, evenHits = 0;
    for (let s = 2; s <= 12; s++) {
      const tile = BOARD_TILES[(p.pos + s) % BOARD_SIZE];
      if (tile.type === 'property' && !state.ownership[tile.id] && p.cash >= tile.price) {
        if (s % 2 === 1) oddHits++; else evenHits++;
      }
    }
    if (oddHits > evenHits && p.skills.includes('odd')) return 'odd';
    if (evenHits > oddHits && p.skills.includes('even')) return 'even';
    return p.skills[Math.floor(rand() * p.skills.length)];
  }

  function pushLog(state, msg) {
    state.log.push(msg);
    if (state.log.length > 40) state.log.shift();
  }

  function checkWinner(state) {
    if (state.winner !== null) return state.winner;
    const alive = state.players.filter(p => !p.bankrupt);
    if (alive.length === 1) {
      state.winner = alive[0].id;
      state.winReason = 'ผู้เล่นคนอื่นล้มละลายทั้งหมด!';
      return state.winner;
    }
    for (const p of alive) {
      if (countMonopolies(state, p.id) >= MONOPOLY_SETS_TO_WIN) {
        state.winner = p.id;
        state.winReason = `Triple Monopoly! ครองครบ ${MONOPOLY_SETS_TO_WIN} เขตสี!`;
        return state.winner;
      }
    }
    return null;
  }

  function bankruptPlayer(state, playerId) {
    const p = state.players[playerId];
    p.bankrupt = true;
    p.cash = 0;
    for (const tid of Object.keys(state.ownership)) {
      if (state.ownership[tid].owner === playerId) {
        delete state.ownership[tid];
        if (state.festivalTile === Number(tid)) state.festivalTile = null;
      }
    }
    pushLog(state, `💀 ${p.name} ล้มละลาย! ที่ดินทั้งหมดกลับเป็นของกลาง`);
    checkWinner(state);
  }

  function transferCash(state, fromId, toId, amount) {
    const from = state.players[fromId];
    const paid = Math.min(from.cash, amount);
    from.cash -= paid;
    if (toId !== null && toId !== undefined) {
      state.players[toId].cash += paid;
    }
    if (from.cash <= 0 && amount > paid) {
      bankruptPlayer(state, fromId);
      return { paid, bankrupt: true };
    }
    return { paid, bankrupt: false };
  }

  function sellProperty(state, playerId, tileId) {
    const p = state.players[playerId];
    const tile = BOARD_TILES[tileId];
    const own = state.ownership[tileId];
    if (!p || !tile || !own || own.owner !== playerId) return { sold: false, value: 0 };
    const value = calcPropertySellValue(tile, own.level);
    p.cash += value;
    delete state.ownership[tileId];
    if (state.festivalTile === Number(tileId)) state.festivalTile = null;
    pushLog(state, `🏷️ ${p.name} ขาย ${tile.name} รับเงิน +¥${value.toLocaleString()}`);
    return { sold: true, value };
  }

  function autoLiquidateForDebt(state, playerId, amount) {
    const p = state.players[playerId];
    const sold = [];
    if (!p || p.cash >= amount) return sold;
    // Sell non-monopoly cheapest properties first to preserve full color sets when possible
    const ids = getPlayerPropertyIds(state, playerId).sort((a, b) => {
      const monoA = hasFullGroup(state, playerId, BOARD_TILES[a].group) ? 1 : 0;
      const monoB = hasFullGroup(state, playerId, BOARD_TILES[b].group) ? 1 : 0;
      if (monoA !== monoB) return monoA - monoB;
      return calcPropertySellValue(BOARD_TILES[a], state.ownership[a].level) -
        calcPropertySellValue(BOARD_TILES[b], state.ownership[b].level);
    });
    for (const id of ids) {
      if (p.cash >= amount) break;
      const res = sellProperty(state, playerId, id);
      if (res.sold) sold.push({ tileId: id, name: BOARD_TILES[id].name, value: res.value });
    }
    return sold;
  }

  function chargeOrDebt(state, playerId, owedTo, amount) {
    const p = state.players[playerId];
    if (p.cash >= amount) {
      const res = transferCash(state, playerId, owedTo, amount);
      return Object.assign(res, { needsLiquidation: false, deficit: 0 });
    }
    if (p.cash + getLiquidationValue(state, playerId) >= amount) {
      return { paid: 0, bankrupt: false, needsLiquidation: true, deficit: amount - p.cash };
    }
    const res = transferCash(state, playerId, owedTo, amount);
    return Object.assign(res, { needsLiquidation: false, deficit: 0 });
  }

  function settleDebt(state, playerId, owedTo, amount, reasonLabel) {
    const p = state.players[playerId];
    const res = transferCash(state, playerId, owedTo, amount);
    if (!res.bankrupt) {
      const toName = owedTo !== null && owedTo !== undefined ? ` ให้ ${state.players[owedTo].name}` : '';
      pushLog(state, `💰 ${p.name} ชำระ${reasonLabel || 'หนี้'}${toName} ¥${res.paid.toLocaleString()} เรียบร้อย!`);
    }
    return res;
  }

  function movePlayerBy(state, playerId, steps, rng) {
    const p = state.players[playerId];
    const from = p.pos;
    const raw = from + steps;
    const passedStart = raw >= BOARD_SIZE;
    p.pos = raw % BOARD_SIZE;
    let grantedSkill = null;
    if (passedStart) {
      p.cash += PASS_START_BONUS;
      pushLog(state, `✨ ${p.name} ผ่านจุด START รับ +¥${PASS_START_BONUS.toLocaleString()}`);
      grantedSkill = grantRandomSkill(state, playerId, rng);
    }
    return { from, to: p.pos, passedStart, grantedSkill };
  }

  function buyProperty(state, playerId, tileId) {
    const p = state.players[playerId];
    const tile = BOARD_TILES[tileId];
    if (!tile || tile.type !== 'property' || state.ownership[tileId]) return false;
    if (p.cash < tile.price) return false;
    p.cash -= tile.price;
    state.ownership[tileId] = { owner: playerId, level: 0 };
    pushLog(state, `🏠 ${p.name} ซื้อ ${tile.name} (¥${tile.price.toLocaleString()})`);
    checkWinner(state);
    return true;
  }

  function upgradeProperty(state, playerId, tileId) {
    const p = state.players[playerId];
    const tile = BOARD_TILES[tileId];
    const own = state.ownership[tileId];
    if (!tile || !own || own.owner !== playerId || own.level >= 3) return false;
    if (p.cash < tile.upgrade) return false;
    p.cash -= tile.upgrade;
    own.level += 1;
    const tag = own.level === 3 ? '★ แลนด์มาร์ก' : `Lv.${own.level}`;
    pushLog(state, `⬆️ ${p.name} อัปเกรด ${tile.name} เป็น ${tag} (-¥${tile.upgrade.toLocaleString()})`);
    return true;
  }

  function takeoverProperty(state, playerId, tileId) {
    const p = state.players[playerId];
    const tile = BOARD_TILES[tileId];
    const own = state.ownership[tileId];
    if (!tile || !own || own.owner === playerId || own.level >= 3) return false;
    const cost = calcTakeoverCost(tile, own.level);
    if (p.cash < cost) return false;
    p.cash -= cost;
    state.players[own.owner].cash += cost;
    own.owner = playerId;
    pushLog(state, `⚡ ${p.name} เทกโอเวอร์ ${tile.name} (-¥${cost.toLocaleString()})`);
    checkWinner(state);
    return true;
  }

  function resolveLanding(state, playerId, rng) {
    const p = state.players[playerId];
    const tile = BOARD_TILES[p.pos];

    if (tile.type === 'start') {
      return { kind: 'info', title: 'จุด START', text: `${p.name} หยุดที่จุดเริ่มต้น!` };
    }

    if (tile.type === 'jail') {
      p.jailTurns = 1;
      pushLog(state, `🏝️ ${p.name} ติดเกาะพักร้อน 1 ตา`);
      return { kind: 'info', title: 'ติดเกาะพักร้อน', text: `${p.name} ต้องพัก 1 ตา (หรือจ่าย ¥${BAIL_COST} ตาหน้า)` };
    }

    if (tile.type === 'festival') {
      const ownedIds = Object.keys(state.ownership).map(Number).filter(id => state.ownership[id].owner === playerId);
      if (ownedIds.length > 0) {
        // Pick highest-rent owned tile for festival x2
        ownedIds.sort((a, b) => calcRent(state, b) - calcRent(state, a));
        state.festivalTile = ownedIds[0];
        const ft = BOARD_TILES[state.festivalTile];
        pushLog(state, `🎆 งานเทศกาล! ${ft.name} ของ ${p.name} ค่าเช่า ×2`);
        return { kind: 'info', title: 'งานเทศกาล ×2!', text: `${ft.name} ได้จัดงานเทศกาล ค่าเช่าคูณสอง!` };
      }
      p.cash += FESTIVAL_BONUS;
      pushLog(state, `🎆 ${p.name} ร่วมงานเทศกาล รับโบนัส +¥${FESTIVAL_BONUS.toLocaleString()}`);
      return { kind: 'info', title: 'งานเทศกาล!', text: `${p.name} รับโบนัส +¥${FESTIVAL_BONUS.toLocaleString()}` };
    }

    if (tile.type === 'portal') {
      return { kind: 'portal', title: 'วาร์ปเกต!', text: 'เลือกช่องที่ต้องการวาร์ปไป (หรือกดข้ามเพื่อรับ +¥1,000)' };
    }

    if (tile.type === 'tax') {
      const res = chargeOrDebt(state, playerId, null, TAX_AMOUNT);
      if (res.needsLiquidation) {
        pushLog(state, `⚠️ ${p.name} เงินไม่พอจ่ายภาษี ${tile.name} (¥${TAX_AMOUNT.toLocaleString()}) — ต้องขายที่ดิน!`);
        return {
          kind: 'debt',
          owedTo: null,
          amount: TAX_AMOUNT,
          tileId: tile.id,
          reason: `ภาษี ${tile.name}`,
          title: `ค้างจ่าย ${tile.name}!`,
          text: `ต้องจ่าย ¥${TAX_AMOUNT.toLocaleString()} (ขาดอีก ¥${res.deficit.toLocaleString()}) — ขายที่ดินเพื่อชำระหนี้`
        };
      }
      pushLog(state, `💸 ${p.name} จ่ายภาษี ${tile.name} -¥${res.paid.toLocaleString()}`);
      return { kind: 'info', title: tile.name, text: `${p.name} จ่ายภาษี -¥${res.paid.toLocaleString()}` };
    }

    if (tile.type === 'chance') {
      const rand = rng || Math.random;
      const card = CHANCE_CARDS[Math.floor(rand() * CHANCE_CARDS.length)];
      pushLog(state, `🃏 ${p.name} เปิดการ์ดดวง: ${card.title} (${card.desc})`);
      if (card.delta) {
        if (card.delta > 0) {
          p.cash += card.delta;
        } else {
          const amt = -card.delta;
          const res = chargeOrDebt(state, playerId, null, amt);
          if (res.needsLiquidation) {
            return {
              kind: 'debt',
              owedTo: null,
              amount: amt,
              tileId: tile.id,
              card,
              reason: card.title,
              title: `${card.title} — เงินไม่พอ!`,
              text: `ต้องจ่าย ¥${amt.toLocaleString()} (ขาดอีก ¥${res.deficit.toLocaleString()}) — ขายที่ดินเพื่อชำระหนี้`
            };
          }
        }
      } else if (card.collectEach) {
        for (const other of state.players) {
          if (other.id !== playerId && !other.bankrupt) {
            if (other.cash < card.collectEach && other.cash + getLiquidationValue(state, other.id) >= card.collectEach) {
              autoLiquidateForDebt(state, other.id, card.collectEach);
            }
            transferCash(state, other.id, playerId, card.collectEach);
          }
        }
      } else if (card.perProperty) {
        const owned = getPlayerPropertyIds(state, playerId).length;
        if (owned > 0) {
          const amt = owned * Math.abs(card.perProperty);
          const res = chargeOrDebt(state, playerId, null, amt);
          if (res.needsLiquidation) {
            return {
              kind: 'debt',
              owedTo: null,
              amount: amt,
              tileId: tile.id,
              card,
              reason: card.title,
              title: `${card.title} — เงินไม่พอ!`,
              text: `ต้องจ่าย ¥${amt.toLocaleString()} (ขาดอีก ¥${res.deficit.toLocaleString()}) — ขายที่ดินเพื่อชำระหนี้`
            };
          }
        }
      }
      return { kind: 'chance', card, title: card.title, text: card.desc };
    }

    // Property tile
    const own = state.ownership[tile.id];
    if (!own) {
      return {
        kind: 'buy',
        tileId: tile.id,
        canAfford: p.cash >= tile.price,
        title: tile.name,
        text: `ที่ดินว่าง ราคา ¥${tile.price.toLocaleString()} (ค่าเช่าเริ่มต้น ¥${tile.rent[0].toLocaleString()})`
      };
    }

    if (own.owner === playerId) {
      const canUp = own.level < 3 && p.cash >= tile.upgrade;
      return {
        kind: 'upgrade',
        tileId: tile.id,
        level: own.level,
        canAfford: canUp,
        title: tile.name,
        text: own.level >= 3
          ? 'เป็นแลนด์มาร์กสูงสุดแล้ว ★'
          : `อัปเกรดเป็น ${own.level === 2 ? '★ แลนด์มาร์ก' : 'Lv.' + (own.level + 1)} ราคา ¥${tile.upgrade.toLocaleString()}`
      };
    }

    // Opponent property -> pay rent first (or enter debt liquidation if player owns enough property)
    const rent = calcRent(state, tile.id);
    const ownerPlayer = state.players[own.owner];
    const res = chargeOrDebt(state, playerId, own.owner, rent);
    if (res.needsLiquidation) {
      pushLog(state, `⚠️ ${p.name} เงินไม่พอจ่ายค่าเช่า ${tile.name} (¥${rent.toLocaleString()}) — ต้องขายที่ดิน!`);
      return {
        kind: 'debt',
        owedTo: own.owner,
        amount: rent,
        tileId: tile.id,
        reason: `ค่าเช่า ${tile.name}`,
        title: `ค้างค่าเช่า ${tile.name}!`,
        text: `ต้องจ่ายให้ ${ownerPlayer.name} ¥${rent.toLocaleString()} (ขาดอีก ¥${res.deficit.toLocaleString()}) — ขายที่ดินเพื่อรอดล้มละลาย`
      };
    }
    pushLog(state, `💰 ${p.name} จ่ายค่าเช่า ${tile.name} ให้ ${ownerPlayer.name} ¥${res.paid.toLocaleString()}`);
    if (res.bankrupt) {
      return { kind: 'info', title: 'ล้มละลาย!', text: `${p.name} เงินไม่พอจ่ายค่าเช่า ¥${rent.toLocaleString()}` };
    }

    const takeoverCost = calcTakeoverCost(tile, own.level);
    const canTakeover = own.level < 3 && p.cash >= takeoverCost;
    return {
      kind: 'rent',
      tileId: tile.id,
      ownerId: own.owner,
      rentPaid: res.paid,
      takeoverCost,
      canTakeover,
      title: `จ่ายค่าเช่า ${tile.name}`,
      text: `จ่ายให้ ${ownerPlayer.name} ¥${res.paid.toLocaleString()}` +
        (canTakeover ? ` — ซื้อต่อได้ในราคา ¥${takeoverCost.toLocaleString()}` : '')
    };
  }

  function advanceTurn(state, rolledDouble) {
    if (state.winner !== null) return state.turn;
    const cur = state.players[state.turn];
    if (rolledDouble && !cur.bankrupt && cur.jailTurns === 0 && state.doubleStreak < 2) {
      state.doubleStreak += 1;
      pushLog(state, `🎲 ดับเบิล! ${cur.name} ได้ทอยอีกครั้ง!`);
      return state.turn;
    }
    state.doubleStreak = 0;
    const n = state.players.length;
    for (let step = 1; step <= n; step++) {
      const next = (state.turn + step) % n;
      if (next <= state.turn) state.round += 1;
      if (!state.players[next].bankrupt) {
        state.turn = next;
        return next;
      }
    }
    return state.turn;
  }

  function pickCpuPortalTile(state, playerId) {
    const p = state.players[playerId];
    // Prefer unowned property that completes a color group, else best affordable unowned, else START
    let best = 0;
    let bestScore = -1;
    for (const tile of BOARD_TILES) {
      if (tile.type !== 'property') continue;
      const own = state.ownership[tile.id];
      if (!own && p.cash >= tile.price) {
        const pairOwned = BOARD_TILES.some(
          t => t.group === tile.group && t.id !== tile.id && state.ownership[t.id] && state.ownership[t.id].owner === playerId
        );
        const score = tile.price + (pairOwned ? 5000 : 0);
        if (score > bestScore) { bestScore = score; best = tile.id; }
      }
    }
    return best;
  }

  const api = {
    BOARD_SIZE,
    SIDE_STEPS,
    START_CASH,
    PASS_START_BONUS,
    BAIL_COST,
    MONOPOLY_SETS_TO_WIN,
    MAX_SKILLS,
    DICE_SKILLS,
    DICE_SKILL_IDS,
    BOARD_TILES,
    CHANCE_CARDS,
    PLAYER_COLORS,
    tileToGrid,
    stepDirection,
    createGame,
    hasFullGroup,
    countMonopolies,
    calcRent,
    calcTakeoverCost,
    calcPropertySellValue,
    getPlayerPropertyIds,
    getLiquidationValue,
    rollDice,
    consumeSkill,
    grantRandomSkill,
    pickCpuSkill,
    movePlayerBy,
    buyProperty,
    upgradeProperty,
    takeoverProperty,
    sellProperty,
    autoLiquidateForDebt,
    settleDebt,
    bankruptPlayer,
    resolveLanding,
    advanceTurn,
    pickCpuPortalTile,
    checkWinner
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.AnimeRichman = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
