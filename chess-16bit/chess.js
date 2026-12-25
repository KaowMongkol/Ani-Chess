(function (root) {
  'use strict';

  const WHITE = 'w';
  const BLACK = 'b';
  const FILES = 'abcdefgh';

  const PIECE_VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };

  // Piece-square tables from White's perspective (row 0 = rank 8, row 7 = rank 1)
  const PST = {
    p: [
      [0, 0, 0, 0, 0, 0, 0, 0],
      [50, 50, 50, 50, 50, 50, 50, 50],
      [10, 10, 20, 30, 30, 20, 10, 10],
      [5, 5, 10, 25, 25, 10, 5, 5],
      [0, 0, 0, 20, 20, 0, 0, 0],
      [5, -5, -10, 0, 0, -10, -5, 5],
      [5, 10, 10, -20, -20, 10, 10, 5],
      [0, 0, 0, 0, 0, 0, 0, 0]
    ],
    n: [
      [-50, -40, -30, -30, -30, -30, -40, -50],
      [-40, -20, 0, 0, 0, 0, -20, -40],
      [-30, 0, 10, 15, 15, 10, 0, -30],
      [-30, 5, 15, 20, 20, 15, 5, -30],
      [-30, 0, 15, 20, 20, 15, 0, -30],
      [-30, 5, 10, 15, 15, 10, 5, -30],
      [-40, -20, 0, 5, 5, 0, -20, -40],
      [-50, -40, -30, -30, -30, -30, -40, -50]
    ],
    b: [
      [-20, -10, -10, -10, -10, -10, -10, -20],
      [-10, 0, 0, 0, 0, 0, 0, -10],
      [-10, 0, 5, 10, 10, 5, 0, -10],
      [-10, 5, 5, 10, 10, 5, 5, -10],
      [-10, 0, 10, 10, 10, 10, 0, -10],
      [-10, 10, 10, 10, 10, 10, 10, -10],
      [-10, 5, 0, 0, 0, 0, 5, -10],
      [-20, -10, -10, -10, -10, -10, -10, -20]
    ],
    r: [
      [0, 0, 0, 0, 0, 0, 0, 0],
      [5, 10, 10, 10, 10, 10, 10, 5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [0, 0, 0, 5, 5, 0, 0, 0]
    ],
    q: [
      [-20, -10, -10, -5, -5, -10, -10, -20],
      [-10, 0, 0, 0, 0, 0, 0, -10],
      [-10, 0, 5, 5, 5, 5, 0, -10],
      [-5, 0, 5, 5, 5, 5, 0, -5],
      [0, 0, 5, 5, 5, 5, 0, -5],
      [-10, 5, 5, 5, 5, 5, 0, -10],
      [-10, 0, 5, 0, 0, 0, 0, -10],
      [-20, -10, -10, -5, -5, -10, -10, -20]
    ],
    k: [
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-20, -30, -30, -40, -40, -30, -30, -20],
      [-10, -20, -20, -20, -20, -20, -20, -10],
      [20, 20, 0, 0, 0, 0, 20, 20],
      [20, 30, 10, 0, 0, 10, 30, 20]
    ]
  };

  function inBounds(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }

  function opp(color) {
    return color === WHITE ? BLACK : WHITE;
  }

  function sqName(r, c) {
    return FILES[c] + (8 - r);
  }

  function createInitialBoard() {
    const back = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
    const board = Array.from({ length: 8 }, () => Array(8).fill(null));
    for (let c = 0; c < 8; c++) {
      board[0][c] = { color: BLACK, type: back[c] };
      board[1][c] = { color: BLACK, type: 'p' };
      board[6][c] = { color: WHITE, type: 'p' };
      board[7][c] = { color: WHITE, type: back[c] };
    }
    return board;
  }

  function cloneBoard(board) {
    return board.map(row => row.map(cell => (cell ? { color: cell.color, type: cell.type } : null)));
  }

  function createGame() {
    return {
      board: createInitialBoard(),
      turn: WHITE,
      castling: { wK: true, wQ: true, bK: true, bQ: true },
      ep: null, // { r, c } target square behind double-pushed pawn
      halfmove: 0,
      fullmove: 1,
      history: [],
      captured: { w: [], b: [] }
    };
  }

  function findKing(board, color) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && p.color === color && p.type === 'k') return { r, c };
      }
    }
    return null;
  }

  function isSquareAttacked(board, r, c, byColor) {
    // Pawn attacks
    const pawnDir = byColor === WHITE ? 1 : -1;
    for (const dc of [-1, 1]) {
      const pr = r + pawnDir, pc = c + dc;
      if (inBounds(pr, pc)) {
        const p = board[pr][pc];
        if (p && p.color === byColor && p.type === 'p') return true;
      }
    }

    // Knight attacks
    const kSteps = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    for (const [dr, dc] of kSteps) {
      const nr = r + dr, nc = c + dc;
      if (inBounds(nr, nc)) {
        const p = board[nr][nc];
        if (p && p.color === byColor && p.type === 'n') return true;
      }
    }

    // King attacks
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const kr = r + dr, kc = c + dc;
        if (inBounds(kr, kc)) {
          const p = board[kr][kc];
          if (p && p.color === byColor && p.type === 'k') return true;
        }
      }
    }

    // Rook / Queen straight rays
    const straight = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (const [dr, dc] of straight) {
      let nr = r + dr, nc = c + dc;
      while (inBounds(nr, nc)) {
        const p = board[nr][nc];
        if (p) {
          if (p.color === byColor && (p.type === 'r' || p.type === 'q')) return true;
          break;
        }
        nr += dr; nc += dc;
      }
    }

    // Bishop / Queen diagonal rays
    const diag = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    for (const [dr, dc] of diag) {
      let nr = r + dr, nc = c + dc;
      while (inBounds(nr, nc)) {
        const p = board[nr][nc];
        if (p) {
          if (p.color === byColor && (p.type === 'b' || p.type === 'q')) return true;
          break;
        }
        nr += dr; nc += dc;
      }
    }

    return false;
  }

  function inCheck(board, color) {
    const k = findKing(board, color);
    if (!k) return false;
    return isSquareAttacked(board, k.r, k.c, opp(color));
  }

  function getAttackersOfSquare(board, r, c, byColor) {
    const list = [];
    const pawnDir = byColor === WHITE ? 1 : -1;
    for (const dc of [-1, 1]) {
      const pr = r + pawnDir, pc = c + dc;
      if (inBounds(pr, pc)) {
        const p = board[pr][pc];
        if (p && p.color === byColor && p.type === 'p') list.push({ r: pr, c: pc, piece: p });
      }
    }
    const kSteps = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    for (const [dr, dc] of kSteps) {
      const nr = r + dr, nc = c + dc;
      if (inBounds(nr, nc)) {
        const p = board[nr][nc];
        if (p && p.color === byColor && p.type === 'n') list.push({ r: nr, c: nc, piece: p });
      }
    }
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const kr = r + dr, kc = c + dc;
        if (inBounds(kr, kc)) {
          const p = board[kr][kc];
          if (p && p.color === byColor && p.type === 'k') list.push({ r: kr, c: kc, piece: p });
        }
      }
    }
    const rays = [
      [[-1, 0], [1, 0], [0, -1], [0, 1]],
      [[-1, -1], [-1, 1], [1, -1], [1, 1]]
    ];
    for (let kind = 0; kind < 2; kind++) {
      const want = kind === 0 ? 'r' : 'b';
      for (const [dr, dc] of rays[kind]) {
        let nr = r + dr, nc = c + dc;
        while (inBounds(nr, nc)) {
          const p = board[nr][nc];
          if (p) {
            if (p.color === byColor && (p.type === want || p.type === 'q')) {
              list.push({ r: nr, c: nc, piece: p });
            }
            break;
          }
          nr += dr; nc += dc;
        }
      }
    }
    return list;
  }

  // Returns winning pieces delivering checkmate (direct checkers first, then pieces sealing escape squares)
  function getCheckmateContributors(board, loserColor) {
    const k = findKing(board, loserColor);
    if (!k) return [];
    const winner = opp(loserColor);
    const seen = new Set();
    const out = [];
    const add = (entry, direct) => {
      const key = entry.r + ',' + entry.c;
      if (seen.has(key)) return;
      seen.add(key);
      out.push({ r: entry.r, c: entry.c, piece: entry.piece, direct });
    };

    for (const a of getAttackersOfSquare(board, k.r, k.c, winner)) {
      add(a, true);
    }

    // Remove checkmated king temporarily so X-ray rays across the king square also count
    const nb = cloneBoard(board);
    nb[k.r][k.c] = null;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = k.r + dr, nc = k.c + dc;
        if (!inBounds(nr, nc)) continue;
        const occ = board[nr][nc];
        if (occ && occ.color === loserColor) continue;
        for (const a of getAttackersOfSquare(nb, nr, nc, winner)) {
          add(a, false);
        }
      }
    }
    return out;
  }

  function createCustomGame(placements, turn, mateHint) {
    const board = Array.from({ length: 8 }, () => Array(8).fill(null));
    for (const [r, c, color, type] of placements) {
      board[r][c] = { color, type };
    }
    return {
      board,
      turn: turn || WHITE,
      castling: { wK: false, wQ: false, bK: false, bQ: false },
      ep: null,
      halfmove: 0,
      fullmove: 1,
      history: [],
      captured: { w: [], b: [] },
      mateHint: mateHint || null
    };
  }

  // Presets 1 move before checkmate with 1..5 winning pieces contributing to checkmate
  function createMateInOneGame(attackerCount) {
    const count = Math.max(1, Math.min(5, Number(attackerCount) || 2));

    if (count === 1) {
      // 1 piece: Back-rank Rook mate (Re1 -> Re8#)
      return createCustomGame([
        [0, 6, BLACK, 'k'], [1, 5, BLACK, 'p'], [1, 6, BLACK, 'p'], [1, 7, BLACK, 'p'],
        [7, 6, WHITE, 'k'], [7, 4, WHITE, 'r']
      ], WHITE, { fromR: 7, fromC: 4, toR: 0, toC: 4 });
    }

    if (count === 2) {
      // 2 pieces: Scholar's Mate (Qh5 -> Qxf7# supported by Bc4)
      let g = createGame();
      const seq = [
        [6, 4, 4, 4], [1, 4, 3, 4], [7, 5, 4, 2],
        [0, 1, 2, 2], [7, 3, 3, 7], [0, 6, 2, 5]
      ];
      for (const [fr, fc, tr, tc] of seq) {
        const m = getLegalMoves(g, fr, fc).find(mv => mv.toR === tr && mv.toC === tc);
        if (m) g = makeMove(g, m);
      }
      g.mateHint = { fromR: 3, fromC: 7, toR: 1, toC: 5 };
      return g;
    }

    if (count === 3) {
      // 3 pieces: Queen + Bishop + Knight (Qh5 -> Qxf7#)
      return createCustomGame([
        [0, 4, BLACK, 'k'], [0, 5, BLACK, 'n'], [1, 3, BLACK, 'p'], [1, 4, BLACK, 'p'], [1, 5, BLACK, 'p'],
        [7, 4, WHITE, 'k'], [3, 7, WHITE, 'q'], [4, 2, WHITE, 'b'], [1, 1, WHITE, 'n']
      ], WHITE, { fromR: 3, fromC: 7, toR: 1, toC: 5 });
    }

    if (count === 4) {
      // 4 pieces: Queen + Rook + Bishop + Knight surrounding Ke5 (Qh3 -> Qf5#)
      return createCustomGame([
        [3, 4, BLACK, 'k'],
        [7, 4, WHITE, 'k'], [5, 7, WHITE, 'q'], [2, 0, WHITE, 'r'], [6, 2, WHITE, 'b'], [5, 1, WHITE, 'n']
      ], WHITE, { fromR: 5, fromC: 7, toR: 3, toC: 5 });
    }

    // 5 pieces: Queen + Rook + Bishop + Knight + Pawn surrounding Ke5 (Qh3 -> Qf5#)
    return createCustomGame([
      [3, 4, BLACK, 'k'],
      [7, 4, WHITE, 'k'], [5, 7, WHITE, 'q'], [2, 0, WHITE, 'r'], [6, 2, WHITE, 'b'], [5, 1, WHITE, 'n'], [4, 2, WHITE, 'p']
    ], WHITE, { fromR: 5, fromC: 7, toR: 3, toC: 5 });
  }

  function pseudoMovesForSquare(state, r, c) {
    const board = state.board;
    const piece = board[r][c];
    if (!piece) return [];
    const moves = [];
    const color = piece.color;
    const enemy = opp(color);

    const push = (tr, tc, extra) => {
      moves.push(Object.assign({ fromR: r, fromC: c, toR: tr, toC: tc }, extra || {}));
    };

    if (piece.type === 'p') {
      const dir = color === WHITE ? -1 : 1;
      const startRow = color === WHITE ? 6 : 1;
      const promoRow = color === WHITE ? 0 : 7;
      const r1 = r + dir;

      if (inBounds(r1, c) && !board[r1][c]) {
        if (r1 === promoRow) {
          for (const promo of ['q', 'r', 'b', 'n']) push(r1, c, { promo });
        } else {
          push(r1, c);
          const r2 = r + dir * 2;
          if (r === startRow && !board[r2][c]) {
            push(r2, c, { doublePush: true });
          }
        }
      }

      for (const dc of [-1, 1]) {
        const tc = c + dc;
        if (!inBounds(r1, tc)) continue;
        const target = board[r1][tc];
        if (target && target.color === enemy) {
          if (r1 === promoRow) {
            for (const promo of ['q', 'r', 'b', 'n']) push(r1, tc, { promo, capture: true });
          } else {
            push(r1, tc, { capture: true });
          }
        } else if (state.ep && state.ep.r === r1 && state.ep.c === tc) {
          push(r1, tc, { ep: true, capture: true });
        }
      }
      return moves;
    }

    if (piece.type === 'n') {
      const steps = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
      for (const [dr, dc] of steps) {
        const nr = r + dr, nc = c + dc;
        if (!inBounds(nr, nc)) continue;
        const t = board[nr][nc];
        if (!t || t.color === enemy) push(nr, nc, { capture: !!t });
      }
      return moves;
    }

    if (piece.type === 'b' || piece.type === 'r' || piece.type === 'q') {
      const dirs = [];
      if (piece.type === 'b' || piece.type === 'q') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
      if (piece.type === 'r' || piece.type === 'q') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        while (inBounds(nr, nc)) {
          const t = board[nr][nc];
          if (!t) {
            push(nr, nc);
          } else {
            if (t.color === enemy) push(nr, nc, { capture: true });
            break;
          }
          nr += dr; nc += dc;
        }
      }
      return moves;
    }

    if (piece.type === 'k') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr, nc = c + dc;
          if (!inBounds(nr, nc)) continue;
          const t = board[nr][nc];
          if (!t || t.color === enemy) push(nr, nc, { capture: !!t });
        }
      }

      // Castling
      const homeRow = color === WHITE ? 7 : 0;
      if (r === homeRow && c === 4 && !isSquareAttacked(board, r, c, enemy)) {
        const canK = color === WHITE ? state.castling.wK : state.castling.bK;
        const canQ = color === WHITE ? state.castling.wQ : state.castling.bQ;
        if (
          canK &&
          !board[homeRow][5] &&
          !board[homeRow][6] &&
          board[homeRow][7] &&
          board[homeRow][7].color === color &&
          board[homeRow][7].type === 'r' &&
          !isSquareAttacked(board, homeRow, 5, enemy) &&
          !isSquareAttacked(board, homeRow, 6, enemy)
        ) {
          push(homeRow, 6, { castle: 'K' });
        }
        if (
          canQ &&
          !board[homeRow][3] &&
          !board[homeRow][2] &&
          !board[homeRow][1] &&
          board[homeRow][0] &&
          board[homeRow][0].color === color &&
          board[homeRow][0].type === 'r' &&
          !isSquareAttacked(board, homeRow, 3, enemy) &&
          !isSquareAttacked(board, homeRow, 2, enemy)
        ) {
          push(homeRow, 2, { castle: 'Q' });
        }
      }
    }

    return moves;
  }

  function applyMoveOnBoard(board, move) {
    const nb = cloneBoard(board);
    const piece = nb[move.fromR][move.fromC];
    nb[move.fromR][move.fromC] = null;

    if (move.ep) {
      nb[move.fromR][move.toC] = null;
    }

    if (move.castle === 'K') {
      nb[move.fromR][5] = nb[move.fromR][7];
      nb[move.fromR][7] = null;
    } else if (move.castle === 'Q') {
      nb[move.fromR][3] = nb[move.fromR][0];
      nb[move.fromR][0] = null;
    }

    nb[move.toR][move.toC] = move.promo ? { color: piece.color, type: move.promo } : piece;
    return nb;
  }

  function getLegalMoves(state, onlyR, onlyC) {
    const moves = [];
    for (let r = 0; r < 8; r++) {
      if (onlyR !== undefined && r !== onlyR) continue;
      for (let c = 0; c < 8; c++) {
        if (onlyC !== undefined && c !== onlyC) continue;
        const p = state.board[r][c];
        if (!p || p.color !== state.turn) continue;
        const pseudo = pseudoMovesForSquare(state, r, c);
        for (const m of pseudo) {
          const nb = applyMoveOnBoard(state.board, m);
          if (!inCheck(nb, state.turn)) {
            moves.push(m);
          }
        }
      }
    }
    return moves;
  }

  function formatMoveLabel(state, move, nextState) {
    if (move.castle === 'K') return 'O-O';
    if (move.castle === 'Q') return 'O-O-O';
    const piece = state.board[move.fromR][move.fromC];
    const pChar = piece.type === 'p' ? '' : piece.type.toUpperCase();
    const cap = move.capture ? 'x' : '';
    const fromPrefix = piece.type === 'p' && move.capture ? FILES[move.fromC] : '';
    const dest = sqName(move.toR, move.toC);
    const promo = move.promo ? '=' + move.promo.toUpperCase() : '';
    let suffix = '';
    if (inCheck(nextState.board, nextState.turn)) {
      suffix = getLegalMoves(nextState).length === 0 ? '#' : '+';
    }
    return pChar + fromPrefix + cap + dest + promo + suffix;
  }

  function makeMove(state, move) {
    const piece = state.board[move.fromR][move.fromC];
    const capturedPiece = move.ep
      ? state.board[move.fromR][move.toC]
      : state.board[move.toR][move.toC];

    const castling = Object.assign({}, state.castling);
    if (piece.type === 'k') {
      if (piece.color === WHITE) { castling.wK = false; castling.wQ = false; }
      else { castling.bK = false; castling.bQ = false; }
    }
    if (piece.type === 'r') {
      if (move.fromR === 7 && move.fromC === 7) castling.wK = false;
      if (move.fromR === 7 && move.fromC === 0) castling.wQ = false;
      if (move.fromR === 0 && move.fromC === 7) castling.bK = false;
      if (move.fromR === 0 && move.fromC === 0) castling.bQ = false;
    }
    if (capturedPiece && capturedPiece.type === 'r') {
      if (move.toR === 7 && move.toC === 7) castling.wK = false;
      if (move.toR === 7 && move.toC === 0) castling.wQ = false;
      if (move.toR === 0 && move.toC === 7) castling.bK = false;
      if (move.toR === 0 && move.toC === 0) castling.bQ = false;
    }

    const nextBoard = applyMoveOnBoard(state.board, move);
    const ep = move.doublePush
      ? { r: (move.fromR + move.toR) / 2, c: move.fromC }
      : null;

    const captured = {
      w: state.captured.w.slice(),
      b: state.captured.b.slice()
    };
    if (capturedPiece) {
      captured[piece.color].push(capturedPiece.type);
    }

    const snapshot = {
      board: state.board,
      turn: state.turn,
      castling: state.castling,
      ep: state.ep,
      halfmove: state.halfmove,
      fullmove: state.fullmove,
      captured: state.captured,
      lastMove: state.lastMove || null
    };

    const nextState = {
      board: nextBoard,
      turn: opp(state.turn),
      castling,
      ep,
      halfmove: piece.type === 'p' || capturedPiece ? 0 : state.halfmove + 1,
      fullmove: state.turn === BLACK ? state.fullmove + 1 : state.fullmove,
      captured,
      lastMove: { fromR: move.fromR, fromC: move.fromC, toR: move.toR, toC: move.toC },
      history: state.history.slice()
    };

    const notation = formatMoveLabel(state, move, nextState);
    nextState.history.push({ snapshot, move, notation });
    return nextState;
  }

  function undoMove(state) {
    if (state.history.length === 0) return state;
    const prev = state.history[state.history.length - 1].snapshot;
    return {
      board: cloneBoard(prev.board),
      turn: prev.turn,
      castling: Object.assign({}, prev.castling),
      ep: prev.ep ? Object.assign({}, prev.ep) : null,
      halfmove: prev.halfmove,
      fullmove: prev.fullmove,
      captured: { w: prev.captured.w.slice(), b: prev.captured.b.slice() },
      lastMove: prev.lastMove,
      history: state.history.slice(0, -1)
    };
  }

  function hasInsufficientMaterial(board) {
    const pieces = { w: [], b: [] };
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && p.type !== 'k') pieces[p.color].push({ type: p.type, colorSq: (r + c) % 2 });
      }
    }
    const w = pieces.w, b = pieces.b;
    if (w.length === 0 && b.length === 0) return true;
    if (w.length === 0 && b.length === 1 && (b[0].type === 'n' || b[0].type === 'b')) return true;
    if (b.length === 0 && w.length === 1 && (w[0].type === 'n' || w[0].type === 'b')) return true;
    if (w.length === 1 && b.length === 1 && w[0].type === 'b' && b[0].type === 'b' && w[0].colorSq === b[0].colorSq) return true;
    return false;
  }

  function getStatus(state) {
    const legal = getLegalMoves(state);
    const check = inCheck(state.board, state.turn);
    if (legal.length === 0) {
      if (check) return { over: true, result: opp(state.turn), reason: 'checkmate', check: true };
      return { over: true, result: 'draw', reason: 'stalemate', check: false };
    }
    if (state.halfmove >= 100) return { over: true, result: 'draw', reason: '50-move', check };
    if (hasInsufficientMaterial(state.board)) return { over: true, result: 'draw', reason: 'material', check };
    return { over: false, result: null, reason: null, check };
  }

  function evaluateBoard(board) {
    let score = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (!p) continue;
        const pstRow = p.color === WHITE ? r : 7 - r;
        const val = PIECE_VALUE[p.type] + PST[p.type][pstRow][c];
        score += p.color === WHITE ? val : -val;
      }
    }
    return score;
  }

  function orderMoves(state, moves) {
    return moves.slice().sort((a, b) => {
      const scoreA = (a.capture ? 10 : 0) + (a.promo ? 9 : 0);
      const scoreB = (b.capture ? 10 : 0) + (b.promo ? 9 : 0);
      return scoreB - scoreA;
    });
  }

  function minimax(state, depth, alpha, beta, maximizing) {
    const legal = getLegalMoves(state);
    if (legal.length === 0) {
      if (inCheck(state.board, state.turn)) {
        return maximizing ? -99000 - depth : 99000 + depth;
      }
      return 0;
    }
    if (depth === 0) return evaluateBoard(state.board);

    const ordered = orderMoves(state, legal);
    if (maximizing) {
      let best = -Infinity;
      for (const m of ordered) {
        const next = makeMove(state, m);
        const val = minimax(next, depth - 1, alpha, beta, false);
        if (val > best) best = val;
        if (best > alpha) alpha = best;
        if (beta <= alpha) break;
      }
      return best;
    } else {
      let best = Infinity;
      for (const m of ordered) {
        const next = makeMove(state, m);
        const val = minimax(next, depth - 1, alpha, beta, true);
        if (val < best) best = val;
        if (best < beta) beta = best;
        if (beta <= alpha) break;
      }
      return best;
    }
  }

  function pickBestMove(state, depth) {
    const legal = getLegalMoves(state);
    if (legal.length === 0) return null;
    const maximizing = state.turn === WHITE;
    const ordered = orderMoves(state, legal);
    let bestMoves = [];
    let bestScore = maximizing ? -Infinity : Infinity;

    for (const m of ordered) {
      const next = makeMove(state, m);
      const score = minimax(next, (depth || 2) - 1, -Infinity, Infinity, !maximizing);
      if (maximizing) {
        if (score > bestScore) { bestScore = score; bestMoves = [m]; }
        else if (score === bestScore) { bestMoves.push(m); }
      } else {
        if (score < bestScore) { bestScore = score; bestMoves = [m]; }
        else if (score === bestScore) { bestMoves.push(m); }
      }
    }
    return bestMoves[Math.floor(Math.random() * bestMoves.length)];
  }

  const api = {
    WHITE,
    BLACK,
    createGame,
    getLegalMoves,
    makeMove,
    undoMove,
    getStatus,
    inCheck,
    findKing,
    getCheckmateContributors,
    createMateInOneGame,
    pickBestMove,
    sqName
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.Chess16 = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
