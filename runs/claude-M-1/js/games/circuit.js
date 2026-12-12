/* CIRCUIT — rotate board tiles until every LED is powered.
   Boards are random spanning trees, so every board has exactly one solution. */
(function () {
  'use strict';
  const N = 1, E = 2, S = 4, Wd = 8;
  const DIRS = [[0, -1, N, S], [1, 0, E, Wd], [0, 1, S, N], [-1, 0, Wd, E]];
  const rotCW = (m) => ((m << 1) | (m >> 3)) & 15;
  const SIZES = [[4, 4], [5, 4], [5, 5], [6, 5], [6, 6], [7, 6], [8, 6], [8, 7], [9, 7]];

  function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

  const game = {
    id: 'circuit', title: 'CIRCUIT', tagline: 'ROUTE POWER TO EVERY LED', color: '#3f8f6b', shade: '#2b6b4f',
    blurb: 'Puzzle. Turn the traces until current reaches every LED. Boards grow as you clear them.',
    controls: [['D-pad', 'move cursor'], ['A', 'turn clockwise'], ['B', 'turn anticlockwise'], ['Start', 'pause']],

    icon(api, x, y, sel) {
      const g = api.gfx, c = sel ? 0 : 3, m = sel ? 1 : 2;
      g.rect(x + 1, y + 5, 7, 2, c); g.rect(x + 6, y + 1, 2, 6, c); g.rect(x + 6, y + 1, 6, 2, m);
      g.rect(x + 10, y + 1, 2, 9, m); g.circ(x + 11, y + 9, 1, c); g.rect(x, y + 4, 2, 4, c);
    },

    init(api) {
      this.level = 1; this.score = 0; this.newBoard(api);
    },

    newBoard(api) {
      const [cols, rows] = SIZES[Math.min(this.level - 1, SIZES.length - 1)];
      this.cols = cols; this.rows = rows;
      this.T = (cols <= 6 && rows <= 6) ? 20 : 16;
      this.ox = Math.floor((160 - cols * this.T) / 2);
      this.oy = 16 + Math.floor((128 - rows * this.T) / 2);
      const R = rng((Date.now() ^ (this.level * 7919)) >>> 0);
      const n = cols * rows, sol = new Uint8Array(n), seen = new Uint8Array(n);
      this.src = Math.floor(rows / 2) * cols + Math.floor(cols / 2);
      // randomised Prim's: grow the tree from the source
      const frontier = [];
      const addF = (i) => {
        const x = i % cols, y = (i / cols) | 0;
        DIRS.forEach(([dx, dy, a, b]) => {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < cols && ny < rows && !seen[ny * cols + nx]) frontier.push([i, ny * cols + nx, a, b]);
        });
      };
      seen[this.src] = 1; addF(this.src);
      while (frontier.length) {
        const k = Math.floor(R() * frontier.length);
        const [from, to, a, b] = frontier.splice(k, 1)[0];
        if (seen[to]) continue;
        // discourage 4-way junctions so boards read clearly
        const deg = [N, E, S, Wd].filter((d) => sol[from] & d).length;
        if (deg >= 3 && R() < 0.85 && frontier.some((f) => !seen[f[1]])) { frontier.push([from, to, a, b]); continue; }
        sol[from] |= a; sol[to] |= b; seen[to] = 1; addF(to);
      }
      this.sol = sol;
      this.tiles = new Uint8Array(n);
      this.par = 0;
      for (let i = 0; i < n; i++) {
        let m = sol[i], r = Math.floor(R() * 4);
        if (i === this.src) r = 0;
        for (let k = 0; k < r; k++) m = rotCW(m);
        this.tiles[i] = m;
        this.par += this.minTurns(m, sol[i]);
      }
      if (this.par < 3) return this.newBoard(api);
      this.cx = Math.floor(cols / 2); this.cy = Math.max(0, Math.floor(rows / 2) - 1);
      this.moves = 0; this.solved = false; this.solvedT = 0; this.t = 0; this.flash = {};
      this.computePower();
    },

    minTurns(m, target) {
      let best = 9;
      for (let k = 0; k < 4; k++) { if (m === target) best = Math.min(best, Math.min(k, 4 - k)); m = rotCW(m); }
      return best;
    },

    computePower() {
      const { cols, rows, tiles } = this;
      const p = new Uint8Array(cols * rows);
      const q = [this.src]; p[this.src] = 1;
      while (q.length) {
        const i = q.pop(), x = i % cols, y = (i / cols) | 0;
        DIRS.forEach(([dx, dy, a, b]) => {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) return;
          const j = ny * cols + nx;
          if (!p[j] && (tiles[i] & a) && (tiles[j] & b)) { p[j] = 1; q.push(j); }
        });
      }
      this.power = p;
      let leds = 0, lit = 0;
      for (let i = 0; i < p.length; i++) {
        const deg = [N, E, S, Wd].filter((d) => this.sol[i] & d).length;
        if (deg === 1 && i !== this.src) { leds++; if (p[i]) lit++; }
      }
      this.leds = leds; this.lit = lit;
      return p.every((v) => v === 1);
    },

    update(api) {
      const I = api.input.pressed, A = api.audio;
      this.t++;
      if (this.solved) {
        this.solvedT++;
        if (this.solvedT > 70 && (I.a || I.start)) { this.level++; A.sfx('select'); this.newBoard(api); }
        if (this.solvedT > 70 && I.b) api.sys.exitToMenu();
        return;
      }
      if (I.left) { this.cx = (this.cx + this.cols - 1) % this.cols; A.sfx('move'); }
      if (I.right) { this.cx = (this.cx + 1) % this.cols; A.sfx('move'); }
      if (I.up) { this.cy = (this.cy + this.rows - 1) % this.rows; A.sfx('move'); }
      if (I.down) { this.cy = (this.cy + 1) % this.rows; A.sfx('move'); }
      const i = this.cy * this.cols + this.cx;
      if (I.a || I.b) {
        if (i === this.src) { A.note(0, 160, 0.08, { vol: 0.3 }); return; }
        let m = this.tiles[i];
        m = I.a ? rotCW(m) : rotCW(rotCW(rotCW(m)));
        this.tiles[i] = m; this.moves++;
        this.flash[i] = 6;
        const before = this.lit;
        const done = this.computePower();
        A.note(2, 3000, 0.03, { vol: 0.35 });
        if (this.lit > before) A.note(0, 660 + this.lit * 40, 0.08, { vol: 0.35, slide: 990 + this.lit * 40 });
        if (done) {
          this.solved = true; this.solvedT = 0;
          const bonus = Math.max(0, this.par * 2 - this.moves) * 10;
          this.gained = 100 * this.level + bonus;
          this.score += this.gained;
          this.newBest = api.sys.submitScore('circuit', this.score);
          A.seq(0, [72, 76, 79, 84], 0.08, { vol: 0.45 });
          A.seq(1, [60, 64, 67, 72], 0.08, { vol: 0.3 });
        }
      }
    },

    drawTile(g, i, x, y, T, powered, t) {
      const m = this.tiles[i], c = T / 2 | 0, w = T >= 20 ? 4 : 3, h = w >> 1;
      const col = powered ? 3 : 1;
      // board texture
      g.pset(x, y, 1); g.pset(x + T - 1, y, 1); g.pset(x, y + T - 1, 1); g.pset(x + T - 1, y + T - 1, 1);
      if (m & N) g.rect(x + c - h, y, w, c + h, col);
      if (m & S) g.rect(x + c - h, y + c - h, w, T - c + h, col);
      if (m & Wd) g.rect(x, y + c - h, c + h, w, col);
      if (m & E) g.rect(x + c - h, y + c - h, T - c + h, w, col);
      const deg = [N, E, S, Wd].filter((d) => this.sol[i] & d).length;
      if (i === this.src) {
        // battery: dark cell with a terminal nub and three charge bars that pulse in sequence
        const bx = x + c - 7, by = y + c - 4;
        g.rect(bx, by, 13, 9, 3); g.rect(bx + 13, by + 2, 2, 5, 3);
        for (let k = 0; k < 3; k++) g.rect(bx + 2 + k * 4, by + 2, 2, 5, ((t >> 4) % 4) > k ? 0 : 1);
      } else if (deg === 1) {
        // LED
        if (powered) {
          g.circ(x + c, y + c, T >= 20 ? 5 : 4, 3);
          g.circ(x + c, y + c, 1, 0);
          if ((t >> 3) & 1) { g.pset(x + 2, y + 2, 2); g.pset(x + T - 3, y + 2, 2); g.pset(x + 2, y + T - 3, 2); g.pset(x + T - 3, y + T - 3, 2); }
        } else {
          g.circ(x + c, y + c, T >= 20 ? 5 : 4, 0);
          g.circb(x + c, y + c, T >= 20 ? 5 : 4, 2);
        }
      } else {
        g.rect(x + c - h - 1, y + c - h - 1, w + 2, w + 2, powered ? 3 : 2);
        g.pset(x + c - h + (w >> 1) - 1, y + c - h + (w >> 1) - 1, 0);
      }
    },

    draw(api) {
      const g = api.gfx, T = this.T, t = this.t;
      g.cls(0);
      // header
      g.rect(0, 0, 160, 13, 3);
      g.text('CIRCUIT', 4, 4, 0);
      g.text('LV ' + this.level, 44, 4, 1);
      g.text('LED ' + this.lit + '/' + this.leds, 70, 4, 0);
      g.text('MOVES ' + this.moves, 156, 4, 1, { align: 'right' });
      // board
      g.rectb(this.ox - 2, this.oy - 2, this.cols * T + 4, this.rows * T + 4, 2);
      for (let y = 0; y < this.rows; y++) for (let x = 0; x < this.cols; x++) {
        const i = y * this.cols + x, px = this.ox + x * T, py = this.oy + y * T;
        if (!this.solved && x === this.cx && y === this.cy) g.dither(px + 1, py + 1, T - 2, T - 2, 1, 2);
        if (this.flash[i]) { g.rect(px + 1, py + 1, T - 2, T - 2, 1); this.flash[i]--; }
        this.drawTile(g, i, px, py, T, this.power[i], t);
      }
      // current pulses travelling along powered traces
      if (!this.solved) {
        const phase = (t >> 2) % T;
        for (let i = 0; i < this.power.length; i++) {
          if (!this.power[i]) continue;
          const px = this.ox + (i % this.cols) * T, py = this.oy + ((i / this.cols) | 0) * T, c = T >> 1, m = this.tiles[i];
          if (m & E && phase > c) g.pset(px + phase, py + c, 0);
          if (m & S && phase > c) g.pset(px + c, py + phase, 0);
          if (m & Wd && phase < c) g.pset(px + phase, py + c, 0);
          if (m & N && phase < c) g.pset(px + c, py + phase, 0);
        }
      }
      // cursor
      if (!this.solved) {
        const px = this.ox + this.cx * T, py = this.oy + this.cy * T, b = (t >> 4) & 1 ? 0 : 1, L = 5, c = 3;
        const x0 = px - 1 - b, y0 = py - 1 - b, x1 = px + T + b, y1 = py + T + b;
        g.rect(x0, y0, L, 1, c); g.rect(x0, y0, 1, L, c);
        g.rect(x1 - L + 1, y0, L, 1, c); g.rect(x1, y0, 1, L, c);
        g.rect(x0, y1, L, 1, c); g.rect(x0, y1 - L + 1, 1, L, c);
        g.rect(x1 - L + 1, y1, L, 1, c); g.rect(x1, y1 - L + 1, 1, L, c);
      }
      if (this.solved && this.solvedT > 55) {
        const y = 52;
        g.rect(20, y, 120, 44, 0); g.rectb(20, y, 120, 44, 3); g.rectb(22, y + 2, 116, 40, 2);
        g.text('BOARD LIVE', 80, y + 7, 3, { align: 'center', scale: 2 });
        g.text('+' + this.gained + '   SCORE ' + this.score, 80, y + 21, 2, { align: 'center' });
        g.text(this.newBest ? 'NEW BEST!' : 'PAR ' + this.par + '  MOVES ' + this.moves, 80, y + 28, 2, { align: 'center' });
        if ((this.solvedT >> 4) & 1) g.text('A: NEXT BOARD', 80, y + 35, 3, { align: 'center' });
      }
    }
  };
  window.PA.sys.register(game);
})();
