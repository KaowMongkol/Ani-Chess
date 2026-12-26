(function (root) {
  'use strict';

  const STORAGE_KEY = 'chess16_theme_v1';

  // Theme registry: Classic + 6 Skin-Matched Anime World themes + 5 Anime Scenery themes
  const THEMES = {
    classic: {
      id: 'classic',
      name: 'Classic 16-Bit',
      category: 'Classic',
      scene: 'classic',
      ui: {
        bg: '#14101c', panel: 'rgba(35, 28, 48, 0.92)', panelDark: '#191324',
        borderLight: '#6b5882', borderDark: '#0c0912', gold: '#f2c14e', cream: '#f4ebd0', muted: '#a699b8',
        btnBg: '#372c4b', btnHover: '#473961', frame: '#3b281c', frameHi: '#6e4e37', frameSh: '#24160e', coord: '#d8c094'
      },
      board: {
        light: '#d8c094', lightHi: '#ebd8b3', lightSh: '#bfa373', lightSpeck: '#ccb080',
        dark: '#7a5338', darkHi: '#946747', darkSh: '#5e3d27', darkSpeck: '#6b472f'
      },
      aura: {
        selectRgb: '255, 224, 110', selectMain: '#f2c14e', selectHi: '#fff2a6',
        moveRgb: '92, 232, 214', moveMain: '#5ce8d6',
        captureRgb: '255, 72, 104', captureMain: '#ff4769', captureTip: '#ffe885',
        hoverColor: '#d9a8ff', hoverRgb: '217, 168, 255',
        cardTop: '#754920', cardBot: '#3d1f38', btnTop: '#b88228', btnBot: '#7a4f16', btnText: '#fff8dc'
      }
    },

    // --- Special Full-Overhaul Themes ---
    'eva-nerv': {
      id: 'eva-nerv',
      name: '★ Evangelion (NERV SPECIAL MODE)',
      category: '★ Special Themes / ธีมพิเศษ',
      special: true,
      scene: 'eva',
      ui: {
        bg: '#060204', panel: 'rgba(14, 4, 7, 0.94)', panelDark: '#0c0306',
        borderLight: '#ff2438', borderDark: '#040102', gold: '#ff384c', cream: '#ffe8ec', muted: '#d67884',
        btnBg: '#1c060b', btnHover: '#380a14', frame: '#120407', frameHi: '#ff2438', frameSh: '#040102', coord: '#ff4759'
      },
      board: {
        light: '#4f1620', lightHi: '#782231', lightSh: '#300b12', lightSpeck: '#ff2438',
        dark: '#14090e', darkHi: '#241018', darkSh: '#0a0407', darkSpeck: '#ff5263'
      },
      aura: {
        selectRgb: '255, 36, 56', selectMain: '#ff2438', selectHi: '#ffd4da',
        moveRgb: '56, 242, 118', moveMain: '#38f276',
        captureRgb: '255, 115, 24', captureMain: '#ff7318', captureTip: '#fff08a',
        hoverColor: '#ff6675', hoverRgb: '255, 102, 117',
        cardTop: '#630c1a', cardBot: '#1c0409', btnTop: '#cf152b', btnBot: '#6e0715', btnText: '#fff0f2'
      }
    },
    'csm-makima': {
      id: 'csm-makima',
      name: '★ Chainsaw Man: Makima (CONTROL SPECIAL)',
      category: '★ Special Themes / ธีมพิเศษ',
      special: true,
      scene: 'makima',
      ui: {
        bg: '#070305', panel: 'rgba(16, 7, 10, 0.94)', panelDark: '#0e0508',
        borderLight: '#f5b82e', borderDark: '#040102', gold: '#ffcf40', cream: '#fff3e6', muted: '#cfa193',
        btnBg: '#1c0a0f', btnHover: '#361019', frame: '#14060a', frameHi: '#d9142b', frameSh: '#050103', coord: '#ffcf40'
      },
      board: {
        light: '#4a2629', lightHi: '#6b383b', lightSh: '#2e1518', lightSpeck: '#f5b82e',
        dark: '#14090d', darkHi: '#241118', darkSh: '#090306', darkSpeck: '#d9142b'
      },
      aura: {
        selectRgb: '245, 184, 46', selectMain: '#f5b82e', selectHi: '#fff0ad',
        moveRgb: '255, 207, 64', moveMain: '#ffcf40',
        captureRgb: '230, 20, 48', captureMain: '#e61430', captureTip: '#ffe680',
        hoverColor: '#ff6e7a', hoverRgb: '255, 110, 122',
        cardTop: '#5e1420', cardBot: '#1c070c', btnTop: '#b8162c', btnBot: '#5c0916', btnText: '#fff5e6'
      }
    },
    'csm-reze': {
      id: 'csm-reze',
      name: '★ Chainsaw Man: Reze (BOMB SPECIAL)',
      category: '★ Special Themes / ธีมพิเศษ',
      special: true,
      scene: 'reze',
      ui: {
        bg: '#070514', panel: 'rgba(16, 11, 32, 0.93)', panelDark: '#0d091c',
        borderLight: '#b96bff', borderDark: '#04030a', gold: '#ffaa2b', cream: '#f7efff', muted: '#b69ad6',
        btnBg: '#1d1238', btnHover: '#321c5e', frame: '#130b29', frameHi: '#ff3d8a', frameSh: '#05030d', coord: '#ffaa2b'
      },
      board: {
        light: '#3e2963', lightHi: '#5a3d8c', lightSh: '#281845', lightSpeck: '#ff3d8a',
        dark: '#140e26', darkHi: '#221840', darkSh: '#0a0717', darkSpeck: '#4de8ff'
      },
      aura: {
        selectRgb: '255, 61, 138', selectMain: '#ff3d8a', selectHi: '#ffd6e8',
        moveRgb: '77, 232, 255', moveMain: '#4de8ff',
        captureRgb: '255, 152, 24', captureMain: '#ff9818', captureTip: '#fff5a6',
        hoverColor: '#c78cff', hoverRgb: '199, 140, 255',
        cardTop: '#6b1c54', cardBot: '#1e1042', btnTop: '#d62b77', btnBot: '#61134a', btnText: '#fff2fa'
      }
    },
    'violet-leiden': {
      id: 'violet-leiden',
      name: '★ Violet Evergarden (AUTO MEMORIES SPECIAL)',
      category: '★ Special Themes / ธีมพิเศษ',
      special: true,
      scene: 'violet',
      ui: {
        bg: '#0a1524', panel: 'rgba(15, 28, 46, 0.94)', panelDark: '#0d1a2c',
        borderLight: '#f0c96e', borderDark: '#060c14', gold: '#f5d278', cream: '#fcf6e6', muted: '#9ec2cc',
        btnBg: '#162b45', btnHover: '#224063', frame: '#102036', frameHi: '#f0c96e', frameSh: '#060c14', coord: '#f7e5b5'
      },
      board: {
        light: '#ede4cc', lightHi: '#fffaf0', lightSh: '#cfc1a1', lightSpeck: '#4be8b8',
        dark: '#213f54', darkHi: '#315a75', darkSh: '#142938', darkSpeck: '#f0c96e'
      },
      aura: {
        selectRgb: '75, 232, 184', selectMain: '#4be8b8', selectHi: '#e0fff6',
        moveRgb: '242, 203, 109', moveMain: '#f2cb6d',
        captureRgb: '224, 72, 94', captureMain: '#e0485e', captureTip: '#fff0b8',
        hoverColor: '#9cf5da', hoverRgb: '156, 245, 218',
        cardTop: '#1d5c58', cardBot: '#132740', btnTop: '#267d70', btnBot: '#143d47', btnText: '#f7fff8'
      }
    },
    'franxx-mistilteinn': {
      id: 'franxx-mistilteinn',
      name: '★ Darling in the FranXX: Zero Two (CODE:002 SPECIAL)',
      category: '★ Special Themes / ธีมพิเศษ',
      special: true,
      scene: 'franxx',
      ui: {
        bg: '#0d0409', panel: 'rgba(24, 7, 16, 0.94)', panelDark: '#14050c',
        borderLight: '#ff477e', borderDark: '#060104', gold: '#ff9ec2', cream: '#fff2f7', muted: '#d995b0',
        btnBg: '#290a19', btnHover: '#4a122c', frame: '#1c0611', frameHi: '#ff477e', frameSh: '#080104', coord: '#ffb8d4'
      },
      board: {
        light: '#f5d5e1', lightHi: '#fff0f6', lightSh: '#d4a7b8', lightSpeck: '#ff2b5e',
        dark: '#4d142a', darkHi: '#701e3d', darkSh: '#2e0a18', darkSpeck: '#5ceeff'
      },
      aura: {
        selectRgb: '255, 71, 126', selectMain: '#ff477e', selectHi: '#ffe3ee',
        moveRgb: '92, 238, 255', moveMain: '#5ceeff',
        captureRgb: '255, 34, 72', captureMain: '#ff2248', captureTip: '#ffe680',
        hoverColor: '#ffb3cf', hoverRgb: '255, 179, 207',
        cardTop: '#8f1640', cardBot: '#29091c', btnTop: '#d9235b', btnBot: '#6e0d2e', btnText: '#fff5f9'
      }
    },

    'gundam-mars': {
      id: 'gundam-mars',
      name: '★ Gundam Barbatos (ALAYA-VIJNANA SPECIAL)',
      category: '★ Special Themes / ธีมพิเศษ',
      special: true,
      scene: 'mars',
      ui: {
        bg: '#090506', panel: 'rgba(20, 10, 10, 0.95)', panelDark: '#120708',
        borderLight: '#ffb81c', borderDark: '#050203', gold: '#ffca3a', cream: '#fff4e6', muted: '#cfa392',
        btnBg: '#241010', btnHover: '#451816', frame: '#160909', frameHi: '#ff2432', frameSh: '#050202', coord: '#ffd257'
      },
      board: {
        light: '#d9c5b2', lightHi: '#f0e0ce', lightSh: '#b39a84', lightSpeck: '#ff2432',
        dark: '#2b1614', darkHi: '#452420', darkSh: '#170a09', darkSpeck: '#ffb81c'
      },
      aura: {
        selectRgb: '255, 184, 28', selectMain: '#ffb81c', selectHi: '#fff5b8',
        moveRgb: '56, 242, 184', moveMain: '#38f2b8',
        captureRgb: '255, 36, 50', captureMain: '#ff2432', captureTip: '#ffea78',
        hoverColor: '#ff7052', hoverRgb: '255, 112, 82',
        cardTop: '#781818', cardBot: '#1f0b0c', btnTop: '#c92028', btnBot: '#5e0e12', btnText: '#fff6e0'
      }
    },
    'slayer-wisteria': {
      id: 'slayer-wisteria',
      name: '★ Demon Slayer (BUTTERFLY MANSION SPECIAL)',
      category: '★ Special Themes / ธีมพิเศษ',
      special: true,
      scene: 'wisteria',
      ui: {
        bg: '#0b0718', panel: 'rgba(22, 14, 42, 0.94)', panelDark: '#120b24',
        borderLight: '#c084fc', borderDark: '#06030d', gold: '#e9c8ff', cream: '#f8f2ff', muted: '#baa4db',
        btnBg: '#26184a', btnHover: '#3d2673', frame: '#181030', frameHi: '#5eead4', frameSh: '#080414', coord: '#e5ccff'
      },
      board: {
        light: '#ede4fa', lightHi: '#faf6ff', lightSh: '#cbbce6', lightSpeck: '#5eead4',
        dark: '#2d1e52', darkHi: '#422d73', darkSh: '#1a1033', darkSpeck: '#c084fc'
      },
      aura: {
        selectRgb: '192, 132, 252', selectMain: '#c084fc', selectHi: '#f7e8ff',
        moveRgb: '94, 234, 212', moveMain: '#5eead4',
        captureRgb: '255, 92, 148', captureMain: '#ff5c94', captureTip: '#ffe899',
        hoverColor: '#8cf2e4', hoverRgb: '140, 242, 228',
        cardTop: '#5c2c8c', cardBot: '#192a40', btnTop: '#7c3eb8', btnBot: '#381e6b', btnText: '#faf2ff'
      }
    },

    // --- Anime Scenery Themes ---
    'sakura-shrine': {
      id: 'sakura-shrine',
      name: 'Sakura Shrine (ซากุระ)',
      category: 'Anime Scenery / วิวอนิเมะ',
      scene: 'sakura',
      ui: {
        bg: '#241428', panel: 'rgba(54, 28, 48, 0.90)', panelDark: '#261224',
        borderLight: '#b56e8c', borderDark: '#160914', gold: '#ffd27d', cream: '#fff0f4', muted: '#d8a6bc',
        btnBg: '#5c2d48', btnHover: '#75395c', frame: '#591e2b', frameHi: '#9e384b', frameSh: '#330f18', coord: '#ffd6e2'
      },
      board: {
        light: '#f2dae0', lightHi: '#ffeef2', lightSh: '#d6b6c0', lightSpeck: '#e3c6cf',
        dark: '#8a4e62', darkHi: '#a6637a', darkSh: '#6b3849', darkSpeck: '#7a4254'
      },
      aura: {
        selectRgb: '255, 143, 184', selectMain: '#ff8fb8', selectHi: '#ffe3ee',
        moveRgb: '126, 240, 196', moveMain: '#7ef0c4',
        captureRgb: '255, 59, 92', captureMain: '#ff3b5c', captureTip: '#ffd980',
        hoverColor: '#ffb8d4', hoverRgb: '255, 184, 212',
        cardTop: '#8f2e59', cardBot: '#42142b', btnTop: '#c44577', btnBot: '#7d2449', btnText: '#fff2f7'
      }
    },
    'twilight-comet': {
      id: 'twilight-comet',
      name: 'Twilight Comet (ดาวหางพลบค่ำ)',
      category: 'Anime Scenery / วิวอนิเมะ',
      scene: 'comet',
      ui: {
        bg: '#12132e', panel: 'rgba(28, 29, 64, 0.90)', panelDark: '#141533',
        borderLight: '#7a74b8', borderDark: '#09091a', gold: '#ffbe6b', cream: '#eef0ff', muted: '#a9addb',
        btnBg: '#323470', btnHover: '#44478f', frame: '#262552', frameHi: '#565296', frameSh: '#14132e', coord: '#ffd099'
      },
      board: {
        light: '#dad2ee', lightHi: '#eee8ff', lightSh: '#bab0d4', lightSpeck: '#cbc2e2',
        dark: '#4d457a', darkHi: '#655c99', darkSh: '#362f5c', darkSpeck: '#423b6b'
      },
      aura: {
        selectRgb: '255, 190, 107', selectMain: '#ffbe6b', selectHi: '#fff0c4',
        moveRgb: '124, 232, 255', moveMain: '#7ce8ff',
        captureRgb: '255, 77, 136', captureMain: '#ff4d88', captureTip: '#ffe299',
        hoverColor: '#b3aeff', hoverRgb: '179, 174, 255',
        cardTop: '#6e3c6b', cardBot: '#262259', btnTop: '#b8685c', btnBot: '#5c3366', btnText: '#fff5e6'
      }
    },
    'cyber-tokyo': {
      id: 'cyber-tokyo',
      name: 'Neo Tokyo (นีโอโตเกียว)',
      category: 'Anime Scenery / วิวอนิเมะ',
      scene: 'cyber',
      ui: {
        bg: '#0a0f1f', panel: 'rgba(17, 26, 48, 0.92)', panelDark: '#0c1326',
        borderLight: '#3fa9c4', borderDark: '#050812', gold: '#4de8f0', cream: '#e6f7ff', muted: '#82adc4',
        btnBg: '#1c2f4f', btnHover: '#26426e', frame: '#18243d', frameHi: '#3d638a', frameSh: '#0b1121', coord: '#7be8f5'
      },
      board: {
        light: '#bcccd9', lightHi: '#d6e5f0', lightSh: '#9aadbf', lightSpeck: '#abbdcc',
        dark: '#31425e', darkHi: '#445a7d', darkSh: '#202c42', darkSpeck: '#293750'
      },
      aura: {
        selectRgb: '77, 232, 240', selectMain: '#4de8f0', selectHi: '#d6fcff',
        moveRgb: '82, 255, 170', moveMain: '#52ffaa',
        captureRgb: '255, 46, 136', captureMain: '#ff2e88', captureTip: '#7df9ff',
        hoverColor: '#ff66b2', hoverRgb: '255, 102, 178',
        cardTop: '#165e73', cardBot: '#2e154a', btnTop: '#1d8a9c', btnBot: '#124963', btnText: '#e8fcff'
      }
    },
    'ghibli-meadow': {
      id: 'ghibli-meadow',
      name: 'Sky Meadow (ทุ่งหญ้าลอยฟ้า)',
      category: 'Anime Scenery / วิวอนิเมะ',
      scene: 'meadow',
      ui: {
        bg: '#1c3b4d', panel: 'rgba(34, 58, 52, 0.92)', panelDark: '#1b302a',
        borderLight: '#85b884', borderDark: '#101d19', gold: '#ffe078', cream: '#f7f6e6', muted: '#b2d4b0',
        btnBg: '#325949', btnHover: '#42735f', frame: '#4d3b27', frameHi: '#856a49', frameSh: '#2e2216', coord: '#f5ecc4'
      },
      board: {
        light: '#e8e3c5', lightHi: '#f7f3dc', lightSh: '#ccc5a3', lightSpeck: '#dbd4b4',
        dark: '#5b8558', darkHi: '#74a170', darkSh: '#426640', darkSpeck: '#4e754c'
      },
      aura: {
        selectRgb: '255, 224, 102', selectMain: '#ffe066', selectHi: '#fff9c4',
        moveRgb: '102, 217, 255', moveMain: '#66d9ff',
        captureRgb: '255, 90, 95', captureMain: '#ff5a5f', captureTip: '#fff29c',
        hoverColor: '#a8f08a', hoverRgb: '168, 240, 138',
        cardTop: '#5e7322', cardBot: '#224738', btnTop: '#7ea12b', btnBot: '#3c6630', btnText: '#fcffe6'
      }
    },
    'crimson-moon': {
      id: 'crimson-moon',
      name: 'Crimson Moon (จันทราสีเลือด)',
      category: 'Anime Scenery / วิวอนิเมะ',
      scene: 'crimson',
      ui: {
        bg: '#17090e', panel: 'rgba(40, 15, 22, 0.92)', panelDark: '#1f0a10',
        borderLight: '#9e3e4d', borderDark: '#0d0407', gold: '#ff9654', cream: '#f7e6e4', muted: '#c98e96',
        btnBg: '#4d1a26', btnHover: '#692434', frame: '#2b0e16', frameHi: '#6b2232', frameSh: '#14060a', coord: '#f2b8ad'
      },
      board: {
        light: '#d9c6be', lightHi: '#eddcd5', lightSh: '#baa49b', lightSpeck: '#cab5ac',
        dark: '#6b2d38', darkHi: '#873d4a', darkSh: '#4d1d26', darkSpeck: '#5c2530'
      },
      aura: {
        selectRgb: '255, 133, 71', selectMain: '#ff8547', selectHi: '#ffd9a6',
        moveRgb: '255, 112, 141', moveMain: '#ff708d',
        captureRgb: '255, 36, 66', captureMain: '#ff2442', captureTip: '#ffcf70',
        hoverColor: '#ff9966', hoverRgb: '255, 153, 102',
        cardTop: '#7d2028', cardBot: '#2b0912', btnTop: '#b52f36', btnBot: '#63141c', btnText: '#fff0e6'
      }
    }
  };

  const THEME_IDS = Object.keys(THEMES);
  const THEME_ALIASES = { 'chainsaw-festival': 'csm-reze' };

  function getTheme(id) {
    const resolved = typeof id === 'string' && THEME_ALIASES[id] ? THEME_ALIASES[id] : id;
    return typeof resolved === 'string' && Object.prototype.hasOwnProperty.call(THEMES, resolved)
      ? THEMES[resolved]
      : THEMES.classic;
  }

  function getThemeGroups() {
    const map = new Map();
    for (const id of THEME_IDS) {
      const th = THEMES[id];
      const cat = th.category || 'Other';
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat).push(th);
    }
    return Array.from(map.entries()).map(([label, items]) => ({ label, items }));
  }

  function populateThemeSelect(selectEl) {
    if (!selectEl || typeof document === 'undefined') return;
    selectEl.innerHTML = '';
    for (const group of getThemeGroups()) {
      const og = document.createElement('optgroup');
      og.label = group.label;
      for (const th of group.items) {
        const opt = document.createElement('option');
        opt.value = th.id;
        opt.textContent = 'Theme: ' + th.name;
        og.appendChild(opt);
      }
      selectEl.appendChild(og);
    }
  }

  function isSpecialTheme(themeOrId) {
    const th = typeof themeOrId === 'string' ? getTheme(themeOrId) : themeOrId;
    return !!(th && th.special);
  }

  function getSpecialMode(themeOrId) {
    const th = typeof themeOrId === 'string' ? getTheme(themeOrId) : themeOrId;
    return th && th.special ? th.id : null;
  }

  let specialStyleInjected = false;
  let specialHudEl = null;
  let specialTickTimer = null;
  let activeSpecialId = null;
  let nervBatterySec = 299; // iconic 04:59 internal EVA battery readout
  let rezeFuseSec = 9;
  let violetWords = 1420;
  let nervAlertState = { active: false, message: '' };

  function ensureNervChrome() {
    if (typeof document === 'undefined') return;
    if (!specialStyleInjected) {
      const style = document.createElement('style');
      style.id = 'nervSpecialStyles';
      style.textContent = `
        @keyframes nervHazardScroll {
          0% { background-position: 0 0; }
          100% { background-position: 40px 0; }
        }
        @keyframes nervScanDrop {
          0% { transform: translateY(-10vh); opacity: 0; }
          12% { opacity: 0.7; }
          88% { opacity: 0.7; }
          100% { transform: translateY(110vh); opacity: 0; }
        }
        @keyframes nervBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0.25; }
        }
        @keyframes nervAlertPulse {
          0%, 100% { box-shadow: inset 0 0 18px rgba(255, 30, 44, 0.45), 0 0 18px rgba(255, 30, 44, 0.75); border-color: #ff2430; }
          50% { box-shadow: inset 0 0 32px rgba(255, 30, 44, 0.85), 0 0 30px rgba(255, 80, 40, 0.95); border-color: #ff9a1f; }
        }
        @keyframes nervMagiPulse {
          0%, 100% { opacity: 0.78; box-shadow: 0 0 6px rgba(255, 36, 56, 0.55); }
          50% { opacity: 1; box-shadow: 0 0 14px rgba(255, 36, 56, 0.92); }
        }
        @keyframes makimaEyePulse {
          0%, 100% { box-shadow: 0 0 6px rgba(245, 184, 46, 0.5), inset 0 0 6px rgba(217, 20, 43, 0.35); }
          50% { box-shadow: 0 0 16px rgba(255, 207, 64, 0.95), inset 0 0 10px rgba(255, 36, 64, 0.6); }
        }
        @keyframes rezeFuseFlow {
          0% { background-position: 0 0; }
          100% { background-position: 64px 0; }
        }
        @keyframes rezeSparkPulse {
          0%, 100% { box-shadow: 0 0 8px rgba(255, 61, 138, 0.55); border-color: #c77dff; }
          50% { box-shadow: 0 0 18px rgba(255, 170, 43, 0.92); border-color: #ffaa2b; }
        }
        @keyframes violetBroochGlow {
          0%, 100% { box-shadow: 0 0 8px rgba(75, 232, 184, 0.55), inset 0 0 6px rgba(242, 203, 109, 0.35); }
          50% { box-shadow: 0 0 18px rgba(75, 232, 184, 0.95), inset 0 0 10px rgba(255, 245, 200, 0.6); }
        }

        #nervHudChrome { display: none; }
        html[data-special-theme] #nervHudChrome {
          display: block;
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 12;
          overflow: hidden;
          font-family: 'Courier New', Courier, monospace;
        }
        html[data-special-theme] body {
          padding-top: calc(48px + env(safe-area-inset-top, 0px)) !important;
          padding-bottom: calc(36px + env(safe-area-inset-bottom, 0px)) !important;
          letter-spacing: 0.4px;
        }

        /* Shared HUD Chrome Skeleton */
        .nerv-crt { position: absolute; inset: 0; }
        .nerv-scan-beam {
          position: absolute; left: 0; right: 0; height: 3px;
          animation: nervScanDrop 5.2s linear infinite;
        }
        .nerv-top-bar { position: absolute; top: 0; left: 0; right: 0; padding-top: env(safe-area-inset-top, 0px); }
        .nerv-hazard { height: 6px; }
        .nerv-telemetry {
          display: flex; align-items: center; justify-content: space-between;
          gap: 12px; padding: 3px 14px; font-size: 11px; font-weight: 900;
          text-transform: uppercase; letter-spacing: 1.2px; white-space: nowrap; overflow: hidden;
        }
        .nerv-tel-group { display: flex; align-items: center; gap: 12px; }
        .nerv-led { display: inline-block; width: 7px; height: 7px; animation: nervBlink 1.1s steps(1) infinite; }
        .nerv-status-pill { padding: 1px 7px; border: 1px solid currentColor; }
        .nerv-bot-bar {
          position: absolute; bottom: 0; left: 0; right: 0;
          display: flex; align-items: center; justify-content: space-between;
          padding: 3px 14px calc(3px + env(safe-area-inset-bottom, 0px)); font-size: 10px; font-weight: bold;
          letter-spacing: 1px; white-space: nowrap; overflow: hidden;
        }
        .nerv-magi-cores { display: flex; align-items: center; gap: 6px; }
        .nerv-core { padding: 1px 6px; }
        .nerv-core:nth-child(2) { animation-delay: 0.7s; }
        .nerv-core:nth-child(3) { animation-delay: 1.4s; }
        .nerv-corner { position: absolute; width: 24px; height: 24px; border-style: solid; }
        .nerv-corner.tl { top: 32px; left: 8px; border-width: 2px 0 0 2px; }
        .nerv-corner.tr { top: 32px; right: 8px; border-width: 2px 2px 0 0; }
        .nerv-corner.bl { bottom: 26px; left: 8px; border-width: 0 0 2px 2px; }
        .nerv-corner.br { bottom: 26px; right: 8px; border-width: 0 2px 2px 0; }

        /* =========================================================
           SPECIAL MODE 1: EVANGELION NERV (CRIMSON PRIMARY)
           ========================================================= */
        html[data-special-theme="eva-nerv"] .nerv-crt {
          background: repeating-linear-gradient(0deg, rgba(255, 36, 56, 0.05) 0px, rgba(255, 36, 56, 0.05) 1px, transparent 1px, transparent 3px);
        }
        html[data-special-theme="eva-nerv"] .nerv-scan-beam {
          background: linear-gradient(90deg, transparent 0%, rgba(255, 36, 56, 0.42) 22%, rgba(255, 130, 145, 0.78) 50%, rgba(255, 36, 56, 0.42) 78%, transparent 100%);
          box-shadow: 0 0 16px rgba(255, 36, 56, 0.65);
        }
        html[data-special-theme="eva-nerv"] .nerv-top-bar {
          background: rgba(10, 2, 5, 0.95); border-bottom: 2px solid #e6192e; box-shadow: 0 2px 18px rgba(255, 36, 56, 0.42);
        }
        html[data-special-theme="eva-nerv"] .nerv-hazard {
          background: repeating-linear-gradient(-45deg, #e6192e 0px, #e6192e 10px, #090204 10px, #090204 20px);
          background-size: 28.28px 28.28px; animation: nervHazardScroll 1.2s linear infinite;
        }
        html[data-special-theme="eva-nerv"] #nervHudChrome.alert .nerv-top-bar {
          border-bottom-color: #ff9a1f; box-shadow: 0 2px 26px rgba(255, 36, 48, 0.88);
        }
        html[data-special-theme="eva-nerv"] #nervHudChrome.alert .nerv-hazard {
          background: repeating-linear-gradient(-45deg, #ff2430 0px, #ff2430 10px, #ff9a1f 10px, #ff9a1f 20px);
          background-size: 28.28px 28.28px; animation: nervHazardScroll 0.42s linear infinite;
        }
        html[data-special-theme="eva-nerv"] .nerv-telemetry { color: #ff4759; }
        html[data-special-theme="eva-nerv"] .nerv-led { background: #ff2438; box-shadow: 0 0 9px #ff2438; }
        html[data-special-theme="eva-nerv"] #nervHudChrome.alert .nerv-led { background: #ffaa22; box-shadow: 0 0 12px #ffaa22; animation: nervBlink 0.3s steps(1) infinite; }
        html[data-special-theme="eva-nerv"] .nerv-status-pill { background: rgba(255, 36, 56, 0.16); border-color: #ff2438; color: #ffd6dc; }
        html[data-special-theme="eva-nerv"] #nervHudChrome.alert .nerv-status-pill { background: rgba(255, 36, 48, 0.55); border-color: #ffcf54; color: #ffffff; animation: nervBlink 0.42s steps(1) infinite; }
        html[data-special-theme="eva-nerv"] .nerv-sync { color: #38f276; }
        html[data-special-theme="eva-nerv"] .nerv-bat { color: #ff5c6c; }
        html[data-special-theme="eva-nerv"] .nerv-bot-bar { background: rgba(10, 2, 5, 0.95); border-top: 2px solid #e6192e; color: #e66070; }
        html[data-special-theme="eva-nerv"] .nerv-core { border: 1px solid #ff2438; color: #ffd6dc; background: rgba(255, 36, 56, 0.18); animation: nervMagiPulse 2.4s ease-in-out infinite; }
        html[data-special-theme="eva-nerv"] #nervHudChrome.alert .nerv-core { border-color: #ffaa22; color: #fff3c4; background: rgba(255, 36, 48, 0.42); }
        html[data-special-theme="eva-nerv"] .nerv-corner { border-color: rgba(255, 36, 56, 0.78); }

        html[data-special-theme="eva-nerv"] .pixel-box {
          background: linear-gradient(180deg, rgba(20, 5, 10, 0.94) 0%, rgba(9, 2, 5, 0.96) 100%) !important;
          border: 2px solid #e6192e !important;
          box-shadow: inset 0 0 0 1px rgba(255, 36, 56, 0.28), inset 0 0 24px rgba(255, 36, 56, 0.11), 0 0 20px rgba(255, 36, 56, 0.28) !important;
          position: relative;
        }
        html[data-special-theme="eva-nerv"] .header { border-top: 3px solid #ff2438 !important; }
        html[data-special-theme="eva-nerv"] .title { color: #ff384c !important; letter-spacing: 3px !important; text-shadow: 0 0 14px rgba(255, 36, 56, 0.9), 2px 2px 0 #000000 !important; }
        html[data-special-theme="eva-nerv"] .title::before { content: 'NERV // '; color: #ffffff; text-shadow: 0 0 12px rgba(255, 36, 56, 0.95); }
        html[data-special-theme="eva-nerv"] .subtitle { color: #ff8a96 !important; letter-spacing: 0.8px; text-transform: uppercase; }
        html[data-special-theme="eva-nerv"] .card-title { color: #ff4759 !important; border-bottom: 1px solid rgba(255, 36, 56, 0.58) !important; letter-spacing: 1.8px !important; text-shadow: 0 0 9px rgba(255, 36, 56, 0.55); }
        html[data-special-theme="eva-nerv"] .card-title::before { content: '▶ '; color: #ff2438; }
        html[data-special-theme="eva-nerv"] button,
        html[data-special-theme="eva-nerv"] .theme-select,
        html[data-special-theme="eva-nerv"] .nav-btn {
          background-color: #160509 !important;
          background-image: linear-gradient(180deg, #240810 0%, #100306 100%) !important;
          color: #ffe6ea !important; border: 1.5px solid #e6192e !important;
          box-shadow: inset 0 0 10px rgba(255, 36, 56, 0.16), 0 0 9px rgba(255, 36, 56, 0.22) !important;
          clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
          transition: background 0.12s, box-shadow 0.12s, color 0.12s;
        }
        html[data-special-theme="eva-nerv"] select.theme-select { color-scheme: dark; background: #160509 !important; }
        html[data-special-theme="eva-nerv"] select.theme-select option { background-color: #160509 !important; color: #ffe6ea !important; }
        html[data-special-theme="eva-nerv"] select.theme-select optgroup { background-color: #0a0204 !important; color: #ff4759 !important; font-weight: bold; }
        html[data-special-theme="eva-nerv"] button:hover,
        html[data-special-theme="eva-nerv"] .theme-select:hover,
        html[data-special-theme="eva-nerv"] .nav-btn:hover {
          background-color: #3b0a14 !important; background-image: linear-gradient(180deg, #4f0e1c 0%, #24050c 100%) !important;
          color: #ffffff !important; box-shadow: inset 0 0 14px rgba(255, 36, 56, 0.45), 0 0 16px rgba(255, 36, 56, 0.62) !important;
        }
        html[data-special-theme="eva-nerv"] select.theme-select:hover { background: #3b0a14 !important; }
        html[data-special-theme="eva-nerv"] button.active {
          background: linear-gradient(180deg, #d9162d 0%, #750816 100%) !important;
          color: #ffffff !important; border-color: #ff99a4 !important;
          box-shadow: inset 0 0 12px rgba(255, 190, 200, 0.45), 0 0 18px rgba(255, 36, 56, 0.85) !important;
        }
        html[data-special-theme="eva-nerv"] .board-frame {
          background: #0a0205 !important; border: 2px solid #e6192e !important; padding: 16px 14px !important;
          box-shadow: inset 0 0 28px rgba(255, 36, 56, 0.20), 0 0 34px rgba(255, 36, 56, 0.36) !important;
        }
        html[data-special-theme="eva-nerv"] .board-frame::before,
        html[data-special-theme="eva-nerv"] .board-frame::after {
          content: ''; position: absolute; left: 0; right: 0; height: 5px;
          background: repeating-linear-gradient(-45deg, #e6192e 0px, #e6192e 8px, #090204 8px, #090204 16px);
          background-size: 22.6px 22.6px; animation: nervHazardScroll 1.4s linear infinite; pointer-events: none;
        }
        html[data-special-theme="eva-nerv"] .board-frame::before { top: 0; }
        html[data-special-theme="eva-nerv"] .board-frame::after { bottom: 0; }
        html[data-special-theme="eva-nerv"] canvas#board { border: 2px solid #ff2438 !important; box-shadow: 0 0 22px rgba(255, 36, 56, 0.32); }
        html[data-special-theme="eva-nerv"] .status-banner { background: rgba(16, 4, 8, 0.96) !important; border: 1.5px solid #e6192e !important; color: #ffe6ea !important; letter-spacing: 0.8px; text-shadow: 0 0 8px rgba(255, 36, 56, 0.62); }
        html[data-special-theme="eva-nerv"] .status-banner.check {
          background: repeating-linear-gradient(-45deg, rgba(255, 24, 36, 0.45) 0px, rgba(255, 24, 36, 0.45) 10px, rgba(255, 138, 0, 0.25) 10px, rgba(255, 138, 0, 0.25) 20px) !important;
          background-size: 28.28px 28.28px; color: #ffffff !important; border: 2px solid #ffcf54 !important;
          text-shadow: 0 0 10px #ff2430; animation: nervHazardScroll 0.6s linear infinite, nervAlertPulse 0.85s ease-in-out infinite;
        }
        html[data-special-theme="eva-nerv"] .status-banner.win { border-color: #38f276 !important; color: #8affb0 !important; box-shadow: 0 0 18px rgba(56, 242, 118, 0.45); }
        html[data-special-theme="eva-nerv"] .center-hub { background: radial-gradient(circle at center, rgba(255, 36, 56, 0.11) 0%, rgba(10, 2, 5, 0.95) 75%) !important; border: 2px solid #e6192e !important; box-shadow: inset 0 0 24px rgba(255, 36, 56, 0.20) !important; }
        html[data-special-theme="eva-nerv"] .die { background: #0e0306 !important; color: #ff4759 !important; border: 2px solid #e6192e !important; box-shadow: inset 0 0 12px rgba(255, 36, 56, 0.28), 0 0 12px rgba(255, 36, 56, 0.45) !important; text-shadow: 0 0 10px rgba(255, 36, 56, 0.9); }
        html[data-special-theme="eva-nerv"] .die.double { color: #6cff9c !important; border-color: #38f276 !important; box-shadow: inset 0 0 14px rgba(56, 242, 118, 0.35), 0 0 16px rgba(56, 242, 118, 0.8) !important; }
        html[data-special-theme="eva-nerv"] .player-row { border: 1.5px solid rgba(255, 36, 56, 0.48) !important; background: rgba(14, 4, 8, 0.92) !important; }
        html[data-special-theme="eva-nerv"] .player-row.active { border-color: #ff2438 !important; background: linear-gradient(90deg, rgba(255, 36, 56, 0.28) 0%, rgba(18, 4, 9, 0.95) 100%) !important; }
        html[data-special-theme="eva-nerv"] .move-list, html[data-special-theme="eva-nerv"] .event-log, html[data-special-theme="eva-nerv"] .captured-row, html[data-special-theme="eva-nerv"] .hub-turn, html[data-special-theme="eva-nerv"] .hub-msg { background: rgba(10, 3, 6, 0.94) !important; border: 1.5px solid rgba(255, 36, 56, 0.45) !important; }
        html[data-special-theme="eva-nerv"] .skin-card, html[data-special-theme="eva-nerv"] .slot-card { clip-path: none !important; border: 1.5px solid rgba(255, 36, 56, 0.52) !important; }
        html[data-special-theme="eva-nerv"] .skin-card.equipped, html[data-special-theme="eva-nerv"] .slot-card.active { border-color: #ff7080 !important; box-shadow: 0 0 16px rgba(255, 36, 56, 0.72) !important; }
        html[data-special-theme="eva-nerv"] .mate-box { border: 2px solid #ff2438 !important; box-shadow: inset 0 0 36px rgba(255, 36, 56, 0.28), 0 0 48px rgba(255, 36, 56, 0.55) !important; }

        /* =========================================================
           SPECIAL MODE 2: CHAINSAW MAN — MAKIMA (CONTROL DEVIL)
           ========================================================= */
        html[data-special-theme="csm-makima"] .nerv-crt {
          background: radial-gradient(ellipse at center, transparent 48%, rgba(110, 6, 20, 0.32) 100%);
        }
        html[data-special-theme="csm-makima"] .nerv-scan-beam {
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, rgba(217, 20, 43, 0.45) 20%, rgba(255, 207, 64, 0.82) 50%, rgba(217, 20, 43, 0.45) 80%, transparent 100%);
          box-shadow: 0 0 14px rgba(245, 184, 46, 0.55);
          animation: nervScanDrop 6.5s linear infinite;
        }
        html[data-special-theme="csm-makima"] .nerv-top-bar {
          background: rgba(11, 4, 7, 0.95); border-bottom: 2px solid #f5b82e; box-shadow: 0 2px 18px rgba(217, 20, 43, 0.45);
        }
        html[data-special-theme="csm-makima"] .nerv-hazard {
          background: repeating-linear-gradient(90deg, #d9142b 0px, #d9142b 14px, #f5b82e 14px, #f5b82e 17px, #0b0407 17px, #0b0407 24px);
          background-size: 48px 6px; animation: nervHazardScroll 1.8s linear infinite;
        }
        html[data-special-theme="csm-makima"] #nervHudChrome.alert .nerv-top-bar {
          border-bottom-color: #ff2640; box-shadow: 0 2px 26px rgba(255, 38, 64, 0.85);
        }
        html[data-special-theme="csm-makima"] #nervHudChrome.alert .nerv-hazard {
          background: repeating-linear-gradient(-45deg, #ff2640 0px, #ff2640 10px, #ffcf40 10px, #ffcf40 14px, #0b0407 14px, #0b0407 24px);
          background-size: 34px 34px; animation: nervHazardScroll 0.5s linear infinite;
        }
        html[data-special-theme="csm-makima"] .nerv-telemetry { color: #ffcf40; }
        html[data-special-theme="csm-makima"] .nerv-led {
          border-radius: 50%; width: 9px; height: 9px;
          background: radial-gradient(circle, #0a0305 22%, #ffcf40 35%, #d9142b 65%, #ffcf40 85%);
          box-shadow: 0 0 10px #f5b82e; animation: none;
        }
        html[data-special-theme="csm-makima"] .nerv-status-pill { background: rgba(217, 20, 43, 0.22); border-color: #f5b82e; color: #fff2cc; }
        html[data-special-theme="csm-makima"] #nervHudChrome.alert .nerv-status-pill { background: rgba(230, 20, 48, 0.6); border-color: #ffcf40; color: #ffffff; animation: nervBlink 0.45s steps(1) infinite; }
        html[data-special-theme="csm-makima"] .nerv-sync { color: #ffcf40; }
        html[data-special-theme="csm-makima"] .nerv-bat { color: #ff475c; }
        html[data-special-theme="csm-makima"] .nerv-bot-bar { background: rgba(11, 4, 7, 0.95); border-top: 2px solid #d9142b; color: #e6b87a; }
        html[data-special-theme="csm-makima"] .nerv-core { border: 1px solid #f5b82e; color: #ffcf40; background: rgba(217, 20, 43, 0.22); animation: makimaEyePulse 2.2s ease-in-out infinite; }
        html[data-special-theme="csm-makima"] .nerv-corner { border-color: rgba(245, 184, 46, 0.8); }

        html[data-special-theme="csm-makima"] .pixel-box {
          background: linear-gradient(180deg, rgba(22, 8, 12, 0.95) 0%, rgba(10, 4, 6, 0.97) 100%) !important;
          border: 2px solid #f5b82e !important;
          box-shadow: inset 0 0 0 2px rgba(217, 20, 43, 0.42), inset 0 0 26px rgba(217, 20, 43, 0.14), 0 0 22px rgba(217, 20, 43, 0.30) !important;
          position: relative;
        }
        html[data-special-theme="csm-makima"] .header { border-top: 3px solid #d9142b !important; }
        html[data-special-theme="csm-makima"] .title { color: #ffcf40 !important; letter-spacing: 3px !important; text-shadow: 0 0 14px rgba(245, 184, 46, 0.78), 2px 2px 0 #000000 !important; }
        html[data-special-theme="csm-makima"] .title::before { content: 'CONTROL // '; color: #ff2640; text-shadow: 0 0 12px rgba(255, 38, 64, 0.92); }
        html[data-special-theme="csm-makima"] .subtitle { color: #e8a298 !important; letter-spacing: 0.8px; }
        html[data-special-theme="csm-makima"] .card-title { color: #ffcf40 !important; border-bottom: 1px solid rgba(217, 20, 43, 0.65) !important; letter-spacing: 1.6px !important; }
        html[data-special-theme="csm-makima"] .card-title::before { content: '◉ '; color: #ff2640; }
        html[data-special-theme="csm-makima"] button,
        html[data-special-theme="csm-makima"] .theme-select,
        html[data-special-theme="csm-makima"] .nav-btn {
          background-color: #16070b !important;
          background-image: linear-gradient(180deg, #240c12 0%, #0f0407 100%) !important;
          color: #fff2dc !important; border: 1.5px solid #f5b82e !important;
          box-shadow: inset 0 0 10px rgba(217, 20, 43, 0.22), 0 0 9px rgba(217, 20, 43, 0.22) !important;
          transition: background 0.12s, box-shadow 0.12s, color 0.12s;
        }
        html[data-special-theme="csm-makima"] select.theme-select { color-scheme: dark; background: #16070b !important; }
        html[data-special-theme="csm-makima"] select.theme-select option { background-color: #16070b !important; color: #fff2dc !important; }
        html[data-special-theme="csm-makima"] select.theme-select optgroup { background-color: #0b0306 !important; color: #ffcf40 !important; font-weight: bold; }
        html[data-special-theme="csm-makima"] button:hover,
        html[data-special-theme="csm-makima"] .theme-select:hover,
        html[data-special-theme="csm-makima"] .nav-btn:hover {
          background-color: #3d0d19 !important; background-image: linear-gradient(180deg, #541222 0%, #24060d 100%) !important;
          color: #ffffff !important; border-color: #ffcf40 !important;
          box-shadow: inset 0 0 14px rgba(245, 184, 46, 0.35), 0 0 16px rgba(217, 20, 43, 0.65) !important;
        }
        html[data-special-theme="csm-makima"] select.theme-select:hover { background: #3d0d19 !important; }
        html[data-special-theme="csm-makima"] button.active {
          background: linear-gradient(180deg, #c9142c 0%, #660816 100%) !important;
          color: #fff6dc !important; border-color: #ffcf40 !important;
          box-shadow: inset 0 0 12px rgba(255, 207, 64, 0.45), 0 0 18px rgba(230, 20, 48, 0.8) !important;
        }
        html[data-special-theme="csm-makima"] .board-frame {
          background: #0d0407 !important; border: 2px solid #f5b82e !important; padding: 16px 14px !important;
          box-shadow: inset 0 0 28px rgba(217, 20, 43, 0.24), 0 0 34px rgba(217, 20, 43, 0.38) !important;
        }
        html[data-special-theme="csm-makima"] .board-frame::before,
        html[data-special-theme="csm-makima"] .board-frame::after {
          content: ''; position: absolute; left: 0; right: 0; height: 5px;
          background: repeating-linear-gradient(90deg, #d9142b 0px, #d9142b 12px, #f5b82e 12px, #f5b82e 15px, #0b0407 15px, #0b0407 20px);
          background-size: 40px 5px; animation: nervHazardScroll 1.8s linear infinite; pointer-events: none;
        }
        html[data-special-theme="csm-makima"] .board-frame::before { top: 0; }
        html[data-special-theme="csm-makima"] .board-frame::after { bottom: 0; }
        html[data-special-theme="csm-makima"] canvas#board { border: 2px solid #d9142b !important; box-shadow: 0 0 22px rgba(217, 20, 43, 0.35); }
        html[data-special-theme="csm-makima"] .status-banner { background: rgba(18, 6, 9, 0.96) !important; border: 1.5px solid #f5b82e !important; color: #fff2dc !important; text-shadow: 0 0 8px rgba(245, 184, 46, 0.5); }
        html[data-special-theme="csm-makima"] .status-banner.check {
          background: linear-gradient(90deg, rgba(190, 14, 36, 0.65), rgba(36, 6, 12, 0.96), rgba(190, 14, 36, 0.65)) !important;
          color: #fff6d6 !important; border: 2px solid #ffcf40 !important;
          animation: nervAlertPulse 0.9s ease-in-out infinite;
        }
        html[data-special-theme="csm-makima"] .status-banner.win { border-color: #ffcf40 !important; color: #fff2a6 !important; box-shadow: 0 0 18px rgba(245, 184, 46, 0.55); }
        html[data-special-theme="csm-makima"] .center-hub { background: radial-gradient(circle at center, rgba(217, 20, 43, 0.14) 0%, rgba(10, 4, 6, 0.96) 75%) !important; border: 2px solid #f5b82e !important; box-shadow: inset 0 0 24px rgba(217, 20, 43, 0.22) !important; }
        html[data-special-theme="csm-makima"] .die { background: #120508 !important; color: #ffcf40 !important; border: 2px solid #f5b82e !important; box-shadow: inset 0 0 12px rgba(217, 20, 43, 0.3), 0 0 12px rgba(245, 184, 46, 0.4) !important; }
        html[data-special-theme="csm-makima"] .die.double { color: #ffffff !important; border-color: #ff2640 !important; box-shadow: 0 0 18px rgba(255, 38, 64, 0.9) !important; }
        html[data-special-theme="csm-makima"] .player-row { border: 1.5px solid rgba(245, 184, 46, 0.42) !important; background: rgba(16, 6, 9, 0.92) !important; }
        html[data-special-theme="csm-makima"] .player-row.active { border-color: #ffcf40 !important; background: linear-gradient(90deg, rgba(217, 20, 43, 0.34) 0%, rgba(20, 6, 10, 0.95) 100%) !important; }
        html[data-special-theme="csm-makima"] .move-list, html[data-special-theme="csm-makima"] .event-log, html[data-special-theme="csm-makima"] .captured-row, html[data-special-theme="csm-makima"] .hub-turn, html[data-special-theme="csm-makima"] .hub-msg { background: rgba(12, 4, 7, 0.94) !important; border: 1.5px solid rgba(217, 20, 43, 0.5) !important; }
        html[data-special-theme="csm-makima"] .skin-card, html[data-special-theme="csm-makima"] .slot-card { border: 1.5px solid rgba(245, 184, 46, 0.45) !important; }
        html[data-special-theme="csm-makima"] .skin-card.equipped, html[data-special-theme="csm-makima"] .slot-card.active { border-color: #ffcf40 !important; box-shadow: 0 0 16px rgba(245, 184, 46, 0.72) !important; }
        html[data-special-theme="csm-makima"] .mate-box { border: 2px solid #ffcf40 !important; box-shadow: inset 0 0 36px rgba(217, 20, 43, 0.32), 0 0 48px rgba(245, 184, 46, 0.48) !important; }

        /* =========================================================
           SPECIAL MODE 3: CHAINSAW MAN — REZE (BOMB DEVIL)
           ========================================================= */
        html[data-special-theme="csm-reze"] .nerv-crt {
          background: radial-gradient(ellipse at center, transparent 52%, rgba(86, 20, 128, 0.28) 100%);
        }
        html[data-special-theme="csm-reze"] .nerv-scan-beam {
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, rgba(185, 107, 255, 0.5) 20%, rgba(255, 61, 138, 0.85) 50%, rgba(77, 232, 255, 0.65) 80%, transparent 100%);
          box-shadow: 0 0 16px rgba(255, 61, 138, 0.65);
          animation: nervScanDrop 4.4s linear infinite;
        }
        html[data-special-theme="csm-reze"] .nerv-top-bar {
          background: rgba(10, 7, 22, 0.94); border-bottom: 2px solid #ff3d8a; box-shadow: 0 2px 20px rgba(255, 61, 138, 0.42);
        }
        html[data-special-theme="csm-reze"] .nerv-hazard {
          background: repeating-linear-gradient(90deg, #1b0f38 0px, #b96bff 12px, #ff3d8a 24px, #ffaa2b 32px, #4de8ff 42px, #1b0f38 64px);
          background-size: 64px 6px; animation: rezeFuseFlow 1.1s linear infinite;
        }
        html[data-special-theme="csm-reze"] #nervHudChrome.alert .nerv-top-bar {
          border-bottom-color: #ffaa2b; box-shadow: 0 2px 28px rgba(255, 130, 24, 0.85);
        }
        html[data-special-theme="csm-reze"] #nervHudChrome.alert .nerv-hazard {
          background: repeating-linear-gradient(-45deg, #ff3d8a 0px, #ff3d8a 8px, #ffaa2b 8px, #ffaa2b 16px);
          background-size: 22.6px 22.6px; animation: nervHazardScroll 0.38s linear infinite;
        }
        html[data-special-theme="csm-reze"] .nerv-telemetry { color: #e2b8ff; }
        html[data-special-theme="csm-reze"] .nerv-led { border-radius: 50%; background: #ffaa2b; box-shadow: 0 0 10px #ffaa2b, 0 0 18px #ff3d8a; }
        html[data-special-theme="csm-reze"] .nerv-status-pill { background: rgba(255, 61, 138, 0.22); border-color: #ff3d8a; color: #ffe0f0; }
        html[data-special-theme="csm-reze"] #nervHudChrome.alert .nerv-status-pill { background: rgba(255, 130, 24, 0.55); border-color: #fff08a; color: #ffffff; animation: nervBlink 0.38s steps(1) infinite; }
        html[data-special-theme="csm-reze"] .nerv-sync { color: #4de8ff; }
        html[data-special-theme="csm-reze"] .nerv-bat { color: #ffaa2b; }
        html[data-special-theme="csm-reze"] .nerv-bot-bar { background: rgba(10, 7, 22, 0.94); border-top: 2px solid #b96bff; color: #d6b3ff; }
        html[data-special-theme="csm-reze"] .nerv-core { border: 1px solid #c77dff; color: #ffe8a6; background: rgba(185, 107, 255, 0.2); animation: rezeSparkPulse 1.8s ease-in-out infinite; }
        html[data-special-theme="csm-reze"] .nerv-corner { border-color: rgba(255, 61, 138, 0.8); }

        html[data-special-theme="csm-reze"] .pixel-box {
          background: linear-gradient(180deg, rgba(22, 14, 42, 0.94) 0%, rgba(10, 7, 22, 0.96) 100%) !important;
          border: 2px solid #b96bff !important;
          box-shadow: inset 0 0 0 1px rgba(255, 61, 138, 0.35), inset 0 0 24px rgba(185, 107, 255, 0.14), 0 0 22px rgba(255, 61, 138, 0.28) !important;
          position: relative;
        }
        html[data-special-theme="csm-reze"] .header { border-top: 3px solid #ff3d8a !important; }
        html[data-special-theme="csm-reze"] .title { color: #f5d6ff !important; letter-spacing: 2.5px !important; text-shadow: 0 0 14px rgba(255, 61, 138, 0.92), 2px 2px 0 #090414 !important; }
        html[data-special-theme="csm-reze"] .title::before { content: 'BOOM // '; color: #ffaa2b; text-shadow: 0 0 12px rgba(255, 170, 43, 0.95); }
        html[data-special-theme="csm-reze"] .subtitle { color: #4de8ff !important; letter-spacing: 0.7px; }
        html[data-special-theme="csm-reze"] .card-title { color: #ffaa2b !important; border-bottom: 1px solid rgba(255, 61, 138, 0.55) !important; letter-spacing: 1.5px !important; }
        html[data-special-theme="csm-reze"] .card-title::before { content: '✦ '; color: #ff3d8a; }
        html[data-special-theme="csm-reze"] button,
        html[data-special-theme="csm-reze"] .theme-select,
        html[data-special-theme="csm-reze"] .nav-btn {
          background-color: #160e2e !important;
          background-image: linear-gradient(180deg, #26164a 0%, #110a24 100%) !important;
          color: #f7efff !important; border: 1.5px solid #b96bff !important;
          box-shadow: inset 0 0 10px rgba(255, 61, 138, 0.18), 0 0 10px rgba(185, 107, 255, 0.24) !important;
          clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
          transition: background 0.12s, box-shadow 0.12s, color 0.12s;
        }
        html[data-special-theme="csm-reze"] select.theme-select { color-scheme: dark; background: #160e2e !important; }
        html[data-special-theme="csm-reze"] select.theme-select option { background-color: #160e2e !important; color: #f7efff !important; }
        html[data-special-theme="csm-reze"] select.theme-select optgroup { background-color: #0b071a !important; color: #ffaa2b !important; font-weight: bold; }
        html[data-special-theme="csm-reze"] button:hover,
        html[data-special-theme="csm-reze"] .theme-select:hover,
        html[data-special-theme="csm-reze"] .nav-btn:hover {
          background-color: #3d1857 !important; background-image: linear-gradient(180deg, #541d6b 0%, #260f42 100%) !important;
          color: #ffffff !important; border-color: #ff3d8a !important;
          box-shadow: inset 0 0 14px rgba(255, 61, 138, 0.42), 0 0 16px rgba(255, 61, 138, 0.65) !important;
        }
        html[data-special-theme="csm-reze"] select.theme-select:hover { background: #3d1857 !important; }
        html[data-special-theme="csm-reze"] button.active {
          background: linear-gradient(180deg, #e02b7b 0%, #7a145c 100%) !important;
          color: #fff6fa !important; border-color: #ffaa2b !important;
          box-shadow: inset 0 0 12px rgba(255, 224, 140, 0.45), 0 0 18px rgba(255, 61, 138, 0.85) !important;
        }
        html[data-special-theme="csm-reze"] .board-frame {
          background: #0d081f !important; border: 2px solid #ff3d8a !important; padding: 16px 14px !important;
          box-shadow: inset 0 0 28px rgba(185, 107, 255, 0.22), 0 0 36px rgba(255, 61, 138, 0.36) !important;
        }
        html[data-special-theme="csm-reze"] .board-frame::before,
        html[data-special-theme="csm-reze"] .board-frame::after {
          content: ''; position: absolute; left: 0; right: 0; height: 5px;
          background: repeating-linear-gradient(90deg, #1b0f38 0px, #b96bff 12px, #ff3d8a 24px, #ffaa2b 32px, #4de8ff 42px, #1b0f38 64px);
          background-size: 64px 5px; animation: rezeFuseFlow 1.2s linear infinite; pointer-events: none;
        }
        html[data-special-theme="csm-reze"] .board-frame::before { top: 0; }
        html[data-special-theme="csm-reze"] .board-frame::after { bottom: 0; }
        html[data-special-theme="csm-reze"] canvas#board { border: 2px solid #b96bff !important; box-shadow: 0 0 24px rgba(185, 107, 255, 0.35); }
        html[data-special-theme="csm-reze"] .status-banner { background: rgba(16, 10, 34, 0.96) !important; border: 1.5px solid #b96bff !important; color: #f7efff !important; text-shadow: 0 0 8px rgba(185, 107, 255, 0.6); }
        html[data-special-theme="csm-reze"] .status-banner.check {
          background: repeating-linear-gradient(-45deg, rgba(255, 61, 138, 0.45) 0px, rgba(255, 61, 138, 0.45) 10px, rgba(255, 170, 43, 0.30) 10px, rgba(255, 170, 43, 0.30) 20px) !important;
          background-size: 28.28px 28.28px; color: #ffffff !important; border: 2px solid #ffaa2b !important;
          animation: nervHazardScroll 0.55s linear infinite, rezeSparkPulse 0.7s ease-in-out infinite;
        }
        html[data-special-theme="csm-reze"] .status-banner.win { border-color: #4de8ff !important; color: #b8f6ff !important; box-shadow: 0 0 18px rgba(77, 232, 255, 0.55); }
        html[data-special-theme="csm-reze"] .center-hub { background: radial-gradient(circle at center, rgba(255, 61, 138, 0.13) 0%, rgba(10, 7, 22, 0.96) 75%) !important; border: 2px solid #b96bff !important; box-shadow: inset 0 0 24px rgba(185, 107, 255, 0.22) !important; }
        html[data-special-theme="csm-reze"] .die { background: #120a26 !important; color: #ffaa2b !important; border: 2px solid #ff3d8a !important; box-shadow: inset 0 0 12px rgba(255, 61, 138, 0.28), 0 0 12px rgba(255, 61, 138, 0.45) !important; text-shadow: 0 0 10px rgba(255, 170, 43, 0.85); }
        html[data-special-theme="csm-reze"] .die.double { color: #4de8ff !important; border-color: #4de8ff !important; box-shadow: 0 0 18px rgba(77, 232, 255, 0.9) !important; }
        html[data-special-theme="csm-reze"] .player-row { border: 1.5px solid rgba(185, 107, 255, 0.48) !important; background: rgba(16, 10, 32, 0.92) !important; }
        html[data-special-theme="csm-reze"] .player-row.active { border-color: #ff3d8a !important; background: linear-gradient(90deg, rgba(255, 61, 138, 0.30) 0%, rgba(22, 12, 42, 0.95) 100%) !important; }
        html[data-special-theme="csm-reze"] .move-list, html[data-special-theme="csm-reze"] .event-log, html[data-special-theme="csm-reze"] .captured-row, html[data-special-theme="csm-reze"] .hub-turn, html[data-special-theme="csm-reze"] .hub-msg { background: rgba(12, 8, 26, 0.94) !important; border: 1.5px solid rgba(185, 107, 255, 0.45) !important; }
        html[data-special-theme="csm-reze"] .skin-card, html[data-special-theme="csm-reze"] .slot-card { clip-path: none !important; border: 1.5px solid rgba(185, 107, 255, 0.5) !important; }
        html[data-special-theme="csm-reze"] .skin-card.equipped, html[data-special-theme="csm-reze"] .slot-card.active { border-color: #ffaa2b !important; box-shadow: 0 0 16px rgba(255, 61, 138, 0.78) !important; }
        html[data-special-theme="csm-reze"] .mate-box { border: 2px solid #ff3d8a !important; box-shadow: inset 0 0 36px rgba(185, 107, 255, 0.30), 0 0 48px rgba(255, 61, 138, 0.55) !important; }

        /* =========================================================
           SPECIAL MODE 4: VIOLET EVERGARDEN (AUTO MEMORIES DOLL)
           ========================================================= */
        html[data-special-theme="violet-leiden"] .nerv-crt {
          background: radial-gradient(ellipse at center, transparent 55%, rgba(8, 22, 38, 0.34) 100%);
        }
        html[data-special-theme="violet-leiden"] .nerv-scan-beam {
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, rgba(242, 203, 109, 0.38) 24%, rgba(75, 232, 184, 0.72) 50%, rgba(242, 203, 109, 0.38) 76%, transparent 100%);
          box-shadow: 0 0 14px rgba(75, 232, 184, 0.45);
          animation: nervScanDrop 7.5s linear infinite;
        }
        html[data-special-theme="violet-leiden"] .nerv-top-bar {
          background: rgba(11, 22, 38, 0.94); border-bottom: 2px solid #f0c96e; box-shadow: 0 2px 18px rgba(75, 232, 184, 0.28);
        }
        html[data-special-theme="violet-leiden"] .nerv-hazard {
          background: repeating-linear-gradient(90deg, #132842 0px, #f0c96e 16px, #4be8b8 28px, #fff4d2 34px, #132842 56px);
          background-size: 56px 6px; animation: rezeFuseFlow 2.6s linear infinite;
        }
        html[data-special-theme="violet-leiden"] #nervHudChrome.alert .nerv-top-bar {
          border-bottom-color: #e0485e; box-shadow: 0 2px 24px rgba(224, 72, 94, 0.72);
        }
        html[data-special-theme="violet-leiden"] #nervHudChrome.alert .nerv-hazard {
          background: repeating-linear-gradient(-45deg, #e0485e 0px, #e0485e 10px, #f5d278 10px, #f5d278 16px, #132842 16px, #132842 26px);
          background-size: 36.7px 36.7px; animation: nervHazardScroll 0.65s linear infinite;
        }
        html[data-special-theme="violet-leiden"] .nerv-telemetry { color: #f5d278; }
        html[data-special-theme="violet-leiden"] .nerv-led {
          width: 9px; height: 9px; border-radius: 2px; transform: rotate(45deg);
          background: radial-gradient(circle, #e8fff8 15%, #4be8b8 55%, #198c72 100%);
          border: 1px solid #f5d278; box-shadow: 0 0 10px #4be8b8; animation: violetBroochGlow 2.4s ease-in-out infinite;
        }
        html[data-special-theme="violet-leiden"] .nerv-status-pill { background: rgba(75, 232, 184, 0.16); border-color: #4be8b8; color: #e0fff6; }
        html[data-special-theme="violet-leiden"] #nervHudChrome.alert .nerv-status-pill { background: rgba(224, 72, 94, 0.5); border-color: #f5d278; color: #ffffff; animation: nervBlink 0.55s steps(1) infinite; }
        html[data-special-theme="violet-leiden"] .nerv-sync { color: #fcf6e6; }
        html[data-special-theme="violet-leiden"] .nerv-bat { color: #4be8b8; }
        html[data-special-theme="violet-leiden"] .nerv-bot-bar { background: rgba(11, 22, 38, 0.94); border-top: 2px solid #f0c96e; color: #d8e8ec; }
        html[data-special-theme="violet-leiden"] .nerv-core { border: 1px solid #f0c96e; color: #e0fff6; background: rgba(26, 78, 84, 0.34); animation: violetBroochGlow 2.6s ease-in-out infinite; }
        html[data-special-theme="violet-leiden"] .nerv-corner { border-color: rgba(240, 201, 110, 0.85); }

        html[data-special-theme="violet-leiden"] .pixel-box {
          background: linear-gradient(180deg, rgba(18, 34, 56, 0.94) 0%, rgba(10, 20, 36, 0.96) 100%) !important;
          border: 2px solid #f0c96e !important;
          box-shadow: inset 0 0 0 2px rgba(75, 232, 184, 0.24), inset 0 0 26px rgba(75, 232, 184, 0.09), 0 0 22px rgba(75, 232, 184, 0.22) !important;
          position: relative;
        }
        html[data-special-theme="violet-leiden"] .header { border-top: 3px solid #4be8b8 !important; }
        html[data-special-theme="violet-leiden"] .title { color: #f7da88 !important; letter-spacing: 2.6px !important; text-shadow: 0 0 12px rgba(242, 203, 109, 0.65), 2px 2px 0 #07101c !important; }
        html[data-special-theme="violet-leiden"] .title::before { content: 'CH POSTAL // '; color: #4be8b8; text-shadow: 0 0 12px rgba(75, 232, 184, 0.85); }
        html[data-special-theme="violet-leiden"] .subtitle { color: #b8dce0 !important; letter-spacing: 0.7px; }
        html[data-special-theme="violet-leiden"] .card-title { color: #f5d278 !important; border-bottom: 1px solid rgba(240, 201, 110, 0.55) !important; letter-spacing: 1.5px !important; }
        html[data-special-theme="violet-leiden"] .card-title::before { content: '◈ '; color: #4be8b8; }
        html[data-special-theme="violet-leiden"] button,
        html[data-special-theme="violet-leiden"] .theme-select,
        html[data-special-theme="violet-leiden"] .nav-btn {
          background-color: #12243b !important;
          background-image: linear-gradient(180deg, #1d3654 0%, #0e1e33 100%) !important;
          color: #fcf6e6 !important; border: 1.5px solid #e6be63 !important;
          box-shadow: inset 0 0 10px rgba(75, 232, 184, 0.14), 0 0 9px rgba(75, 232, 184, 0.16) !important;
          transition: background 0.12s, box-shadow 0.12s, color 0.12s;
        }
        html[data-special-theme="violet-leiden"] select.theme-select { color-scheme: dark; background: #12243b !important; }
        html[data-special-theme="violet-leiden"] select.theme-select option { background-color: #12243b !important; color: #fcf6e6 !important; }
        html[data-special-theme="violet-leiden"] select.theme-select optgroup { background-color: #091322 !important; color: #f5d278 !important; font-weight: bold; }
        html[data-special-theme="violet-leiden"] button:hover,
        html[data-special-theme="violet-leiden"] .theme-select:hover,
        html[data-special-theme="violet-leiden"] .nav-btn:hover {
          background-color: #1b4754 !important; background-image: linear-gradient(180deg, #255c69 0%, #143245 100%) !important;
          color: #ffffff !important; border-color: #4be8b8 !important;
          box-shadow: inset 0 0 14px rgba(75, 232, 184, 0.35), 0 0 16px rgba(75, 232, 184, 0.55) !important;
        }
        html[data-special-theme="violet-leiden"] select.theme-select:hover { background: #1b4754 !important; }
        html[data-special-theme="violet-leiden"] button.active {
          background: linear-gradient(180deg, #258775 0%, #14474f 100%) !important;
          color: #ffffff !important; border-color: #f5d278 !important;
          box-shadow: inset 0 0 12px rgba(245, 210, 120, 0.45), 0 0 16px rgba(75, 232, 184, 0.72) !important;
        }
        html[data-special-theme="violet-leiden"] .board-frame {
          background: #0e1d30 !important; border: 2px solid #f0c96e !important; padding: 16px 14px !important;
          box-shadow: inset 0 0 28px rgba(75, 232, 184, 0.16), 0 0 34px rgba(240, 201, 110, 0.26) !important;
        }
        html[data-special-theme="violet-leiden"] .board-frame::before,
        html[data-special-theme="violet-leiden"] .board-frame::after {
          content: ''; position: absolute; left: 0; right: 0; height: 5px;
          background: repeating-linear-gradient(90deg, #132842 0px, #f0c96e 14px, #4be8b8 24px, #fff4d2 30px, #132842 48px);
          background-size: 48px 5px; animation: rezeFuseFlow 2.6s linear infinite; pointer-events: none;
        }
        html[data-special-theme="violet-leiden"] .board-frame::before { top: 0; }
        html[data-special-theme="violet-leiden"] .board-frame::after { bottom: 0; }
        html[data-special-theme="violet-leiden"] canvas#board { border: 2px solid #f0c96e !important; box-shadow: 0 0 22px rgba(75, 232, 184, 0.25); }
        html[data-special-theme="violet-leiden"] .status-banner { background: rgba(12, 24, 40, 0.95) !important; border: 1.5px solid #f0c96e !important; color: #fcf6e6 !important; text-shadow: 0 0 8px rgba(75, 232, 184, 0.45); }
        html[data-special-theme="violet-leiden"] .status-banner.check {
          background: linear-gradient(90deg, rgba(196, 46, 70, 0.58), rgba(22, 18, 36, 0.95), rgba(196, 46, 70, 0.58)) !important;
          color: #fff6e6 !important; border: 2px solid #f5d278 !important;
          animation: nervAlertPulse 1.0s ease-in-out infinite;
        }
        html[data-special-theme="violet-leiden"] .status-banner.win { border-color: #4be8b8 !important; color: #d6fff2 !important; box-shadow: 0 0 18px rgba(75, 232, 184, 0.55); }
        html[data-special-theme="violet-leiden"] .center-hub { background: radial-gradient(circle at center, rgba(75, 232, 184, 0.12) 0%, rgba(11, 22, 38, 0.95) 75%) !important; border: 2px solid #f0c96e !important; box-shadow: inset 0 0 24px rgba(75, 232, 184, 0.16) !important; }
        html[data-special-theme="violet-leiden"] .die { background: #102138 !important; color: #f5d278 !important; border: 2px solid #f0c96e !important; box-shadow: inset 0 0 12px rgba(75, 232, 184, 0.22), 0 0 12px rgba(240, 201, 110, 0.35) !important; text-shadow: 0 0 8px rgba(245, 210, 120, 0.75); }
        html[data-special-theme="violet-leiden"] .die.double { color: #e0fff6 !important; border-color: #4be8b8 !important; box-shadow: 0 0 18px rgba(75, 232, 184, 0.9) !important; }
        html[data-special-theme="violet-leiden"] .player-row { border: 1.5px solid rgba(240, 201, 110, 0.45) !important; background: rgba(13, 25, 42, 0.92) !important; }
        html[data-special-theme="violet-leiden"] .player-row.active { border-color: #4be8b8 !important; background: linear-gradient(90deg, rgba(38, 125, 112, 0.34) 0%, rgba(15, 28, 46, 0.95) 100%) !important; }
        html[data-special-theme="violet-leiden"] .move-list, html[data-special-theme="violet-leiden"] .event-log, html[data-special-theme="violet-leiden"] .captured-row, html[data-special-theme="violet-leiden"] .hub-turn, html[data-special-theme="violet-leiden"] .hub-msg { background: rgba(10, 20, 34, 0.94) !important; border: 1.5px solid rgba(240, 201, 110, 0.42) !important; }
        html[data-special-theme="violet-leiden"] .skin-card, html[data-special-theme="violet-leiden"] .slot-card { border: 1.5px solid rgba(240, 201, 110, 0.48) !important; }
        html[data-special-theme="violet-leiden"] .skin-card.equipped, html[data-special-theme="violet-leiden"] .slot-card.active { border-color: #4be8b8 !important; box-shadow: 0 0 16px rgba(75, 232, 184, 0.72) !important; }
        html[data-special-theme="violet-leiden"] .mate-box { border: 2px solid #f0c96e !important; box-shadow: inset 0 0 36px rgba(75, 232, 184, 0.24), 0 0 48px rgba(240, 201, 110, 0.42) !important; }

        /* =========================================================
           SPECIAL MODE 5: DARLING IN THE FRANXX — ZERO TWO (002)
           ========================================================= */
        html[data-special-theme="franxx-mistilteinn"] .nerv-crt {
          background: radial-gradient(ellipse at center, transparent 52%, rgba(110, 10, 44, 0.30) 100%);
        }
        html[data-special-theme="franxx-mistilteinn"] .nerv-scan-beam {
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, rgba(255, 71, 126, 0.55) 24%, rgba(92, 238, 255, 0.80) 50%, rgba(255, 133, 179, 0.55) 76%, transparent 100%);
          box-shadow: 0 0 16px rgba(255, 71, 126, 0.55);
          animation: nervScanDrop 5.6s linear infinite;
        }
        html[data-special-theme="franxx-mistilteinn"] .nerv-top-bar {
          background: rgba(16, 4, 11, 0.95); border-bottom: 2px solid #ff477e; box-shadow: 0 2px 20px rgba(255, 71, 126, 0.42);
        }
        html[data-special-theme="franxx-mistilteinn"] .nerv-hazard {
          background: repeating-linear-gradient(90deg, #1f0612 0px, #ff2b5e 14px, #ff9ec2 28px, #5ceeff 42px, #1f0612 64px);
          background-size: 64px 6px; animation: rezeFuseFlow 1.5s linear infinite;
        }
        html[data-special-theme="franxx-mistilteinn"] #nervHudChrome.alert .nerv-top-bar {
          border-bottom-color: #ff2248; box-shadow: 0 2px 28px rgba(255, 34, 72, 0.88);
        }
        html[data-special-theme="franxx-mistilteinn"] #nervHudChrome.alert .nerv-hazard {
          background: repeating-linear-gradient(-45deg, #ff2248 0px, #ff2248 10px, #ffd466 10px, #ffd466 16px, #140308 16px, #140308 26px);
          background-size: 36.7px 36.7px; animation: nervHazardScroll 0.45s linear infinite;
        }
        html[data-special-theme="franxx-mistilteinn"] .nerv-telemetry { color: #ffb8d4; }
        html[data-special-theme="franxx-mistilteinn"] .nerv-led {
          width: 8px; height: 8px; border-radius: 50%;
          background: radial-gradient(circle, #ffffff 15%, #ff2b5e 65%, #8f0c2e 100%);
          box-shadow: 0 0 10px #ff2b5e, 0 0 16px #ff85b3;
        }
        html[data-special-theme="franxx-mistilteinn"] .nerv-status-pill { background: rgba(255, 71, 126, 0.22); border-color: #ff85b3; color: #fff0f6; }
        html[data-special-theme="franxx-mistilteinn"] #nervHudChrome.alert .nerv-status-pill { background: rgba(255, 34, 72, 0.62); border-color: #ffd466; color: #ffffff; animation: nervBlink 0.42s steps(1) infinite; }
        html[data-special-theme="franxx-mistilteinn"] .nerv-sync { color: #5ceeff; }
        html[data-special-theme="franxx-mistilteinn"] .nerv-bat { color: #ff6e9e; }
        html[data-special-theme="franxx-mistilteinn"] .nerv-bot-bar { background: rgba(16, 4, 11, 0.95); border-top: 2px solid #ff477e; color: #f0a8c4; }
        html[data-special-theme="franxx-mistilteinn"] .nerv-core { border: 1px solid #ff6e9e; color: #ffe3ee; background: rgba(230, 30, 77, 0.22); animation: nervMagiPulse 2.1s ease-in-out infinite; }
        html[data-special-theme="franxx-mistilteinn"] .nerv-core:nth-child(3) { border-color: #5ceeff; color: #d6fbff; background: rgba(92, 238, 255, 0.16); }
        html[data-special-theme="franxx-mistilteinn"] .nerv-corner { border-color: rgba(255, 110, 158, 0.85); }

        html[data-special-theme="franxx-mistilteinn"] .pixel-box {
          background: linear-gradient(180deg, rgba(28, 8, 19, 0.94) 0%, rgba(13, 4, 9, 0.96) 100%) !important;
          border: 2px solid #ff477e !important;
          box-shadow: inset 0 0 0 1px rgba(255, 160, 196, 0.28), inset 0 0 26px rgba(255, 43, 94, 0.14), 0 0 22px rgba(255, 71, 126, 0.30) !important;
          position: relative;
        }
        html[data-special-theme="franxx-mistilteinn"] .header { border-top: 3px solid #5ceeff !important; }
        html[data-special-theme="franxx-mistilteinn"] .title { color: #ffb8d4 !important; letter-spacing: 2.6px !important; text-shadow: 0 0 14px rgba(255, 43, 94, 0.9), 2px 2px 0 #0a0206 !important; }
        html[data-special-theme="franxx-mistilteinn"] .title::before { content: 'CODE:002 // '; color: #5ceeff; text-shadow: 0 0 12px rgba(92, 238, 255, 0.9); }
        html[data-special-theme="franxx-mistilteinn"] .subtitle { color: #ff85b3 !important; letter-spacing: 0.7px; }
        html[data-special-theme="franxx-mistilteinn"] .card-title { color: #ffb3cf !important; border-bottom: 1px solid rgba(255, 71, 126, 0.58) !important; letter-spacing: 1.5px !important; }
        html[data-special-theme="franxx-mistilteinn"] .card-title::before { content: '♦ '; color: #ff2b5e; }
        html[data-special-theme="franxx-mistilteinn"] button,
        html[data-special-theme="franxx-mistilteinn"] .theme-select,
        html[data-special-theme="franxx-mistilteinn"] .nav-btn {
          background-color: #210714 !important;
          background-image: linear-gradient(180deg, #360c21 0%, #17040d 100%) !important;
          color: #fff0f6 !important; border: 1.5px solid #ff477e !important;
          box-shadow: inset 0 0 10px rgba(255, 71, 126, 0.18), 0 0 10px rgba(255, 71, 126, 0.24) !important;
          clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
          transition: background 0.12s, box-shadow 0.12s, color 0.12s;
        }
        html[data-special-theme="franxx-mistilteinn"] select.theme-select { color-scheme: dark; background: #210714 !important; }
        html[data-special-theme="franxx-mistilteinn"] select.theme-select option { background-color: #210714 !important; color: #fff0f6 !important; }
        html[data-special-theme="franxx-mistilteinn"] select.theme-select optgroup { background-color: #11030a !important; color: #ff85b3 !important; font-weight: bold; }
        html[data-special-theme="franxx-mistilteinn"] button:hover,
        html[data-special-theme="franxx-mistilteinn"] .theme-select:hover,
        html[data-special-theme="franxx-mistilteinn"] .nav-btn:hover {
          background-color: #4f122d !important; background-image: linear-gradient(180deg, #6e183e 0%, #30081a 100%) !important;
          color: #ffffff !important; border-color: #5ceeff !important;
          box-shadow: inset 0 0 14px rgba(255, 133, 179, 0.42), 0 0 16px rgba(255, 71, 126, 0.65) !important;
        }
        html[data-special-theme="franxx-mistilteinn"] select.theme-select:hover { background: #4f122d !important; }
        html[data-special-theme="franxx-mistilteinn"] button.active {
          background: linear-gradient(180deg, #e0245e 0%, #7d0c33 100%) !important;
          color: #ffffff !important; border-color: #ffb8d4 !important;
          box-shadow: inset 0 0 12px rgba(255, 220, 235, 0.45), 0 0 18px rgba(255, 43, 94, 0.85) !important;
        }
        html[data-special-theme="franxx-mistilteinn"] .board-frame {
          background: #14050c !important; border: 2px solid #ff477e !important; padding: 16px 14px !important;
          box-shadow: inset 0 0 28px rgba(255, 71, 126, 0.22), 0 0 36px rgba(255, 71, 126, 0.36) !important;
        }
        html[data-special-theme="franxx-mistilteinn"] .board-frame::before,
        html[data-special-theme="franxx-mistilteinn"] .board-frame::after {
          content: ''; position: absolute; left: 0; right: 0; height: 5px;
          background: repeating-linear-gradient(90deg, #1f0612 0px, #ff2b5e 14px, #ff9ec2 28px, #5ceeff 42px, #1f0612 64px);
          background-size: 64px 5px; animation: rezeFuseFlow 1.5s linear infinite; pointer-events: none;
        }
        html[data-special-theme="franxx-mistilteinn"] .board-frame::before { top: 0; }
        html[data-special-theme="franxx-mistilteinn"] .board-frame::after { bottom: 0; }
        html[data-special-theme="franxx-mistilteinn"] canvas#board { border: 2px solid #ff6e9e !important; box-shadow: 0 0 24px rgba(255, 71, 126, 0.32); }
        html[data-special-theme="franxx-mistilteinn"] .status-banner { background: rgba(20, 5, 13, 0.96) !important; border: 1.5px solid #ff477e !important; color: #fff0f6 !important; text-shadow: 0 0 8px rgba(255, 71, 126, 0.6); }
        html[data-special-theme="franxx-mistilteinn"] .status-banner.check {
          background: repeating-linear-gradient(-45deg, rgba(255, 34, 72, 0.48) 0px, rgba(255, 34, 72, 0.48) 10px, rgba(255, 212, 102, 0.22) 10px, rgba(255, 212, 102, 0.22) 20px) !important;
          background-size: 28.28px 28.28px; color: #ffffff !important; border: 2px solid #ffd466 !important;
          animation: nervHazardScroll 0.55s linear infinite, nervAlertPulse 0.8s ease-in-out infinite;
        }
        html[data-special-theme="franxx-mistilteinn"] .status-banner.win { border-color: #5ceeff !important; color: #d6fbff !important; box-shadow: 0 0 18px rgba(92, 238, 255, 0.6); }
        html[data-special-theme="franxx-mistilteinn"] .center-hub { background: radial-gradient(circle at center, rgba(255, 71, 126, 0.14) 0%, rgba(14, 4, 10, 0.96) 75%) !important; border: 2px solid #ff477e !important; box-shadow: inset 0 0 24px rgba(255, 71, 126, 0.22) !important; }
        html[data-special-theme="franxx-mistilteinn"] .die { background: #1a0610 !important; color: #ffb8d4 !important; border: 2px solid #ff477e !important; box-shadow: inset 0 0 12px rgba(255, 71, 126, 0.30), 0 0 12px rgba(255, 71, 126, 0.45) !important; text-shadow: 0 0 10px rgba(255, 71, 126, 0.85); }
        html[data-special-theme="franxx-mistilteinn"] .die.double { color: #5ceeff !important; border-color: #5ceeff !important; box-shadow: 0 0 18px rgba(92, 238, 255, 0.92) !important; }
        html[data-special-theme="franxx-mistilteinn"] .player-row { border: 1.5px solid rgba(255, 110, 158, 0.48) !important; background: rgba(20, 6, 13, 0.92) !important; }
        html[data-special-theme="franxx-mistilteinn"] .player-row.active { border-color: #ff6e9e !important; background: linear-gradient(90deg, rgba(230, 30, 77, 0.34) 0%, rgba(24, 7, 16, 0.95) 100%) !important; }
        html[data-special-theme="franxx-mistilteinn"] .move-list, html[data-special-theme="franxx-mistilteinn"] .event-log, html[data-special-theme="franxx-mistilteinn"] .captured-row, html[data-special-theme="franxx-mistilteinn"] .hub-turn, html[data-special-theme="franxx-mistilteinn"] .hub-msg { background: rgba(15, 4, 10, 0.94) !important; border: 1.5px solid rgba(255, 71, 126, 0.45) !important; }
        html[data-special-theme="franxx-mistilteinn"] .skin-card, html[data-special-theme="franxx-mistilteinn"] .slot-card { clip-path: none !important; border: 1.5px solid rgba(255, 110, 158, 0.52) !important; }
        html[data-special-theme="franxx-mistilteinn"] .skin-card.equipped, html[data-special-theme="franxx-mistilteinn"] .slot-card.active { border-color: #5ceeff !important; box-shadow: 0 0 16px rgba(255, 71, 126, 0.78) !important; }
        html[data-special-theme="franxx-mistilteinn"] .mate-box { border: 2px solid #ff477e !important; box-shadow: inset 0 0 36px rgba(255, 43, 94, 0.28), 0 0 48px rgba(255, 71, 126, 0.55) !important; }

        /* =========================================================
           SPECIAL MODE 6: DEMON SLAYER — BUTTERFLY MANSION
           ========================================================= */
        html[data-special-theme="slayer-wisteria"] .nerv-crt {
          background: radial-gradient(ellipse at center, transparent 54%, rgba(44, 18, 86, 0.34) 100%);
        }
        html[data-special-theme="slayer-wisteria"] .nerv-scan-beam {
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, rgba(192, 132, 252, 0.45) 22%, rgba(94, 234, 212, 0.82) 50%, rgba(255, 133, 179, 0.52) 78%, transparent 100%);
          box-shadow: 0 0 16px rgba(192, 132, 252, 0.58);
          animation: nervScanDrop 6.8s linear infinite;
        }
        html[data-special-theme="slayer-wisteria"] .nerv-top-bar {
          background: rgba(11, 7, 24, 0.94); border-bottom: 2px solid #c084fc; box-shadow: 0 2px 20px rgba(192, 132, 252, 0.36);
        }
        html[data-special-theme="slayer-wisteria"] .nerv-hazard {
          background: repeating-linear-gradient(90deg, #1b1038 0px, #a855f7 14px, #5eead4 28px, #ff85b3 42px, #ffe899 52px, #1b1038 64px);
          background-size: 64px 6px; animation: rezeFuseFlow 2.2s linear infinite;
        }
        html[data-special-theme="slayer-wisteria"] #nervHudChrome.alert .nerv-top-bar {
          border-bottom-color: #ff5c94; box-shadow: 0 2px 26px rgba(255, 92, 148, 0.82);
        }
        html[data-special-theme="slayer-wisteria"] #nervHudChrome.alert .nerv-hazard {
          background: repeating-linear-gradient(-45deg, #ff5c94 0px, #ff5c94 10px, #c084fc 10px, #c084fc 16px, #120826 16px, #120826 26px);
          background-size: 36.7px 36.7px; animation: nervHazardScroll 0.55s linear infinite;
        }
        html[data-special-theme="slayer-wisteria"] .nerv-telemetry { color: #e9c8ff; }
        html[data-special-theme="slayer-wisteria"] .nerv-led {
          width: 9px; height: 9px; border-radius: 50%;
          background: radial-gradient(circle, #ffffff 15%, #5eead4 55%, #7c3aed 100%);
          box-shadow: 0 0 10px #5eead4, 0 0 14px #c084fc; animation: violetBroochGlow 2.2s ease-in-out infinite;
        }
        html[data-special-theme="slayer-wisteria"] .nerv-status-pill { background: rgba(192, 132, 252, 0.18); border-color: #5eead4; color: #eefcff; }
        html[data-special-theme="slayer-wisteria"] #nervHudChrome.alert .nerv-status-pill { background: rgba(255, 92, 148, 0.55); border-color: #ffe899; color: #ffffff; animation: nervBlink 0.48s steps(1) infinite; }
        html[data-special-theme="slayer-wisteria"] .nerv-sync { color: #5eead4; }
        html[data-special-theme="slayer-wisteria"] .nerv-bat { color: #ff9ec2; }
        html[data-special-theme="slayer-wisteria"] .nerv-bot-bar { background: rgba(11, 7, 24, 0.94); border-top: 2px solid #c084fc; color: #d6c2f5; }
        html[data-special-theme="slayer-wisteria"] .nerv-core { border: 1px solid #c084fc; color: #f5e6ff; background: rgba(124, 58, 237, 0.22); animation: violetBroochGlow 2.4s ease-in-out infinite; }
        html[data-special-theme="slayer-wisteria"] .nerv-core:nth-child(2) { border-color: #ff85b3; color: #ffe6f0; background: rgba(255, 133, 179, 0.16); }
        html[data-special-theme="slayer-wisteria"] .nerv-core:nth-child(3) { border-color: #5eead4; color: #dcfff9; background: rgba(94, 234, 212, 0.16); }
        html[data-special-theme="slayer-wisteria"] .nerv-corner { border-color: rgba(192, 132, 252, 0.85); }

        html[data-special-theme="slayer-wisteria"] .pixel-box {
          background: linear-gradient(180deg, rgba(25, 16, 48, 0.94) 0%, rgba(12, 7, 26, 0.96) 100%) !important;
          border: 2px solid #c084fc !important;
          box-shadow: inset 0 0 0 1px rgba(94, 234, 212, 0.28), inset 0 0 26px rgba(192, 132, 252, 0.13), 0 0 22px rgba(192, 132, 252, 0.26) !important;
          position: relative;
        }
        html[data-special-theme="slayer-wisteria"] .header { border-top: 3px solid #5eead4 !important; }
        html[data-special-theme="slayer-wisteria"] .title { color: #f2dbff !important; letter-spacing: 2.4px !important; text-shadow: 0 0 14px rgba(192, 132, 252, 0.85), 2px 2px 0 #080412 !important; }
        html[data-special-theme="slayer-wisteria"] .title::before { content: 'BUTTERFLY // '; color: #5eead4; text-shadow: 0 0 12px rgba(94, 234, 212, 0.9); }
        html[data-special-theme="slayer-wisteria"] .subtitle { color: #d8b8ff !important; letter-spacing: 0.7px; }
        html[data-special-theme="slayer-wisteria"] .card-title { color: #e9c8ff !important; border-bottom: 1px solid rgba(192, 132, 252, 0.52) !important; letter-spacing: 1.5px !important; }
        html[data-special-theme="slayer-wisteria"] .card-title::before { content: '❀ '; color: #5eead4; }
        html[data-special-theme="slayer-wisteria"] button,
        html[data-special-theme="slayer-wisteria"] .theme-select,
        html[data-special-theme="slayer-wisteria"] .nav-btn {
          background-color: #191033 !important;
          background-image: linear-gradient(180deg, #2b1a54 0%, #140c29 100%) !important;
          color: #f8f2ff !important; border: 1.5px solid #c084fc !important;
          box-shadow: inset 0 0 10px rgba(94, 234, 212, 0.14), 0 0 10px rgba(192, 132, 252, 0.20) !important;
          transition: background 0.12s, box-shadow 0.12s, color 0.12s;
        }
        html[data-special-theme="slayer-wisteria"] select.theme-select { color-scheme: dark; background: #191033 !important; }
        html[data-special-theme="slayer-wisteria"] select.theme-select option { background-color: #191033 !important; color: #f8f2ff !important; }
        html[data-special-theme="slayer-wisteria"] select.theme-select optgroup { background-color: #0e081f !important; color: #5eead4 !important; font-weight: bold; }
        html[data-special-theme="slayer-wisteria"] button:hover,
        html[data-special-theme="slayer-wisteria"] .theme-select:hover,
        html[data-special-theme="slayer-wisteria"] .nav-btn:hover {
          background-color: #3a226e !important; background-image: linear-gradient(180deg, #4e2d8f 0%, #24164a 100%) !important;
          color: #ffffff !important; border-color: #5eead4 !important;
          box-shadow: inset 0 0 14px rgba(94, 234, 212, 0.36), 0 0 16px rgba(192, 132, 252, 0.62) !important;
        }
        html[data-special-theme="slayer-wisteria"] select.theme-select:hover { background: #3a226e !important; }
        html[data-special-theme="slayer-wisteria"] button.active {
          background: linear-gradient(180deg, #7c3eb8 0%, #2d4c69 100%) !important;
          color: #ffffff !important; border-color: #5eead4 !important;
          box-shadow: inset 0 0 12px rgba(220, 255, 250, 0.42), 0 0 18px rgba(192, 132, 252, 0.78) !important;
        }
        html[data-special-theme="slayer-wisteria"] .board-frame {
          background: #120b26 !important; border: 2px solid #c084fc !important; padding: 16px 14px !important;
          box-shadow: inset 0 0 28px rgba(192, 132, 252, 0.20), 0 0 34px rgba(94, 234, 212, 0.26) !important;
        }
        html[data-special-theme="slayer-wisteria"] .board-frame::before,
        html[data-special-theme="slayer-wisteria"] .board-frame::after {
          content: ''; position: absolute; left: 0; right: 0; height: 5px;
          background: repeating-linear-gradient(90deg, #1b1038 0px, #a855f7 14px, #5eead4 28px, #ff85b3 42px, #ffe899 52px, #1b1038 64px);
          background-size: 64px 5px; animation: rezeFuseFlow 2.2s linear infinite; pointer-events: none;
        }
        html[data-special-theme="slayer-wisteria"] .board-frame::before { top: 0; }
        html[data-special-theme="slayer-wisteria"] .board-frame::after { bottom: 0; }
        html[data-special-theme="slayer-wisteria"] canvas#board { border: 2px solid #5eead4 !important; box-shadow: 0 0 24px rgba(192, 132, 252, 0.32); }
        html[data-special-theme="slayer-wisteria"] .status-banner { background: rgba(16, 10, 34, 0.96) !important; border: 1.5px solid #c084fc !important; color: #f8f2ff !important; text-shadow: 0 0 8px rgba(192, 132, 252, 0.55); }
        html[data-special-theme="slayer-wisteria"] .status-banner.check {
          background: linear-gradient(90deg, rgba(196, 42, 104, 0.58), rgba(24, 12, 42, 0.96), rgba(196, 42, 104, 0.58)) !important;
          color: #fff6fa !important; border: 2px solid #ffe899 !important;
          animation: nervAlertPulse 0.95s ease-in-out infinite;
        }
        html[data-special-theme="slayer-wisteria"] .status-banner.win { border-color: #5eead4 !important; color: #dcfff9 !important; box-shadow: 0 0 18px rgba(94, 234, 212, 0.55); }
        html[data-special-theme="slayer-wisteria"] .center-hub { background: radial-gradient(circle at center, rgba(192, 132, 252, 0.14) 0%, rgba(12, 7, 26, 0.96) 75%) !important; border: 2px solid #c084fc !important; box-shadow: inset 0 0 24px rgba(94, 234, 212, 0.18) !important; }
        html[data-special-theme="slayer-wisteria"] .die { background: #140c2b !important; color: #e9c8ff !important; border: 2px solid #c084fc !important; box-shadow: inset 0 0 12px rgba(192, 132, 252, 0.26), 0 0 12px rgba(94, 234, 212, 0.35) !important; }
        html[data-special-theme="slayer-wisteria"] .die.double { color: #dcfff9 !important; border-color: #5eead4 !important; box-shadow: 0 0 18px rgba(94, 234, 212, 0.9) !important; }
        html[data-special-theme="slayer-wisteria"] .player-row { border: 1.5px solid rgba(192, 132, 252, 0.45) !important; background: rgba(16, 10, 34, 0.92) !important; }
        html[data-special-theme="slayer-wisteria"] .player-row.active { border-color: #5eead4 !important; background: linear-gradient(90deg, rgba(124, 58, 237, 0.34) 0%, rgba(20, 12, 42, 0.95) 100%) !important; }
        html[data-special-theme="slayer-wisteria"] .move-list, html[data-special-theme="slayer-wisteria"] .event-log, html[data-special-theme="slayer-wisteria"] .captured-row, html[data-special-theme="slayer-wisteria"] .hub-turn, html[data-special-theme="slayer-wisteria"] .hub-msg { background: rgba(12, 7, 26, 0.94) !important; border: 1.5px solid rgba(192, 132, 252, 0.45) !important; }
        html[data-special-theme="slayer-wisteria"] .skin-card, html[data-special-theme="slayer-wisteria"] .slot-card { border: 1.5px solid rgba(192, 132, 252, 0.48) !important; }
        html[data-special-theme="slayer-wisteria"] .skin-card.equipped, html[data-special-theme="slayer-wisteria"] .slot-card.active { border-color: #5eead4 !important; box-shadow: 0 0 16px rgba(94, 234, 212, 0.72) !important; }
        html[data-special-theme="slayer-wisteria"] .mate-box { border: 2px solid #c084fc !important; box-shadow: inset 0 0 36px rgba(192, 132, 252, 0.28), 0 0 48px rgba(94, 234, 212, 0.45) !important; }

        /* =========================================================
           SPECIAL MODE 7: GUNDAM IBO — BARBATOS (ALAYA-VIJNANA HUD)
           ========================================================= */
        html[data-special-theme="gundam-mars"] .nerv-crt {
          background: repeating-linear-gradient(0deg, rgba(255, 184, 28, 0.04) 0px, rgba(255, 184, 28, 0.04) 1px, transparent 1px, transparent 3px);
        }
        html[data-special-theme="gundam-mars"] .nerv-scan-beam {
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, rgba(255, 36, 50, 0.55) 22%, rgba(255, 184, 28, 0.88) 50%, rgba(56, 242, 184, 0.55) 78%, transparent 100%);
          box-shadow: 0 0 16px rgba(255, 36, 50, 0.72);
          animation: nervScanDrop 4.2s linear infinite;
        }
        html[data-special-theme="gundam-mars"] .nerv-top-bar {
          background: rgba(11, 5, 6, 0.96); border-bottom: 2px solid #ffb81c; box-shadow: 0 2px 20px rgba(255, 36, 50, 0.44);
        }
        html[data-special-theme="gundam-mars"] .nerv-hazard {
          background: repeating-linear-gradient(-45deg, #ffb81c 0px, #ffb81c 8px, #120708 8px, #120708 15px, #ff2432 15px, #ff2432 20px, #120708 20px, #120708 26px);
          background-size: 36.7px 36.7px; animation: nervHazardScroll 1.1s linear infinite;
        }
        html[data-special-theme="gundam-mars"] #nervHudChrome.alert .nerv-top-bar {
          border-bottom-color: #ff2432; box-shadow: 0 2px 28px rgba(255, 36, 50, 0.95);
        }
        html[data-special-theme="gundam-mars"] #nervHudChrome.alert .nerv-hazard {
          background: repeating-linear-gradient(-45deg, #ff2432 0px, #ff2432 10px, #ffb81c 10px, #ffb81c 16px, #090304 16px, #090304 24px);
          background-size: 34px 34px; animation: nervHazardScroll 0.36s linear infinite;
        }
        html[data-special-theme="gundam-mars"] .nerv-telemetry { color: #ffca3a; }
        html[data-special-theme="gundam-mars"] .nerv-led {
          width: 10px; height: 6px; border-radius: 1px;
          background: #ff2432; box-shadow: 0 0 12px #ff2432, 0 0 20px #ffb81c;
        }
        html[data-special-theme="gundam-mars"] .nerv-status-pill { background: rgba(255, 36, 50, 0.22); border-color: #ffb81c; color: #fff5d6; }
        html[data-special-theme="gundam-mars"] #nervHudChrome.alert .nerv-status-pill { background: rgba(255, 36, 50, 0.68); border-color: #ffea78; color: #ffffff; animation: nervBlink 0.36s steps(1) infinite; }
        html[data-special-theme="gundam-mars"] .nerv-sync { color: #38f2b8; }
        html[data-special-theme="gundam-mars"] .nerv-bat { color: #ff3848; }
        html[data-special-theme="gundam-mars"] .nerv-bot-bar { background: rgba(11, 5, 6, 0.96); border-top: 2px solid #ff2432; color: #e8b896; }
        html[data-special-theme="gundam-mars"] .nerv-core { border: 1px solid #ffb81c; color: #fff0bd; background: rgba(255, 184, 28, 0.16); animation: makimaEyePulse 2.0s ease-in-out infinite; }
        html[data-special-theme="gundam-mars"] .nerv-core:nth-child(3) { border-color: #ff2432; color: #ffd6da; background: rgba(255, 36, 50, 0.24); }
        html[data-special-theme="gundam-mars"] .nerv-corner { border-color: rgba(255, 184, 28, 0.88); }

        html[data-special-theme="gundam-mars"] .pixel-box {
          background: linear-gradient(180deg, rgba(24, 12, 12, 0.95) 0%, rgba(11, 5, 6, 0.97) 100%) !important;
          border: 2px solid #ffb81c !important;
          box-shadow: inset 0 0 0 1px rgba(255, 36, 50, 0.38), inset 0 0 26px rgba(255, 36, 50, 0.14), 0 0 22px rgba(255, 36, 50, 0.30) !important;
          position: relative;
        }
        html[data-special-theme="gundam-mars"] .header { border-top: 3px solid #ff2432 !important; }
        html[data-special-theme="gundam-mars"] .title { color: #ffca3a !important; letter-spacing: 2.6px !important; text-shadow: 0 0 14px rgba(255, 184, 28, 0.78), 2px 2px 0 #050202 !important; }
        html[data-special-theme="gundam-mars"] .title::before { content: 'ALAYA-VIJNANA // '; color: #ff2432; text-shadow: 0 0 12px rgba(255, 36, 50, 0.95); }
        html[data-special-theme="gundam-mars"] .subtitle { color: #38f2b8 !important; letter-spacing: 0.8px; text-transform: uppercase; }
        html[data-special-theme="gundam-mars"] .card-title { color: #ffca3a !important; border-bottom: 1px solid rgba(255, 36, 50, 0.62) !important; letter-spacing: 1.6px !important; }
        html[data-special-theme="gundam-mars"] .card-title::before { content: '⬡ '; color: #ff2432; }
        html[data-special-theme="gundam-mars"] button,
        html[data-special-theme="gundam-mars"] .theme-select,
        html[data-special-theme="gundam-mars"] .nav-btn {
          background-color: #180b0b !important;
          background-image: linear-gradient(180deg, #2b1312 0%, #120707 100%) !important;
          color: #fff4e6 !important; border: 1.5px solid #ffb81c !important;
          box-shadow: inset 0 0 10px rgba(255, 36, 50, 0.18), 0 0 9px rgba(255, 184, 28, 0.22) !important;
          clip-path: polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px);
          transition: background 0.12s, box-shadow 0.12s, color 0.12s;
        }
        html[data-special-theme="gundam-mars"] select.theme-select { color-scheme: dark; background: #180b0b !important; }
        html[data-special-theme="gundam-mars"] select.theme-select option { background-color: #180b0b !important; color: #fff4e6 !important; }
        html[data-special-theme="gundam-mars"] select.theme-select optgroup { background-color: #0d0505 !important; color: #ffca3a !important; font-weight: bold; }
        html[data-special-theme="gundam-mars"] button:hover,
        html[data-special-theme="gundam-mars"] .theme-select:hover,
        html[data-special-theme="gundam-mars"] .nav-btn:hover {
          background-color: #451416 !important; background-image: linear-gradient(180deg, #631b1d 0%, #2b0c0d 100%) !important;
          color: #ffffff !important; border-color: #ff2432 !important;
          box-shadow: inset 0 0 14px rgba(255, 184, 28, 0.42), 0 0 16px rgba(255, 36, 50, 0.72) !important;
        }
        html[data-special-theme="gundam-mars"] select.theme-select:hover { background: #451416 !important; }
        html[data-special-theme="gundam-mars"] button.active {
          background: linear-gradient(180deg, #cf1e28 0%, #660d12 100%) !important;
          color: #fff8e0 !important; border-color: #ffca3a !important;
          box-shadow: inset 0 0 12px rgba(255, 224, 120, 0.48), 0 0 18px rgba(255, 36, 50, 0.88) !important;
        }
        html[data-special-theme="gundam-mars"] .board-frame {
          background: #100606 !important; border: 2px solid #ffb81c !important; padding: 16px 14px !important;
          box-shadow: inset 0 0 28px rgba(255, 36, 50, 0.24), 0 0 36px rgba(255, 36, 50, 0.36) !important;
        }
        html[data-special-theme="gundam-mars"] .board-frame::before,
        html[data-special-theme="gundam-mars"] .board-frame::after {
          content: ''; position: absolute; left: 0; right: 0; height: 5px;
          background: repeating-linear-gradient(-45deg, #ffb81c 0px, #ffb81c 8px, #120708 8px, #120708 14px, #ff2432 14px, #ff2432 20px, #120708 20px, #120708 26px);
          background-size: 36.7px 36.7px; animation: nervHazardScroll 1.2s linear infinite; pointer-events: none;
        }
        html[data-special-theme="gundam-mars"] .board-frame::before { top: 0; }
        html[data-special-theme="gundam-mars"] .board-frame::after { bottom: 0; }
        html[data-special-theme="gundam-mars"] canvas#board { border: 2px solid #ff2432 !important; box-shadow: 0 0 24px rgba(255, 36, 50, 0.36); }
        html[data-special-theme="gundam-mars"] .status-banner { background: rgba(18, 8, 8, 0.96) !important; border: 1.5px solid #ffb81c !important; color: #fff4e6 !important; text-shadow: 0 0 8px rgba(255, 184, 28, 0.55); }
        html[data-special-theme="gundam-mars"] .status-banner.check {
          background: repeating-linear-gradient(-45deg, rgba(255, 36, 50, 0.52) 0px, rgba(255, 36, 50, 0.52) 10px, rgba(255, 184, 28, 0.26) 10px, rgba(255, 184, 28, 0.26) 20px) !important;
          background-size: 28.28px 28.28px; color: #ffffff !important; border: 2px solid #ffca3a !important;
          animation: nervHazardScroll 0.5s linear infinite, nervAlertPulse 0.78s ease-in-out infinite;
        }
        html[data-special-theme="gundam-mars"] .status-banner.win { border-color: #38f2b8 !important; color: #d6fff2 !important; box-shadow: 0 0 18px rgba(56, 242, 184, 0.58); }
        html[data-special-theme="gundam-mars"] .center-hub { background: radial-gradient(circle at center, rgba(255, 36, 50, 0.14) 0%, rgba(12, 5, 6, 0.96) 75%) !important; border: 2px solid #ffb81c !important; box-shadow: inset 0 0 24px rgba(255, 36, 50, 0.22) !important; }
        html[data-special-theme="gundam-mars"] .die { background: #140808 !important; color: #ffca3a !important; border: 2px solid #ffb81c !important; box-shadow: inset 0 0 12px rgba(255, 36, 50, 0.30), 0 0 12px rgba(255, 184, 28, 0.42) !important; text-shadow: 0 0 10px rgba(255, 184, 28, 0.85); }
        html[data-special-theme="gundam-mars"] .die.double { color: #38f2b8 !important; border-color: #38f2b8 !important; box-shadow: 0 0 18px rgba(56, 242, 184, 0.9) !important; }
        html[data-special-theme="gundam-mars"] .player-row { border: 1.5px solid rgba(255, 184, 28, 0.48) !important; background: rgba(18, 8, 8, 0.92) !important; }
        html[data-special-theme="gundam-mars"] .player-row.active { border-color: #ff2432 !important; background: linear-gradient(90deg, rgba(255, 36, 50, 0.32) 0%, rgba(22, 9, 9, 0.95) 100%) !important; }
        html[data-special-theme="gundam-mars"] .move-list, html[data-special-theme="gundam-mars"] .event-log, html[data-special-theme="gundam-mars"] .captured-row, html[data-special-theme="gundam-mars"] .hub-turn, html[data-special-theme="gundam-mars"] .hub-msg { background: rgba(13, 6, 6, 0.94) !important; border: 1.5px solid rgba(255, 184, 28, 0.45) !important; }
        html[data-special-theme="gundam-mars"] .skin-card, html[data-special-theme="gundam-mars"] .slot-card { clip-path: none !important; border: 1.5px solid rgba(255, 184, 28, 0.48) !important; }
        html[data-special-theme="gundam-mars"] .skin-card.equipped, html[data-special-theme="gundam-mars"] .slot-card.active { border-color: #ff2432 !important; box-shadow: 0 0 16px rgba(255, 184, 28, 0.78) !important; }
        html[data-special-theme="gundam-mars"] .mate-box { border: 2px solid #ffb81c !important; box-shadow: inset 0 0 36px rgba(255, 36, 50, 0.32), 0 0 48px rgba(255, 184, 28, 0.52) !important; }

        @media (max-width: 680px) {
          .nerv-hide-sm { display: none !important; }
        }
        @media (max-width: 560px) {
          html[data-special-theme] body {
            padding-top: calc(40px + env(safe-area-inset-top, 0px)) !important;
            padding-bottom: calc(30px + env(safe-area-inset-bottom, 0px)) !important;
          }
          html[data-special-theme] .board-frame { padding: 10px 6px !important; }
          .nerv-telemetry { font-size: 9px; padding: 2px 8px; gap: 6px; letter-spacing: 0.6px; }
          .nerv-tel-group { gap: 6px; min-width: 0; }
          #nervOrgText { overflow: hidden; text-overflow: ellipsis; max-width: 44vw; }
          .nerv-status-pill { padding: 1px 5px; font-size: 8.5px; overflow: hidden; text-overflow: ellipsis; max-width: 45vw; }
          .nerv-bot-bar { justify-content: center; padding: 2px 8px calc(2px + env(safe-area-inset-bottom, 0px)); font-size: 9px; }
          #nervBotText { display: none; }
          .nerv-corner { width: 14px; height: 14px; }
          .nerv-corner.tl, .nerv-corner.tr { top: calc(28px + env(safe-area-inset-top, 0px)); }
          .nerv-corner.bl, .nerv-corner.br { bottom: calc(22px + env(safe-area-inset-bottom, 0px)); }
        }
        html.board-fullscreen[data-special-theme] .nerv-top-bar,
        html.board-fullscreen[data-special-theme] .nerv-bot-bar { display: none !important; }
        html.board-fullscreen[data-special-theme] .nerv-corner.tl,
        html.board-fullscreen[data-special-theme] .nerv-corner.tr { top: max(8px, env(safe-area-inset-top, 0px)); }
        html.board-fullscreen[data-special-theme] .nerv-corner.bl,
        html.board-fullscreen[data-special-theme] .nerv-corner.br { bottom: max(8px, env(safe-area-inset-bottom, 0px)); }
        html.board-fullscreen[data-special-theme] body {
          padding: calc(48px + env(safe-area-inset-top, 0px)) max(8px, env(safe-area-inset-right, 0px)) max(8px, env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px)) !important;
        }
        html.board-fullscreen[data-special-theme] .board-frame { padding: 10px 8px !important; }
        @media (max-width: 640px) {
          html.board-fullscreen[data-special-theme] body {
            padding: calc(46px + env(safe-area-inset-top, 0px)) max(4px, env(safe-area-inset-right, 0px)) max(6px, env(safe-area-inset-bottom, 0px)) max(4px, env(safe-area-inset-left, 0px)) !important;
          }
          html.board-fullscreen[data-special-theme] .board-frame { padding: 8px 4px !important; }
        }
      `;
      document.head.appendChild(style);
      specialStyleInjected = true;
    }

    if (!specialHudEl && document.body) {
      specialHudEl = document.createElement('div');
      specialHudEl.id = 'nervHudChrome';
      specialHudEl.setAttribute('aria-hidden', 'true');
      specialHudEl.innerHTML = `
        <div class="nerv-crt"></div>
        <div class="nerv-scan-beam"></div>
        <div class="nerv-corner tl"></div>
        <div class="nerv-corner tr"></div>
        <div class="nerv-corner bl"></div>
        <div class="nerv-corner br"></div>
        <div class="nerv-top-bar">
          <div class="nerv-hazard"></div>
          <div class="nerv-telemetry">
            <div class="nerv-tel-group">
              <span class="nerv-led"></span>
              <span id="nervOrgText">NERV CENTRAL DOGMA // GEOFRONT</span>
              <span class="nerv-status-pill" id="nervStatusPill">STATUS: NORMAL</span>
            </div>
            <div class="nerv-tel-group nerv-hide-sm">
              <span class="nerv-sync" id="nervSyncText">SYNC RATIO: 98.4%</span>
              <span class="nerv-bat" id="nervBatText">INTERNAL: 04:59</span>
            </div>
          </div>
        </div>
        <div class="nerv-bot-bar">
          <span id="nervBotText">EVA-01 TACTICAL INTERFACE // GOD'S IN HIS HEAVEN</span>
          <div class="nerv-magi-cores" id="nervCoresWrap">
            <span class="nerv-core">MELCHIOR-1</span>
            <span class="nerv-core">BALTHASAR-2</span>
            <span class="nerv-core">CASPER-3</span>
          </div>
        </div>
      `;
      document.body.appendChild(specialHudEl);
    }
  }

  function updateNervTelemetryDom() {
    if (!specialHudEl) return;
    specialHudEl.classList.toggle('alert', !!nervAlertState.active);
    const orgEl = document.getElementById('nervOrgText');
    const pill = document.getElementById('nervStatusPill');
    const syncEl = document.getElementById('nervSyncText');
    const batEl = document.getElementById('nervBatText');
    const botEl = document.getElementById('nervBotText');
    const coresEl = document.getElementById('nervCoresWrap');

    if (activeSpecialId === 'csm-makima') {
      if (orgEl) orgEl.textContent = 'PUBLIC SAFETY // SPECIAL DIVISION 4';
      if (pill) pill.textContent = nervAlertState.active
        ? (nervAlertState.message || 'OBEY // BANG! TARGET LOCKED')
        : 'CONTRACT: CONTROL DEVIL // OBEY';
      if (syncEl) {
        const dom = nervAlertState.active ? '∞ OVERRIDE' : '100.0%';
        syncEl.textContent = `DOMINANCE: ${dom}`;
      }
      if (batEl) batEl.textContent = nervAlertState.active ? 'COMMAND: BANG!' : 'CHAINS: ACTIVE';
      if (botEl) botEl.textContent = 'MAKIMA // ALL PIECES ARE UNDER MY CONTROL';
      if (coresEl) {
        coresEl.innerHTML = '<span class="nerv-core">◉ CHAIN-01</span><span class="nerv-core">◉ OBEY</span><span class="nerv-core">◉ BANG</span>';
      }
    } else if (activeSpecialId === 'csm-reze') {
      if (orgEl) orgEl.textContent = 'BOMB DEVIL // MIDNIGHT FIREWORKS';
      if (pill) pill.textContent = nervAlertState.active
        ? (nervAlertState.message || 'PIN PULLED // DETONATION IMMINENT!')
        : 'FUSE: ARMED // BOOM READY';
      if (syncEl) {
        const charge = nervAlertState.active ? '999% MAX' : `${(96 + ((Math.sin(Date.now() / 420) + 1) * 1.9)).toFixed(1)}%`;
        syncEl.textContent = `BLAST CHARGE: ${charge}`;
      }
      if (batEl) batEl.textContent = nervAlertState.active ? 'DETONATING: 00:00!' : `FUSE: 00:0${rezeFuseSec}`;
      if (botEl) botEl.textContent = 'REZE // CAFE CROSSROADS — WANNA RUN AWAY? BOOM!';
      if (coresEl) {
        coresEl.innerHTML = '<span class="nerv-core">✦ FUSE</span><span class="nerv-core">✦ SPARK</span><span class="nerv-core">✦ BOOM</span>';
      }
    } else if (activeSpecialId === 'violet-leiden') {
      if (orgEl) orgEl.textContent = 'CH POSTAL CO. // AUTO MEMORIES DOLL';
      if (pill) pill.textContent = nervAlertState.active
        ? (nervAlertState.message || '✉ URGENT DISPATCH // KING IN DANGER!')
        : 'LETTER STATUS: COMPOSING FEELINGS';
      if (syncEl) syncEl.textContent = `WORDS TYPED: ${violetWords.toLocaleString()}`;
      if (batEl) batEl.textContent = nervAlertState.active ? 'SEAL: URGENT WAX' : 'BROOCH: "I LOVE YOU"';
      if (botEl) botEl.textContent = 'VIOLET EVERGARDEN // "IF IT IS YOUR WISH, I WILL TRAVEL ANYWHERE."';
      if (coresEl) {
        coresEl.innerHTML = '<span class="nerv-core">✉ CH POSTAL</span><span class="nerv-core">◈ EMERALD</span><span class="nerv-core">✦ LEIDEN</span>';
      }
    } else if (activeSpecialId === 'franxx-mistilteinn') {
      if (orgEl) orgEl.textContent = 'STRELIZIA // CODE: 002 × 016';
      if (pill) pill.textContent = nervAlertState.active
        ? (nervAlertState.message || '⚠ STAMPEDE MODE // KLAXOSAUR AWAKENED!')
        : 'PARTNER LINK: SYNCED — "DARLING!"';
      if (syncEl) {
        const rate = nervAlertState.active ? 'STAMPEDE MAX!' : `${(98.2 + ((Math.sin(Date.now() / 500) + 1) * 0.85)).toFixed(1)}%`;
        syncEl.textContent = `SYNC RATE: ${rate}`;
      }
      if (batEl) batEl.textContent = nervAlertState.active ? 'HORNS: OVERDRIVE' : 'JIAN WINGS: PAIRED';
      if (botEl) botEl.textContent = 'ZERO TWO // "FOUND YOU, MY DARLING." — THE BIRD THAT SHARES WINGS';
      if (coresEl) {
        coresEl.innerHTML = '<span class="nerv-core">♦ CODE:002</span><span class="nerv-core">✦ STRELIZIA</span><span class="nerv-core">♥ DARLING</span>';
      }
    } else if (activeSpecialId === 'slayer-wisteria') {
      if (orgEl) orgEl.textContent = 'DEMON SLAYER CORPS // BUTTERFLY MANSION';
      if (pill) pill.textContent = nervAlertState.active
        ? (nervAlertState.message || '⚠ UPPER MOON ALERT // TOTAL CONCENTRATION!')
        : 'INSECT BREATHING // WISTERIA WARD ACTIVE';
      if (syncEl) syncEl.textContent = nervAlertState.active ? 'BREATHING: BUTTERFLY DANCE!' : 'BREATHING: TOTAL CONCENTRATION';
      if (batEl) batEl.textContent = nervAlertState.active ? 'WISTERIA POISON: ARMED' : 'WISTERIA: FULL BLOOM';
      if (botEl) botEl.textContent = 'KOCHO SISTERS // "CAPRICE — BUTTERFLY DANCE OF THE MOONLIT MANSION"';
      if (coresEl) {
        coresEl.innerHTML = '<span class="nerv-core">❀ SHINOBU</span><span class="nerv-core">✿ KANAE</span><span class="nerv-core">✦ KANAO</span>';
      }
    } else if (activeSpecialId === 'gundam-mars') {
      if (orgEl) orgEl.textContent = 'TEKKADAN // ASW-G-08 BARBATOS LUPUS REX';
      if (pill) pill.textContent = nervAlertState.active
        ? (nervAlertState.message || '⚠ LIMITER RELEASED // ZERO-SAFETY OVERDRIVE!')
        : 'ALAYA-VIJNANA: SYNCED // AHAB TWIN ACTIVE';
      if (syncEl) {
        const hz = nervAlertState.active ? 'LIMITER OFF [MAX!]' : `${(298.4 + ((Math.sin(Date.now() / 460) + 1) * 1.9)).toFixed(1)} HZ`;
        syncEl.textContent = `AHAB WAVE: ${hz}`;
      }
      if (batEl) batEl.textContent = nervAlertState.active ? 'OPTICS: CRIMSON TRAIL' : 'TAIL BLADE: ARMED';
      if (botEl) botEl.textContent = 'MIKAZUKI AUGUS // "SHOW ME MORE, BARBATOS... DON\'T STOP!"';
      if (coresEl) {
        coresEl.innerHTML = '<span class="nerv-core">⬡ AHAB-01</span><span class="nerv-core">⬡ AHAB-02</span><span class="nerv-core">✦ TEKKADAN</span>';
      }
    } else {
      if (orgEl) orgEl.textContent = 'NERV CENTRAL DOGMA // GEOFRONT';
      if (pill) pill.textContent = nervAlertState.active
        ? (nervAlertState.message || 'WARNING: PATTERN BLUE!')
        : 'STATUS: NORMAL // STANDBY';
      if (syncEl) {
        const base = nervAlertState.active ? 142.0 : 97.6;
        const jitter = ((Math.sin(Date.now() / 650) + 1) * 1.1).toFixed(1);
        syncEl.textContent = `SYNC RATIO: ${(base + Number(jitter)).toFixed(1)}%`;
      }
      if (batEl) {
        const m = String(Math.floor(nervBatterySec / 60)).padStart(2, '0');
        const s = String(nervBatterySec % 60).padStart(2, '0');
        batEl.textContent = `INTERNAL: ${m}:${s}`;
      }
      if (botEl) botEl.textContent = "EVA-01 TACTICAL INTERFACE // GOD'S IN HIS HEAVEN";
      if (coresEl) {
        coresEl.innerHTML = '<span class="nerv-core">MELCHIOR-1</span><span class="nerv-core">BALTHASAR-2</span><span class="nerv-core">CASPER-3</span>';
      }
    }
  }

  function setSpecialAlert(active, message) {
    nervAlertState = { active: !!active, message: message || '' };
    updateNervTelemetryDom();
  }

  function syncNervMode(theme) {
    if (typeof document === 'undefined') return;
    const mode = getSpecialMode(theme);
    activeSpecialId = mode;
    document.documentElement.dataset.theme = theme ? theme.id : 'classic';
    if (mode) {
      ensureNervChrome();
      document.documentElement.dataset.specialTheme = mode;
      updateNervTelemetryDom();
      if (!specialTickTimer) {
        specialTickTimer = setInterval(() => {
          nervBatterySec = nervBatterySec > 1 ? nervBatterySec - 1 : 299;
          rezeFuseSec = rezeFuseSec > 1 ? rezeFuseSec - 1 : 9;
          violetWords = violetWords < 9999 ? violetWords + 3 : 1420;
          updateNervTelemetryDom();
        }, 1000);
      }
    } else {
      delete document.documentElement.dataset.specialTheme;
      nervAlertState = { active: false, message: '' };
      if (specialTickTimer) {
        clearInterval(specialTickTimer);
        specialTickTimer = null;
      }
    }
  }

  function applyThemeVars(theme) {
    if (typeof document === 'undefined') return;
    const rs = document.documentElement.style;
    const u = theme.ui, a = theme.aura;
    rs.setProperty('--bg', u.bg); rs.setProperty('--panel', u.panel); rs.setProperty('--panel-dark', u.panelDark);
    rs.setProperty('--border-light', u.borderLight); rs.setProperty('--border-dark', u.borderDark);
    rs.setProperty('--gold', u.gold); rs.setProperty('--cream', u.cream); rs.setProperty('--muted', u.muted);
    rs.setProperty('--btn-bg', u.btnBg); rs.setProperty('--btn-hover', u.btnHover);
    rs.setProperty('--frame', u.frame); rs.setProperty('--frame-hi', u.frameHi); rs.setProperty('--frame-sh', u.frameSh);
    rs.setProperty('--coord', u.coord);
    rs.setProperty('--aura-rgb', a.selectRgb); rs.setProperty('--aura-main', a.selectMain); rs.setProperty('--aura-hi', a.selectHi);
    rs.setProperty('--hover-color', a.hoverColor); rs.setProperty('--hover-rgb', a.hoverRgb);
    rs.setProperty('--card-active-top', a.cardTop); rs.setProperty('--card-active-bot', a.cardBot);
    rs.setProperty('--btn-active-top', a.btnTop); rs.setProperty('--btn-active-bot', a.btnBot); rs.setProperty('--btn-active-text', a.btnText);
    if (root && root.Chess16PWA && typeof root.Chess16PWA.syncThemeColor === 'function') {
      root.Chess16PWA.syncThemeColor(u.bg);
    } else {
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta && u.bg) themeMeta.setAttribute('content', u.bg);
    }
    syncNervMode(theme);
  }

  // Deterministic pseudo-random helper for crisp 16-bit ambient particles
  function hash(n) {
    const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return v - Math.floor(v);
  }

  // Shared 320x180 live animated 16-bit anime backdrop renderer (used by both Chess & Richman)
  function renderBackdropFrame(canvas, theme, sec) {
    const g = canvas.getContext('2d');
    g.imageSmoothingEnabled = false;
    const W = canvas.width, H = canvas.height;
    const px = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const bands = (cols) => { const step = H / cols.length; cols.forEach((c, i) => px(0, Math.floor(i * step), W, Math.ceil(step) + 1, c)); };
    const disc = (cx, cy, r, col) => {
      g.fillStyle = col;
      for (let dy = -r; dy <= r; dy++) {
        const dx = Math.floor(Math.sqrt(r * r - dy * dy));
        g.fillRect(Math.round(cx - dx), Math.round(cy + dy), dx * 2 + 1, 1);
      }
    };
    const hill = (baseY, amp, freq, phase, col) => {
      g.fillStyle = col;
      for (let x = 0; x < W; x += 2) {
        const y = Math.round(baseY - Math.sin(x * freq + phase) * amp - Math.cos(x * freq * 2.1) * (amp * 0.35));
        g.fillRect(x, y, 2, H - y);
      }
    };
    const drawPetals = (count, colA, colB, speedX, speedY) => {
      for (let i = 0; i < count; i++) {
        const bx = (hash(i) * W + sec * (speedX + hash(i + 5) * 10) + Math.sin(sec * 2 + i) * 6) % (W + 12) - 6;
        const by = (hash(i + 50) * H + sec * (speedY + hash(i + 9) * 8)) % (H + 10) - 5;
        px(bx, by, 2 + (i % 2), 1 + ((i + 1) % 2), i % 3 === 0 ? colA : colB);
      }
    };

    const s = theme.scene;

    if (s === 'franxx') {
      // ZERO TWO SPECIAL MODE: Mistilteinn Geodesic Sakura Dome, Giant Sakura Tree of Promise, Paired Red/Blue Jian Birds, Strelizia Neural Wave & Magma Sparks!
      bands(['#12050d', '#290b1d', '#4f1533', '#8a2650', '#cc567d', '#ffb8cc']);

      // 1. Mistilteinn Geodesic Dome Golden Arches curving across the sakura sky
      g.strokeStyle = 'rgba(255, 224, 184, 0.22)';
      g.lineWidth = 1;
      for (const rx of [88, 142, 198]) {
        g.beginPath();
        g.ellipse(W / 2, H + 10, rx, 158, 0, Math.PI, 0);
        g.stroke();
      }

      // 2. Dual Partner-Link Neural Sync Wave (Zero Two Crimson-Pink × Hiro Partner Azure) in upper sky!
      for (const [col, freq, spd, amp] of [
        ['rgba(255, 56, 118, 0.45)', 0.06, 3.2, nervAlertState.active ? 9 : 5],
        ['rgba(92, 238, 255, 0.42)', 0.06, -3.2, nervAlertState.active ? 9 : 5]
      ]) {
        g.strokeStyle = col;
        g.lineWidth = 1;
        g.beginPath();
        for (let x = 0; x <= W; x += 4) {
          const y = 30 + Math.sin(x * freq + sec * spd) * amp;
          if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.stroke();
      }

      // 3. Strelizia Crimson-Pink & Azure Resonance Rings behind the Tree of Promise
      for (let k = 0; k < 2; k++) {
        const p = (sec * (nervAlertState.active ? 0.65 : 0.32) + k * 0.5) % 1;
        const ringR = 16 + p * 74;
        g.strokeStyle = k === 0
          ? `rgba(255, 56, 112, ${((1 - p) * 0.55).toFixed(2)})`
          : `rgba(92, 238, 255, ${((1 - p) * 0.42).toFixed(2)})`;
        g.lineWidth = 1.5;
        g.beginPath();
        g.arc(W / 2, 102, ringR, 0, Math.PI * 2);
        g.stroke();
      }

      // 4. Paired Jian Birds (Red 002 & Blue 016 flying wing-to-wing across the sky!)
      for (let i = 0; i < 4; i++) {
        const bx = ((hash(i + 5) * W + sec * (15 + (i % 2) * 6)) % (W + 36)) - 18;
        const by = 38 + hash(i + 25) * 46 + Math.sin(sec * 2.8 + i) * 5;
        const flap = Math.floor(sec * 7 + i) % 2 === 0 ? -2 : 1;
        // Zero Two crimson-pink bird
        px(bx, by, 3, 2, '#ff3870');
        px(bx - 2, by + flap, 2, 1, '#ff9ec2');
        px(bx + 3, by + flap, 2, 1, '#ff9ec2');
        // Partner Hiro azure-blue bird flying right beside her!
        px(bx - 7, by + 3, 3, 2, '#47d4ff');
        px(bx - 9, by + 3 + flap, 2, 1, '#b8f5ff');
        px(bx - 4, by + 3 + flap, 2, 1, '#b8f5ff');
      }

      // 5. Rolling Mistilteinn hills + Boarding House Mansion silhouette on left
      hill(136, 10, 0.024, 0.8, '#4a152e');
      hill(152, 7, 0.035, 2.1, '#260817');
      px(24, 118, 48, 22, '#330d20'); px(30, 112, 36, 6, '#4d1430');
      for (let wx = 30; wx < 66; wx += 7) px(wx, 124, 4, 5, '#ffe0ec');

      // 6. CENTERPIECE LANDMARK: Giant Blooming Sakura Tree of Promise (ต้นซากุระแห่งคำสัญญา!)
      // Trunk & sweeping branches
      px(W / 2 - 5, 96, 10, 56, '#2b0b18');
      px(W / 2 - 16, 88, 14, 4, '#2b0b18');
      px(W / 2 + 3, 86, 15, 4, '#2b0b18');
      // Lush multi-tiered sakura blossoms glowing in the sunset
      for (const [cx, cy, r, c] of [
        [W / 2 - 22, 82, 20, '#e6497e'],
        [W / 2 + 22, 82, 20, '#e6497e'],
        [W / 2, 70, 26, '#ff7aa8'],
        [W / 2 - 14, 72, 17, '#ff9ec2'],
        [W / 2 + 16, 74, 16, '#ffb8d4'],
        [W / 2, 64, 15, '#ffd9e8'],
        [18, 78, 24, '#d93d72'],
        [302, 78, 26, '#d93d72'],
        [278, 66, 20, '#ff96ba']
      ]) {
        disc(cx, cy, r, c);
      }

      // 7. Swirling Sakura Petals + Rising Golden-Crimson Magma Energy & Partner Azure Sparks!
      drawPetals(52, '#fff2f7', '#ff8cb5', 14, 11);
      for (let i = 0; i < 22; i++) {
        const ex = hash(i + 91) * W;
        const ey = H - ((hash(i + 33) * H + sec * (18 + (i % 4) * 5)) % H);
        px(ex, ey, 2, 2, i % 4 === 0 ? '#5ceeff' : (i % 2 === 0 ? '#ffd466' : '#ff2b5e'));
      }

    } else if (s === 'violet') {
      // VIOLET EVERGARDEN SPECIAL MODE: Leiden Golden-Hour to Starlit Sky, CH Postal Clocktower, Ep.7 Lake & Parasol Ripples, Emerald Brooch Glow & Flying Wax-Sealed Letters!
      bands(['#0b182e', '#152d4f', '#254a6e', '#4c798c', '#ba9a76', '#f2cf94']);

      // 1. Twinkling evening stars in upper Leiden twilight sky
      for (let i = 0; i < 32; i++) {
        if (Math.sin(sec * 2.6 + i * 1.9) > -0.25) {
          px(hash(i) * W, hash(i + 40) * 58, i % 6 === 0 ? 2 : 1, 1, i % 3 === 0 ? '#fff5cc' : '#c8f5eb');
        }
      }

      // 2. Radiant Emerald Brooch Resonance & Golden Sun over the Leiden Horizon
      const sunX = 164, sunY = 90;
      disc(sunX, sunY, 26, 'rgba(255, 236, 178, 0.20)');
      disc(sunX, sunY, 14, 'rgba(255, 246, 206, 0.48)');
      disc(sunX, sunY, 8, '#fffaf0');
      // Soft pulsing concentric Emerald Brooch light-halos (turns warm rose-gold on Alert!)
      for (let k = 0; k < 2; k++) {
        const bp = (sec * 0.28 + k * 0.5) % 1;
        const br = 14 + bp * 68;
        g.strokeStyle = nervAlertState.active
          ? `rgba(224, 72, 94, ${((1 - bp) * 0.52).toFixed(2)})`
          : `rgba(75, 232, 184, ${((1 - bp) * 0.45).toFixed(2)})`;
        g.lineWidth = 1.2;
        g.beginPath();
        g.arc(sunX, sunY, br, 0, Math.PI * 2);
        g.stroke();
      }

      // 3. LEFT LANDMARK: CH Postal Company & Leiden Clocktower (หอนาฬิกาเมืองไลเดน)
      px(34, 58, 22, 66, '#142438'); // clocktower shaft
      px(30, 54, 30, 5, '#0d1929');  // cornice
      // Spire roof
      for (let r = 0; r < 14; r++) px(45 - Math.floor(r * 0.7), 40 + r, Math.floor(r * 1.4) + 1, 1, '#0d1929');
      // Illuminated golden clock face with gently moving hands
      disc(45, 72, 6, '#f5d278');
      disc(45, 72, 4, '#fff8dc');
      px(45, 69, 1, 4, '#142438');
      px(45, 72, Math.round(Math.cos(sec * 0.5) * 3) || 2, 1, '#142438');
      // CH Postal building & warm lantern windows
      px(4, 86, 32, 38, '#1a2e45');
      px(54, 92, 40, 32, '#182b40');
      px(6, 82, 30, 4, '#243e59');
      for (let wx = 10; wx < 32; wx += 8) px(wx, 94, 4, 6, '#ffe699');
      for (let wx = 60; wx < 88; wx += 9) px(wx, 100, 5, 7, '#ffdf85');

      // 4. RIGHT LANDMARK: European Mansard Mansions & Stone Canal Bridge
      px(236, 84, 78, 40, '#16283d');
      px(244, 74, 24, 10, '#101f30');
      px(278, 70, 20, 14, '#101f30');
      for (let wx = 244; wx < 306; wx += 10) px(wx, 94, 5, 6, '#ffe496');
      // Arched Leiden stone bridge across the water
      px(0, 120, W, 8, '#1d3247');
      px(0, 119, W, 1, '#f0c96e'); // golden bridge balustrade gleam
      for (const bx of [106, 160, 214]) disc(bx, 130, 15, '#133145');

      // 5. LOWER FOREGROUND: Episode 7 Shimmering Golden-Emerald Lake & Parasol Water Ripples!
      px(0, 128, W, 52, '#14354a');
      for (let y = 132; y < H; y += 3) {
        const wave = Math.sin(sec * 2.0 + y * 0.35) * 10;
        px(136 + wave, y, 52 - (y - 132) * 0.4, 1, y % 6 === 0 ? 'rgba(255, 232, 160, 0.58)' : 'rgba(92, 232, 198, 0.34)');
      }
      // Expanding luminous lake ripples (tribute to Violet's parasol step across the lake!)
      for (let i = 0; i < 4; i++) {
        const rp = (sec * 0.42 + i * 0.25) % 1;
        const rx = 120 + i * 28;
        const ry = 148 + (i % 2) * 14;
        g.strokeStyle = `rgba(140, 248, 220, ${((1 - rp) * 0.55).toFixed(2)})`;
        g.lineWidth = 1;
        g.beginPath();
        g.ellipse(rx, ry, 4 + rp * 20, 1.5 + rp * 5, 0, 0, Math.PI * 2);
        g.stroke();
      }
      // Tiny poetic glowing parasol & silhouette stepping gracefully over the horizon lake (Ep.7)
      const pBob = Math.sin(sec * 2.2) * 1.5;
      disc(196, 134 + pBob, 7, 'rgba(255, 250, 240, 0.85)');
      px(189, 135 + pBob, 14, 5, '#14354a'); // crop bottom half of disc into parasol dome!
      px(196, 135 + pBob, 1, 7, '#f5d278');  // parasol handle

      // 6. Floating Auto Memories Doll Letters with Crimson Wax Seals & Emerald Ribbons!
      for (let i = 0; i < 14; i++) {
        const lx = (hash(i + 4) * W + sec * (10 + (i % 4) * 3)) % (W + 16) - 8;
        const ly = 20 + hash(i + 44) * 96 + Math.sin(sec * 2.2 + i) * 5;
        px(lx, ly, 6, 4, '#fffaf0');
        px(lx, ly, 6, 1, '#e6d8bc');
        px(lx + 2, ly + 1, 2, 2, i % 2 === 0 ? '#e0485e' : '#4be8b8'); // crimson wax seal / emerald seal!
      }

      // 7. Drifting Ep.7 Golden Autumn Leaves & Glowing Emerald Brooch Fireflies
      for (let i = 0; i < 22; i++) {
        const fx = (hash(i + 71) * W + sec * (6 + (i % 3) * 3) + Math.sin(sec * 1.8 + i) * 7) % W;
        const fy = (hash(i + 17) * 155 + sec * (7 + (i % 3) * 3)) % 155;
        if (i % 2 === 0) {
          px(fx, fy, 2, 1, '#f5b841'); // golden autumn leaf
        } else if (Math.sin(sec * 3.5 + i * 2) > -0.25) {
          px(fx, fy, 2, 2, '#6ef5cc'); // emerald brooch firefly
        }
      }

    } else if (s === 'makima') {
      // MAKIMA SPECIAL MODE: Control Devil — hypnotic golden concentric ringed eye, swaying crimson chains, halo & silhouetted crows!
      bands(['#050103', '#100307', '#1d050b', '#2e0811', '#1a0409', '#070204']);

      // 1. Giant Looming Makima Concentric Golden-Crimson Ringed Eye in center sky
      const eyeX = W / 2, eyeY = 78;
      const breath = Math.sin(sec * 1.7) * 2.5;
      const ringCols = ['rgba(217, 20, 43, 0.36)', 'rgba(245, 184, 46, 0.42)', 'rgba(217, 20, 43, 0.52)', 'rgba(255, 207, 64, 0.60)', 'rgba(255, 38, 64, 0.55)'];
      for (let k = 0; k < 5; k++) {
        const rad = 14 + k * 14 + breath * (k * 0.25);
        g.strokeStyle = ringCols[k];
        g.lineWidth = k === 1 || k === 3 ? 2 : 1;
        g.beginPath();
        g.arc(eyeX, eyeY, rad, 0, Math.PI * 2);
        g.stroke();
      }
      // Expanding hypnotic golden-crimson ripple wave
      const hProg = (sec * 0.32) % 1;
      g.strokeStyle = `rgba(245, 184, 46, ${((1 - hProg) * 0.55).toFixed(2)})`;
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(eyeX, eyeY, 16 + hProg * 110, 0, Math.PI * 2);
      g.stroke();
      disc(eyeX, eyeY, 5, '#090204');
      disc(eyeX, eyeY, 2, nervAlertState.active ? '#ff2640' : '#ffcf40');

      // 2. Swaying Glowing Crimson Control Chains stretching from top flanks to lower center
      const drawChain = (x1, y1, x2, y2, phase) => {
        const links = 14;
        for (let i = 0; i <= links; i++) {
          const t = i / links;
          const sag = Math.sin(t * Math.PI) * (10 + Math.sin(sec * 2.2 + phase) * 4);
          const lx = x1 + (x2 - x1) * t;
          const ly = y1 + (y2 - y1) * t + sag;
          g.strokeStyle = i % 2 === 0 ? '#e6192e' : '#f5b82e';
          g.lineWidth = 1.5;
          g.beginPath();
          g.ellipse(lx, ly, 4.5, 2.5, Math.atan2(y2 - y1, x2 - x1), 0, Math.PI * 2);
          g.stroke();
        }
      };
      drawChain(0, 18, 128, 118, 0);
      drawChain(W, 18, W - 128, 118, 1.5);
      drawChain(0, 146, 102, 92, 3.0);
      drawChain(W, 146, W - 102, 92, 4.4);

      // 3. Public Safety Tokyo dark skyline silhouette + red glowing windows
      for (let i = 0; i < 20; i++) {
        const bw = 14 + Math.floor(hash(i + 2) * 16), bh = 26 + Math.floor(hash(i + 15) * 42);
        const bx = i * 16 - 2, by = H - bh;
        px(bx, by, bw, bh, i % 2 === 0 ? '#0b0306' : '#14050a');
        for (let wy = by + 6; wy < H - 8; wy += 8) {
          for (let wx = bx + 3; wx < bx + bw - 3; wx += 6) {
            if (hash(wx * 5 + wy * 11) > 0.62) px(wx, wy, 2, 3, (wx + wy) % 3 === 0 ? '#f5b82e' : '#d9142b');
          }
        }
      }

      // 4. Silhouetted Ravens gliding smoothly across the crimson twilight
      for (let i = 0; i < 6; i++) {
        const bx = ((hash(i + 8) * W + sec * (16 + (i % 3) * 6)) % (W + 30)) - 15;
        const by = 26 + hash(i + 28) * 72 + Math.sin(sec * 2.5 + i) * 5;
        const flap = Math.floor(sec * 6 + i) % 2 === 0 ? -2 : 1;
        px(bx, by, 3, 2, '#060103');
        px(bx - 3, by + flap, 3, 1, '#060103');
        px(bx + 3, by + flap, 3, 1, '#060103');
      }

      // 5. Rising blood-crimson petals & golden control dust
      for (let i = 0; i < 34; i++) {
        const ex = (hash(i + 3) * W + Math.sin(sec * 1.8 + i) * 6) % W;
        const ey = H - ((hash(i + 41) * H + sec * (14 + (i % 5) * 4)) % H);
        px(ex, ey, 2, 2, i % 3 === 0 ? '#ffcf40' : '#ff2640');
      }

    } else if (s === 'reze' || s === 'chainsaw') {
      // REZE SPECIAL MODE: Iconic Reze World — Rainy Phone Booth, Café Crossroads, White Flower petals, Summer Festival Fireworks & Bomb Sparks!
      bands(['#060412', '#100926', '#1e1040', '#311652', '#1f0e38', '#0d071f']);

      // 1. Bomb-Devil Fiery Glint & Shockwave in upper sky (intensifies on Alert / Pin Pulled)
      const shockSpeed = nervAlertState.active ? 0.85 : 0.36;
      for (let k = 0; k < 2; k++) {
        const sp = (sec * shockSpeed + k * 0.5) % 1;
        const rad = 10 + sp * (nervAlertState.active ? 105 : 72);
        g.strokeStyle = nervAlertState.active
          ? `rgba(255, 136, 24, ${((1 - sp) * 0.65).toFixed(2)})`
          : (k === 0
              ? `rgba(255, 61, 138, ${((1 - sp) * 0.36).toFixed(2)})`
              : `rgba(77, 232, 255, ${((1 - sp) * 0.30).toFixed(2)})`);
        g.lineWidth = nervAlertState.active ? 2 : 1.2;
        g.beginPath();
        g.arc(W / 2 + (k === 0 ? -36 : 36), 54, rad, 0, Math.PI * 2);
        g.stroke();
      }

      // 2. Summer Festival Fireworks blooming over the rainy night sky (4 staggered blooms)
      const bursts = [
        { cx: 118, cy: 36, col: '#ff3d8a', col2: '#ffaa2b', period: 2.7, off: 0.0 },
        { cx: 204, cy: 32, col: '#4de8ff', col2: '#c77dff', period: 3.1, off: 0.9 },
        { cx: 162, cy: 52, col: '#ffaa2b', col2: '#ffffff', period: 3.5, off: 1.8 },
        { cx: 244, cy: 48, col: '#c77dff', col2: '#ff3d8a', period: 2.9, off: 2.3 }
      ];
      for (const b of bursts) {
        const p = ((sec + b.off) % b.period) / b.period;
        if (p < 0.78) {
          const k = p / 0.78;
          const rad = 3 + k * 27;
          for (let j = 0; j < 14; j++) {
            const ang = (j / 14) * Math.PI * 2;
            const fx = b.cx + Math.cos(ang) * rad;
            const fy = b.cy + Math.sin(ang) * rad + k * k * 9;
            const sz = k < 0.45 ? 2 : 1;
            px(fx, fy, sz, sz, j % 2 === 0 ? b.col : b.col2);
          }
          if (k < 0.16) disc(b.cx, b.cy, 3, '#ffffff');
        }
      }

      // 3. Distant rainy Tokyo & School Rooftop silhouette across midground
      for (let i = 0; i < 16; i++) {
        const bw = 16 + Math.floor(hash(i + 2) * 14), bh = 22 + Math.floor(hash(i + 15) * 32);
        const bx = 56 + i * 13, by = 142 - bh;
        if (bx > 265) continue;
        px(bx, by, bw, bh, i % 2 === 0 ? '#0d0821' : '#150d30');
        for (let wy = by + 5; wy < 136; wy += 7) {
          for (let wx = bx + 3; wx < bx + bw - 3; wx += 5) {
            if (hash(wx * 7 + wy * 11) > 0.64) px(wx, wy, 2, 2, (wx + wy) % 2 === 0 ? '#ffaa2b' : '#b96bff');
          }
        }
      }

      // 4. LEFT LANDMARK: "Café Crossroads" — Reze's warm glowing café storefront with striped awning!
      px(6, 86, 68, 56, '#170c26'); // café building body
      px(4, 82, 72, 5, '#0c0618');  // roof trim
      // Neon glowing "CAFE" sign bar on upper facade
      px(18, 90, 44, 7, '#0b0516');
      px(20, 92, 40, 3, Math.floor(sec * 3) % 7 === 0 ? '#ff3d8a' : '#ffaa2b');
      // Classic red-and-cream striped café awning
      for (let ax = 8; ax < 72; ax += 8) {
        px(ax, 100, 4, 7, '#d9264e');
        px(ax + 4, 100, 4, 7, '#fff0e6');
      }
      px(8, 107, 64, 2, '#0c0618');
      // Warm glowing café windows & interior pendant lights
      const cafeGlow = 0.88 + Math.sin(sec * 2.4) * 0.08;
      px(12, 111, 22, 22, '#ffbe55');
      px(14, 113, 18, 18, `rgba(255, 240, 190, ${cafeGlow.toFixed(2)})`);
      px(22, 113, 2, 5, '#422214'); // hanging lamp cord
      px(20, 118, 6, 3, '#fff9db'); // warm lamp shade
      // Café glass door
      px(38, 111, 16, 31, '#261438');
      px(40, 113, 12, 17, '#ffca6b');
      px(57, 111, 13, 22, '#ffbe55');
      px(59, 113, 9, 18, '#ffe8a8');

      // 5. RIGHT LANDMARK: Iconic Rainy Phone Booth (ตู้โทรศัพท์กลางสายฝนที่เรเซ่เจอกับเด็นจิ!)
      const pbx = 258, pby = 88;
      // Soft glowing rain aura around the illuminated phone booth
      disc(pbx + 14, pby + 26, 26, 'rgba(130, 235, 255, 0.10)');
      disc(pbx + 14, pby + 26, 18, 'rgba(255, 232, 168, 0.14)');
      px(pbx - 2, pby - 4, 32, 5, '#190f2e'); // booth roof overhang
      px(pbx + 4, pby - 7, 20, 3, '#4de8ff'); // glowing "TEL" top beacon
      px(pbx, pby, 28, 54, '#140c24');        // dark booth outer frame
      // Bright glowing glass interior panes
      const boothFlicker = Math.floor(sec * 9) % 19 === 0 ? '#b8e8ff' : '#eaf9ff';
      px(pbx + 3, pby + 3, 10, 38, boothFlicker);
      px(pbx + 15, pby + 3, 10, 38, boothFlicker);
      px(pbx + 3, pby + 4, 22, 3, '#fff6cc'); // overhead booth fluorescent tube
      // Classic green/crimson payphone box inside
      px(pbx + 9, pby + 18, 7, 10, '#2a6b6e');
      px(pbx + 10, pby + 20, 5, 4, '#ff3d8a');
      // Lower solid kickplate
      px(pbx + 2, pby + 43, 24, 11, '#24153d');

      // 6. Wet Rain-Slicked Street / School-Pool Reflections + Expanding Raindrop Ripples!
      px(0, 142, W, 38, '#0b071c');
      px(0, 142, W, 2, '#2d1c4f');
      // Shimmering reflected light columns on wet pavement (Café gold, Fireworks pink/cyan, Phone Booth cyan-gold)
      for (let y = 146; y < H; y += 3) {
        const wave = Math.sin(sec * 2.8 + y * 0.45) * 3;
        px(12 + wave, y, 54, 1, y % 6 === 0 ? 'rgba(255, 200, 96, 0.55)' : 'rgba(255, 140, 66, 0.28)');
        px(145 - wave, y, 36, 1, y % 6 === 0 ? 'rgba(255, 61, 138, 0.34)' : 'rgba(77, 232, 255, 0.25)');
        px(256 + wave * 0.8, y, 30, 1, y % 6 === 0 ? 'rgba(180, 245, 255, 0.60)' : 'rgba(255, 232, 168, 0.32)');
      }
      // Expanding raindrop ripples on wet street/water
      for (let i = 0; i < 8; i++) {
        const rp = (sec * 0.9 + hash(i + 7) * 3) % 1;
        const rx = 20 + hash(i + 31) * (W - 40);
        const ry = 148 + hash(i + 67) * 28;
        g.strokeStyle = `rgba(180, 228, 255, ${((1 - rp) * 0.5).toFixed(2)})`;
        g.lineWidth = 1;
        g.beginPath();
        g.ellipse(rx, ry, 2 + rp * 10, 1 + rp * 3, 0, 0, Math.PI * 2);
        g.stroke();
      }

      // 7. Slanted Midnight Rain Streaks across the entire scene
      for (let i = 0; i < 46; i++) {
        const rx = (hash(i + 9) * W - sec * 18 + W * 4) % W;
        const ry = (hash(i + 61) * H + sec * (82 + (i % 4) * 20)) % H;
        px(rx, ry, 1, 6, i % 3 === 0 ? 'rgba(200, 235, 255, 0.42)' : 'rgba(176, 140, 255, 0.30)');
      }

      // 8. Reze's Iconic Floating White Flower Petals + tiny blooming White Flowers drifting in the rain!
      for (let i = 0; i < 16; i++) {
        const fx = (hash(i + 14) * W + sec * (8 + (i % 3) * 4) + Math.sin(sec * 2 + i) * 6) % (W + 12) - 6;
        const fy = (hash(i + 48) * 145 + sec * (6 + (i % 3) * 3)) % 145;
        if (i % 4 === 0) {
          // Tiny iconic 5-pixel white flower with golden center!
          px(fx, fy - 1, 1, 3, '#ffffff');
          px(fx - 1, fy, 3, 1, '#ffffff');
          px(fx, fy, 1, 1, '#ffe066');
        } else {
          px(fx, fy, 2, 1, '#f5f2ff');
        }
      }

      // 9. Subtle Rising Bomb-Devil Fuse Sparks from edges (duality of sweet Reze & Bomb Devil)
      for (let i = 0; i < 20; i++) {
        const ex = (hash(i + 3) * W + Math.sin(sec * 3.5 + i) * 5) % W;
        const ey = H - ((hash(i + 41) * H + sec * (22 + (i % 4) * 7)) % H);
        px(ex, ey, 2, 2, i % 2 === 0 ? '#ffaa2b' : '#ff3d8a');
      }

    } else if (s === 'mars') {
      // BARBATOS ALAYA-VIJNANA SPECIAL MODE: Crimson Mars Battlefield, Twin Ahab Reactor Waves, Neural Limiter Reticle, Blazing Red Optical Flare & Tekkadan Hangar!
      bands(['#0b0405', '#1f0b0c', '#451513', '#7a251a', '#b54626', '#df7942']);

      // 1. Mars Sun & Orbital Debris Ring + Twin Ahab Reactor Oscilloscope Waveforms!
      disc(250, 48, 22, 'rgba(255, 200, 110, 0.35)');
      disc(250, 48, 14, '#ffe8b0');
      disc(74, 34, 7, '#a85a48');
      for (const [col, freq, spd, amp] of [
        ['rgba(56, 242, 184, 0.48)', 0.065, 3.8, nervAlertState.active ? 10 : 5],
        ['rgba(255, 184, 28, 0.44)', 0.085, -3.2, nervAlertState.active ? 9 : 4.5]
      ]) {
        g.strokeStyle = col;
        g.lineWidth = 1;
        g.beginPath();
        for (let x = 0; x <= W; x += 4) {
          const y = 30 + Math.sin(x * freq + sec * spd) * amp;
          if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.stroke();
      }

      // 2. Central Alaya-Vijnana Optical HUD Reticle + Blazing Barbatos Twin Crimson Eye-Trails!
      const hx = W / 2, hy = 86;
      for (let k = 0; k < 2; k++) {
        const p = (sec * (nervAlertState.active ? 0.72 : 0.34) + k * 0.5) % 1;
        const rr = 14 + p * 68;
        g.strokeStyle = k === 0
          ? `rgba(255, 36, 50, ${((1 - p) * 0.60).toFixed(2)})`
          : `rgba(255, 184, 28, ${((1 - p) * 0.45).toFixed(2)})`;
        g.lineWidth = 1.4;
        g.beginPath();
        g.arc(hx, hy, rr, 0, Math.PI * 2);
        g.stroke();
      }
      // Blazing Barbatos Lupus Rex twin crimson optical eye-flares streaking outwards
      const eyeGlow = nervAlertState.active ? 0.92 : (0.55 + Math.sin(sec * 5) * 0.25);
      for (const side of [-1, 1]) {
        const ex = hx + side * 12;
        px(ex - 2, hy - 1, 5, 2, `rgba(255, 36, 50, ${eyeGlow.toFixed(2)})`);
        g.strokeStyle = `rgba(255, 36, 50, ${(eyeGlow * 0.78).toFixed(2)})`;
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(ex, hy);
        g.quadraticCurveTo(ex + side * 32, hy - 8 + Math.sin(sec * 12 + side) * 4, ex + side * 66, hy - 14);
        g.stroke();
      }

      // 3. Jagged Red Mars Mesas & Tekkadan Base Hangar + Iron Flower Beacon
      hill(124, 15, 0.019, 0.2, '#5c1f16');
      hill(140, 11, 0.032, 1.9, '#38120e');
      hill(156, 6, 0.042, 0.6, '#1c0807');
      disc(60, 146, 16, '#260e0c'); px(42, 146, 36, 16, '#1a0908');
      px(50, 140, 20, 3, '#ffb81c');
      px(252, 126, 3, 30, '#1a0908'); px(246, 132, 15, 2, '#ff2432');

      // 4. High-Speed Martian Dust Streaks + Glowing Gold Rex Sparks & Ahab Reactor Motes!
      for (let i = 0; i < 48; i++) {
        const sx = (hash(i + 6) * W + sec * (42 + (i % 5) * 16)) % (W + 18) - 9;
        const sy = hash(i + 66) * H;
        const kind = i % 6;
        px(
          sx, sy,
          kind === 0 ? 3 : (kind === 1 ? 2 : 7),
          kind <= 1 ? 2 : 1,
          kind === 0 ? '#38f2b8' : (kind === 1 ? '#ff2432' : (i % 2 === 0 ? 'rgba(255, 202, 72, 0.52)' : 'rgba(235, 92, 52, 0.42)'))
        );
      }

    } else if (s === 'eva') {
      // NERV SPECIAL MODE (Crimson Primary): Central Dogma Tactical Monitor — crimson honeycomb grid, MAGI cores, synchro waves & AT-Fields!
      bands(['#050103', '#0b0205', '#140308', '#1c050a', '#0f0206', '#050103']);

      // 1. Scrolling Crimson-Red Hexagonal Tactical Honeycomb Grid
      const hexR = 13;
      const dx = hexR * 1.5;
      const dy = hexR * 1.732;
      const driftX = (sec * 6) % (dx * 2);
      g.strokeStyle = nervAlertState.active ? 'rgba(255, 150, 30, 0.24)' : 'rgba(255, 36, 56, 0.18)';
      g.lineWidth = 1;
      for (let col = -1; col < W / dx + 2; col++) {
        for (let row = -1; row < H / dy + 2; row++) {
          const cx = col * dx - driftX;
          const cy = row * dy + (col % 2 === 0 ? 0 : dy / 2);
          g.beginPath();
          for (let v = 0; v < 6; v++) {
            const a = (v / 6) * Math.PI * 2;
            const hx = cx + Math.cos(a) * (hexR - 1);
            const hy = cy + Math.sin(a) * (hexR - 1);
            if (v === 0) g.moveTo(hx, hy); else g.lineTo(hx, hy);
          }
          g.closePath();
          g.stroke();
        }
      }

      // 2. Live Dual Synchro-Ratio Oscilloscope Waveforms (Crimson Primary + Tactical Green Harmonic)
      for (const [baseY, freq, col, speed] of [
        [34, 0.065, 'rgba(255, 42, 62, 0.56)', 3.6],
        [34, 0.095, 'rgba(56, 242, 118, 0.34)', -2.8],
        [146, 0.055, 'rgba(255, 36, 56, 0.50)', 2.9],
        [146, 0.085, 'rgba(255, 138, 30, 0.32)', -4.1]
      ]) {
        g.strokeStyle = col;
        g.lineWidth = 1;
        g.beginPath();
        for (let x = 0; x <= W; x += 4) {
          const amp = (nervAlertState.active ? 11 : 7) + Math.sin(x * 0.02 + sec) * 3;
          const y = baseY + Math.sin(x * freq + sec * speed) * amp;
          if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.stroke();
      }

      // 3. MAGI 3-Core Pulsing Crimson Tactical Blocks (Left & Right Flanks)
      const magiPos = [[22, 68], [46, 56], [46, 82], [274, 56], [274, 82], [298, 68]];
      magiPos.forEach(([mx, my], idx) => {
        const active = Math.floor(sec * 2.5 + idx) % 3 !== 0;
        const fill = nervAlertState.active
          ? (active ? 'rgba(255, 138, 0, 0.42)' : 'rgba(255, 36, 56, 0.24)')
          : (active ? 'rgba(255, 36, 56, 0.34)' : 'rgba(140, 14, 28, 0.24)');
        px(mx - 10, my - 7, 20, 14, fill);
        g.strokeStyle = nervAlertState.active ? '#ffaa22' : '#ff2438';
        g.lineWidth = 1;
        g.strokeRect(mx - 10, my - 7, 20, 14);
      });

      // 4. Expanding Multi-Ring Octagonal Crimson AT-Field Waves radiating from Central Dogma
      for (let k = 0; k < 4; k++) {
        const prog = (sec * 0.36 + k / 4) % 1;
        const rad = 14 + prog * 118;
        const alpha = (1 - prog) * 0.68;
        g.strokeStyle = k % 2 === 0
          ? `rgba(255, 36, 56, ${alpha.toFixed(2)})`
          : `rgba(255, 110, 40, ${(alpha * 0.82).toFixed(2)})`;
        g.lineWidth = k % 2 === 0 ? 2 : 1;
        g.beginPath();
        for (let v = 0; v < 8; v++) {
          const a = (v / 8) * Math.PI * 2 + Math.PI / 8;
          const hx = W / 2 + Math.cos(a) * rad;
          const hy = H / 2 + Math.sin(a) * rad * 0.78;
          if (v === 0) g.moveTo(hx, hy); else g.lineTo(hx, hy);
        }
        g.closePath();
        g.stroke();
      }

      // 5. GeoFront NERV Central Pyramid Wireframe Silhouette + Crimson Crosshairs
      for (let i = 0; i < 36; i++) {
        const half = Math.round(i * 1.25);
        px(W / 2 - half, 98 + i, half * 2, 1, i % 5 === 0 ? 'rgba(255, 36, 56, 0.42)' : 'rgba(26, 6, 12, 0.86)');
      }
      g.strokeStyle = 'rgba(255, 36, 56, 0.38)';
      g.beginPath();
      g.moveTo(W / 2, 18); g.lineTo(W / 2, H - 18);
      g.moveTo(16, H / 2); g.lineTo(W - 16, H / 2);
      g.stroke();

      // 6. Vertical Sweeping Crimson Radar Bar + Rising NERV Telemetry Particles
      const sweepY = ((sec * 42) % (H + 24)) - 12;
      px(0, sweepY, W, 2, 'rgba(255, 42, 62, 0.42)');
      px(0, sweepY - 4, W, 4, 'rgba(255, 36, 56, 0.12)');
      for (let i = 0; i < 30; i++) {
        const ex = hash(i + 12) * W;
        const ey = H - ((hash(i + 55) * H + sec * (16 + (i % 4) * 7)) % H);
        px(ex, ey, 2, 2, i % 4 === 0 ? '#ff8a22' : (i % 5 === 0 ? '#38f276' : '#ff2438'));
      }

    } else if (s === 'wisteria') {
      // DEMON SLAYER SPECIAL MODE: Moonlit Butterfly Mansion, Radiant Harvest Moon Halos, Swaying Wisteria Curtains, Breathing Mist & 18 Luminous Butterflies!
      bands(['#080514', '#130c2e', '#21154c', '#36216e', '#4d2f8a', '#211442']);

      // 1. Radiant Full Moon + Pulsing Wisteria Moonlight Halos (turns crimson-magenta on Demon Alert!)
      disc(236, 46, 26, 'rgba(232, 200, 255, 0.14)');
      disc(236, 46, 19, '#fff7d6'); disc(240, 43, 15, '#fffdf0');
      for (let k = 0; k < 2; k++) {
        const p = (sec * 0.28 + k * 0.5) % 1;
        const mr = 20 + p * 54;
        g.strokeStyle = nervAlertState.active
          ? `rgba(255, 92, 148, ${((1 - p) * 0.55).toFixed(2)})`
          : `rgba(94, 234, 212, ${((1 - p) * 0.42).toFixed(2)})`;
        g.lineWidth = 1.2;
        g.beginPath();
        g.arc(236, 46, mr, 0, Math.PI * 2);
        g.stroke();
      }

      // 2. Twinkling night stars
      for (let i = 0; i < 40; i++) {
        if (Math.sin(sec * 3 + i * 2) > -0.3) px(hash(i) * W, hash(i + 40) * 95, 1, 1, i % 4 === 0 ? '#9ef5e8' : '#f0e6ff');
      }

      // 3. Moonlit Butterfly Mansion silhouette with warm glowing shoji windows & Wisteria garden veranda
      hill(144, 10, 0.025, 1.0, '#180f33');
      px(14, 122, 84, 34, '#110924');
      px(6, 117, 100, 6, '#090514');  // curved tile roof overhang
      px(20, 112, 72, 5, '#0c061c');  // upper roof ridge
      px(14, 148, 84, 3, '#2d1e52');  // wooden engawa porch
      for (let wx = 22; wx < 90; wx += 14) {
        px(wx, 129, 9, 13, '#ffe38c');
        px(wx + 4, 129, 1, 13, '#3b2459'); // shoji grid bar
        px(wx, 135, 9, 1, '#3b2459');
      }
      // Right garden wooden Wisteria trellis
      px(244, 120, 64, 4, '#1b1136');
      px(252, 124, 3, 30, '#140c29');
      px(296, 124, 3, 30, '#140c29');

      // 4. Swirling Luminous Insect-Breathing Moonlight Mist Wave across lower garden
      for (const [col, phase] of [['rgba(192, 132, 252, 0.24)', 0], ['rgba(94, 234, 212, 0.20)', 2.1]]) {
        g.strokeStyle = col;
        g.lineWidth = 2;
        g.beginPath();
        for (let x = 0; x <= W; x += 6) {
          const y = 148 + Math.sin(x * 0.03 + sec * 1.8 + phase) * 5;
          if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.stroke();
      }

      // 5. Lush Swaying Hanging Wisteria Blossom Curtains framing top & sides!
      for (let i = 0; i < 24; i++) {
        const wx = i * 14 + (i % 2) * 3;
        const len = 14 + Math.floor(hash(i + 7) * 32) + (i < 5 || i > 18 ? 20 : 0);
        const sway = Math.round(Math.sin(sec * 1.9 + i * 0.7) * 2.5);
        for (let y = 0; y < len; y += 3) {
          const sx = wx + Math.round((y / len) * sway);
          px(sx, y, 4 - Math.floor((y / len) * 2), 3, y < len * 0.45 ? '#9d5cf0' : (y < len * 0.8 ? '#d6a8ff' : '#f7e6ff'));
        }
      }

      // 6. 18 Luminous Fluttering Kocho Butterflies (Shinobu Teal-Violet, Kanae/Kanao Pink-White) + Wisteria Petals!
      drawPetals(24, '#f5e3ff', '#c084fc', 10, 9);
      for (let i = 0; i < 18; i++) {
        const bx = (hash(i + 20) * W + sec * (11 + (i % 3) * 5) * (i % 2 === 0 ? 1 : -1) + W * 4) % W;
        const by = 40 + hash(i + 60) * 112 + Math.sin(sec * 3.4 + i) * 8;
        const wingOpen = Math.floor(sec * 9 + i) % 2 === 0;
        const col = i % 3 === 0 ? '#5eead4' : (i % 3 === 1 ? '#d8a6ff' : '#ff99cc');
        px(bx, by, 1, 2, '#ffffff');
        if (wingOpen) {
          px(bx - 2, by - 1, 2, 2, col);
          px(bx + 1, by - 1, 2, 2, col);
        } else {
          px(bx - 1, by, 1, 2, col);
          px(bx + 1, by, 1, 2, col);
        }
      }

    } else if (s === 'sakura') {
      bands(['#2d1a38', '#4d264d', '#7d3a63', '#b85c7c', '#e68fa3', '#f7beab']);
      for (let i = 0; i < 46; i++) { const half = 12 + Math.round(i * 1.45); px(160 - half, 78 + i, half * 2, 1, i < 15 ? '#fff2f5' : '#6e496e'); }
      hill(130, 10, 0.022, 0.5, '#4a2442'); hill(148, 8, 0.03, 2.2, '#33152c');
      px(22, 102, 54, 4, '#c42b3b'); px(26, 99, 46, 3, '#e34252'); px(28, 111, 42, 3, '#a82231');
      px(33, 106, 5, 42, '#b82535'); px(60, 106, 5, 42, '#b82535');
      for (const [cx, cy, r, c] of [[274,82,26,'#e6789c'],[298,72,28,'#f59cb8'],[254,92,18,'#ffb8cf'],[10,74,22,'#e6789c'],[28,62,18,'#ffb8cf']]) disc(cx, cy, r, c);
      drawPetals(44, '#fff0f5', '#ffa6c4', 12, 10);

    } else if (s === 'comet') {
      bands(['#0b0d26', '#161942', '#292866', '#54387d', '#9c4e7e', '#e37b74', '#ffba7a']);
      for (let i = 0; i < 55; i++) {
        if (Math.sin(sec * 3 + i * 1.7) > -0.4) px(hash(i) * W, hash(i + 80) * 90, i % 7 === 0 ? 2 : 1, 1, i % 5 === 0 ? '#ffd8a8' : '#eef2ff');
      }
      const shimmer = Math.sin(sec * 5) * 1.5;
      for (let i = 0; i < 115; i++) {
        const cx = 42 + i * 1.45, cy = 18 + i * 0.42;
        const w = Math.max(1, Math.round((115 - i) / 28));
        px(cx, cy, w + 1, w, i > 95 ? '#ffffff' : i > 70 ? '#a8ecff' : '#d68fff');
        if (i > 45 && i % 2 === 0) px(cx - 8, cy + 5, 2, 1, '#ff99cc');
      }
      disc(210, 67, Math.round(4 + shimmer * 0.4), '#ffffff');
      disc(210, 67, 2, '#99f0ff');
      hill(126, 16, 0.025, 1.1, '#1c183b'); hill(136, 9, 0.04, 3.0, '#12102b');
      px(0, 138, W, 42, '#1e1c47');
      for (let y = 140; y < H; y += 3) {
        px(130 + Math.sin(y + sec * 2) * 18, y, 40 + ((y * 13) % 70), 1, y % 2 === 0 ? '#ffba7a' : '#e37b74');
      }

    } else if (s === 'cyber') {
      bands(['#050814', '#091026', '#101b3b', '#1b2754', '#2e2459', '#4a2159']);
      px(244, 30, 2, 86, '#ff4d6d');
      for (let y = 52; y < 116; y += 2) { const sp = Math.round((y - 46) * 0.28); px(245 - sp, y, 2, 2, '#d9385a'); px(244 + sp, y, 2, 2, '#d9385a'); }
      px(236, 76, 18, 4, Math.floor(sec * 2) % 2 === 0 ? '#ff758f' : '#ff4d6d');
      for (let i = 0; i < 22; i++) {
        const bw = 12 + Math.floor(hash(i + 3) * 18), bh = 42 + Math.floor(hash(i + 19) * 78), bx = Math.floor(i * 15 - 4), by = H - bh;
        px(bx, by, bw, bh, i % 2 === 0 ? '#0d152b' : '#131f3d'); px(bx, by, bw, 1, i % 3 === 0 ? '#4de8f0' : '#ff4da6');
        for (let wy = by + 5; wy < H - 8; wy += 6) {
          for (let wx = bx + 3; wx < bx + bw - 3; wx += 4) {
            if (hash(wx * 7 + wy * 13) > 0.45) px(wx, wy, 2, 3, (wx + wy) % 3 === 0 ? '#4de8f0' : (wx % 2 === 0 ? '#ff66b2' : '#ffd166'));
          }
        }
      }
      // Animated falling neon rain
      for (let i = 0; i < 54; i++) {
        const rx = (hash(i + 9) * W - sec * 18 + W * 4) % W;
        const ry = (hash(i + 61) * H + sec * (75 + (i % 4) * 20)) % H;
        px(rx, ry, 1, 6, 'rgba(120, 230, 255, 0.38)');
      }

    } else if (s === 'meadow') {
      bands(['#2678bf', '#3b95d9', '#5cb4eb', '#8ad1f5', '#bde8fa', '#e3f7ff']);
      const drift = (sec * 4) % (W + 80);
      for (const [cx, cy, r, c] of [[42,90,20,'#ffffff'],[68,78,26,'#ffffff'],[248,86,22,'#ffffff'],[274,74,24,'#ffffff'],[164,98,16,'#f2fbff']]) {
        disc(((cx + drift) % (W + 80)) - 40, cy, r, c);
      }
      const bob = Math.sin(sec * 1.4) * 2;
      px(236, 46 + bob, 36, 6, '#5ea856'); px(240, 52 + bob, 28, 6, '#7a5a42'); px(246, 58 + bob, 16, 6, '#5c4230');
      px(252, 52 + bob, 3, 28, Math.floor(sec * 6) % 2 === 0 ? '#9be8ff' : '#d6f7ff');
      hill(136, 12, 0.02, 0.4, '#5fa35b'); hill(150, 10, 0.028, 2.0, '#448248'); hill(164, 6, 0.035, 0.8, '#306338');
      for (let i = 0; i < 24; i++) {
        const dx = (hash(i + 11) * W + sec * 8) % W;
        const dy = 50 + hash(i + 40) * 110 + Math.sin(sec * 2 + i) * 5;
        px(dx, dy, 2, 2, i % 2 === 0 ? '#fff59d' : '#ffffff');
      }

    } else if (s === 'crimson') {
      bands(['#0d0408', '#1c0810', '#330d19', '#541423', '#751c2c', '#3d0d17']);
      disc(228, 64, 34, '#ff4d4d'); disc(228, 64, 30, '#d92638'); disc(224, 60, 24, '#ff6b57');
      const mist = Math.sin(sec * 0.6) * 8;
      px(180 + mist, 74, 72, 6, '#260912'); px(198 - mist * 0.5, 69, 44, 5, '#3b0e1c');
      hill(144, 10, 0.026, 1.3, '#1a060c');
      for (let tier = 0; tier < 3; tier++) {
        const ty = 128 - tier * 16, tw = 44 - tier * 8;
        px(46 - tw / 2, ty, tw, 4, '#0c0306'); px(46 - tw / 2 - 4, ty + 2, tw + 8, 3, '#0c0306');
        px(46 - (tw - 12) / 2, ty + 5, tw - 12, 11, '#140509');
      }
      px(45, 76, 2, 20, '#0c0306');
      for (let i = 0; i < 42; i++) {
        const ex = (hash(i + 5) * W + Math.sin(sec * 2 + i) * 6) % W;
        const ey = H - ((hash(i + 77) * H + sec * (15 + (i % 5) * 5)) % H);
        px(ex, ey, 2, 2, i % 3 === 0 ? '#ffb35c' : '#ff4d4d');
      }

    } else {
      bands(['#1c162b', '#1a1426', '#161121', '#14101c', '#100c17']);
      for (let i = 0; i < 44; i++) {
        if (Math.sin(sec * 2.5 + i * 2) > -0.3) px(hash(i) * W, hash(i + 30) * H, 1, 1, i % 4 === 0 ? '#f2c14e' : '#856ea3');
      }
    }
  }

  // Lightweight ~24fps ambient animation loop (pauses when tab hidden)
  function startBackdrop(canvas, getActiveTheme) {
    if (!canvas || typeof requestAnimationFrame === 'undefined') return () => {};
    let rafId = null;
    let lastDraw = 0;
    const start = performance.now();
    const tick = (now) => {
      if (typeof document === 'undefined' || !document.hidden) {
        if (now - lastDraw >= 42) {
          lastDraw = now;
          renderBackdropFrame(canvas, getActiveTheme(), (now - start) / 1000);
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    renderBackdropFrame(canvas, getActiveTheme(), 0);
    rafId = requestAnimationFrame(tick);
    return () => { if (rafId) cancelAnimationFrame(rafId); };
  }

  const api = {
    STORAGE_KEY,
    THEMES,
    THEME_IDS,
    getTheme,
    getThemeGroups,
    isSpecialTheme,
    getSpecialMode,
    setSpecialAlert,
    setNervAlert: setSpecialAlert,
    populateThemeSelect,
    applyThemeVars,
    renderBackdropFrame,
    startBackdrop
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.Chess16Themes = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
