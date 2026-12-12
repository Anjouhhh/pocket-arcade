/* SPARK — run a pulse of current along the board. Jump the gaps, avoid the parts. */
(function () {
  'use strict';
  const G = 0.32, JV = -4.5, COYOTE = 6, BUFFER = 7;
  const SPARK = [
    ['..3.3..', '.33333.', '3301033', '.31013.', '3301033', '.33333.', '..3.3..'],
    ['.3...3.', '..333..', '.30103.', '3310133', '.30103.', '..333..', '.3...3.']
  ];
  const BUG = [
    ['.3333333.', '331213103', '331213133', '.3333333.', '.3..3..3.', '3..3..3..'],
    ['.3333333.', '331213103', '331213133', '.3333333.', '.3..3..3.', '..3..3..3']
  ];

  const hash = (n) => { n = (n ^ 61) ^ (n >>> 16); n = n + (n << 3); n ^= n >>> 4; n = Math.imul(n, 0x27d4eb2d); return (n ^ (n >>> 15)) >>> 0; };

  const game = {
    id: 'spark', title: 'SPARK', tagline: 'JUMP THE GAPS, DODGE PARTS', color: '#d9a43a', shade: '#a87a22',
    blurb: 'Runner. A pulse of current races along the board. Jump the gaps, clear the capacitors, collect the bits.',
    controls: [['A or up', 'jump (hold for higher)'], ['Down', 'drop faster'], ['Start', 'pause']],

    icon(api, x, y, sel) {
      const g = api.gfx, c = sel ? 0 : 3, m = sel ? 1 : 2;
      g.rect(x, y + 10, 6, 2, c); g.rect(x + 10, y + 8, 7, 2, c);
      g.spr(SPARK[0], x + 4, y + 1, false, sel ? [3, 2, 1, 0] : null);
      g.pset(x + 2, y + 6, m); g.pset(x + 1, y + 5, m);
    },

    init() { this.state = 'title'; this.t = 0; this.reset(); },

    reset() {
      this.p = { x: 0, y: 112, vy: 0, ground: true, coyote: 0, buffer: 0, jumping: false };
      this.cam = -40; this.dist = 0; this.bits = 0; this.spd = 1.5;
      this.plats = [{ x: -60, w: 260, y: 112 }];
      this.obs = []; this.coins = []; this.parts = []; this.trail = [];
      this.genX = 200; this.lastY = 112;
      this.deadT = 0;
      while (this.genX < 400) this.gen();
    },

    gen() {
      const d = this.genX;
      const spd = Math.min(3.3, 1.5 + d / 3200);
      const air = 2 * -JV / G;
      const maxGap = Math.max(18, 0.6 * spd * air);
      const gap = Math.round(14 + Math.random() * (maxGap - 14));
      let y = this.lastY + Math.round(-16 + Math.random() * 36);
      y = Math.max(72, Math.min(124, y));
      const w = Math.round(40 + Math.random() * (d < 800 ? 90 : 130));
      const x = this.genX + gap;
      this.plats.push({ x, w, y });
      // bits arc over the gap
      const prevY = this.lastY;
      if (Math.random() < 0.7) {
        const n = 3;
        for (let k = 0; k < n; k++) {
          const tt = (k + 1) / (n + 1);
          this.coins.push({ x: this.genX + gap * tt, y: Math.min(prevY, y) - 16 - Math.sin(tt * Math.PI) * 14, got: false });
        }
      }
      // hazards on the platform
      const difficulty = Math.min(1, d / 5000);
      // fairness: a full jump covers about spd * 28 px, so keep hazards clear of the landing
      // zone, the take-off edge, and at least one jump-length apart
      const jumpLen = spd * 28;
      // a full jump started right at a hazard must still land on this platform
      if (w > jumpLen * 1.6 + 18 && d > 500) {
        let ox = x + Math.max(18, jumpLen * 0.75);
        while (ox < x + w - Math.max(16, jumpLen * 0.85)) {
          const r = Math.random();
          if (r < 0.28 + difficulty * 0.3) {
            if (d > 1400 && Math.random() < 0.35 + difficulty * 0.3) {
              this.obs.push({ type: 'bug', x: ox, y: y - 6, w: 9, h: 6, min: ox - 12, max: ox + 12, dir: Math.random() < 0.5 ? -1 : 1 });
            } else {
              const h = 7 + Math.round(Math.random() * (3 + difficulty * 5));
              this.obs.push({ type: 'cap', x: ox, y: y - h, w: 7, h });
            }
            ox += jumpLen + 14 + Math.random() * 30;
          } else {
            if (Math.random() < 0.4) this.coins.push({ x: ox + 3, y: y - 10, got: false });
            ox += 22;
          }
        }
      }
      this.genX = x + w; this.lastY = y;
    },

    platformAt(x) { return this.plats.find((p) => x >= p.x && x <= p.x + p.w); },

    burst(x, y, n, spread) {
      for (let k = 0; k < n; k++) {
        const a = Math.random() * Math.PI * 2, s = Math.random() * spread;
        this.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1, life: 20 + Math.random() * 25 });
      }
    },

    die(api, why) {
      if (this.state !== 'run') return;
      this.state = 'dead'; this.deadT = 0; this.why = why;
      this.burst(this.p.x + 3, this.p.y - 3, 40, 2.6);
      api.audio.note(2, 1800, 0.5, { vol: 0.8, slide: 120 });
      api.audio.note(0, 330, 0.4, { vol: 0.4, slide: 60 });
      this.final = Math.floor(this.dist / 8) + this.bits * 25;
      this.newBest = api.sys.submitScore('spark', this.final);
    },

    update(api) {
      const I = api.input, A = api.audio;
      this.t++;
      this.parts.forEach((q) => { q.x += q.vx; q.y += q.vy; q.vy += 0.12; q.life--; });
      this.parts = this.parts.filter((q) => q.life > 0);

      if (this.state === 'title') {
        if (I.pressed.a || I.pressed.up) { this.state = 'run'; A.sfx('select'); }
        return;
      }
      if (this.state === 'dead') {
        this.deadT++;
        if (this.deadT > 45 && (I.pressed.a)) { this.reset(); this.state = 'run'; A.sfx('select'); }
        if (this.deadT > 45 && I.pressed.b) api.sys.exitToMenu();
        return;
      }
      const p = this.p;
      this.spd = Math.min(3.3, 1.5 + this.dist / 3200);
      const jumpPressed = I.pressed.a || I.pressed.up, jumpHeld = I.held.a || I.held.up;
      if (jumpPressed) p.buffer = BUFFER; else if (p.buffer > 0) p.buffer--;
      if (p.ground) p.coyote = COYOTE; else if (p.coyote > 0) p.coyote--;
      if (p.buffer > 0 && p.coyote > 0) {
        p.vy = JV; p.ground = false; p.coyote = 0; p.buffer = 0; p.jumping = true;
        A.note(0, 520, 0.12, { vol: 0.35, slide: 1040 });
      }
      if (p.jumping && !jumpHeld && p.vy < -1.7) { p.vy = -1.7; p.jumping = false; }
      if (p.vy >= 0) p.jumping = false;

      const nx = p.x + this.spd;
      // wall check: running into the side of a higher platform
      const ahead = this.plats.find((q) => nx + 6 >= q.x && p.x + 6 < q.x + 1 && q.y < p.y - 0.5);
      if (ahead) {
        // ledge forgiveness: feet within a few px of the top pop up onto it
        if (p.y - ahead.y <= (p.ground ? 4 : 7)) { p.y = ahead.y; p.vy = 0; p.ground = true; }
        else { p.x = ahead.x - 7; this.die(api, 'HIT A WALL'); return; }
      }
      p.x = nx; this.dist += this.spd;
      p.vy += G + (I.held.down && !p.ground ? 0.45 : 0);
      if (p.vy > 6) p.vy = 6;
      const ny = p.y + p.vy;
      const under = this.plats.find((q) => p.x + 5 >= q.x && p.x + 1 <= q.x + q.w && p.y <= q.y + 0.01 && ny >= q.y);
      if (under && p.vy >= 0) {
        if (!p.ground && p.vy > 2) { A.note(2, 600, 0.05, { vol: 0.3 }); this.burst(p.x + 3, under.y, 4, 0.8); }
        p.y = under.y; p.vy = 0; p.ground = true;
      } else {
        p.y = ny; p.ground = false;
      }
      if (p.y > 160) { this.die(api, 'FELL OFF THE BOARD'); return; }

      // obstacles
      this.obs.forEach((o) => {
        if (o.type === 'bug') { o.x += o.dir * 0.5; if (o.x < o.min || o.x > o.max) o.dir *= -1; }
      });
      const px0 = p.x + 1, px1 = p.x + 6, py0 = p.y - 6, py1 = p.y - 1;
      for (const o of this.obs) {
        if (px1 > o.x + 1 && px0 < o.x + o.w - 1 && py1 > o.y + 1 && py0 < o.y + o.h) {
          this.die(api, o.type === 'cap' ? 'SHORTED ON A CAPACITOR' : 'CAUGHT BY A RESISTOR BUG'); return;
        }
      }
      for (const c of this.coins) {
        if (!c.got && Math.abs(c.x - (p.x + 3)) < 6 && Math.abs(c.y - (p.y - 3)) < 7) {
          c.got = true; this.bits++;
          A.note(1, 1320, 0.06, { vol: 0.3 }); A.note(1, 1760, 0.08, { vol: 0.3, delay: 0.05 });
        }
      }
      this.trail.push([p.x + 1, p.y - 3]);
      if (this.trail.length > 10) this.trail.shift();

      // camera + generation + culling
      this.cam = p.x - 44;
      while (this.genX < this.cam + 340) this.gen();
      const cut = this.cam - 40;
      this.plats = this.plats.filter((q) => q.x + q.w > cut);
      this.obs = this.obs.filter((o) => o.x > cut);
      this.coins = this.coins.filter((c) => c.x > cut);
      if (this.t % 4 === 0 && p.ground) A.note(2, 5000, 0.015, { vol: 0.08 });
    },

    drawBackground(g) {
      const cam = this.cam * 0.35;
      const k0 = Math.floor(cam / 24) - 1;
      for (let k = k0; k < k0 + 9; k++) {
        const h = hash(k), x = Math.round(k * 24 - cam);
        const y = 22 + (h % 46);
        const len = 10 + (h >> 8) % 30;
        g.rect(x, y, len, 1, 1);
        if ((h >> 4) & 1) g.rect(x + len, y, 1, 18 + (h >> 12) % 20, 1);
        g.rectb(x - 1, y - 1, 3, 3, 1);
        if ((h >> 6) & 1) { g.rect(x + 8, 10 + (h >> 10) % 12, 7, 5, 1); }
      }
    },

    draw(api) {
      const g = api.gfx, cam = Math.round(this.cam), t = this.t;
      g.cls(0);
      this.drawBackground(g);
      // platforms
      for (const q of this.plats) {
        const x = Math.round(q.x - cam), y = q.y;
        if (x > 170 || x + q.w < -10) continue;
        g.dither(x + 1, y + 3, q.w - 2, 144 - y, 2, 1);
        g.rect(x, y + 3, 1, 144 - y, 2); g.rect(x + q.w - 1, y + 3, 1, 144 - y, 2);
        g.rect(x, y, q.w, 3, 3);
        g.rect(x - 2, y - 1, 4, 5, 3); g.rect(x + q.w - 2, y - 1, 4, 5, 3);
        g.pset(x - 1, y + 1, 0); g.pset(x + q.w, y + 1, 0);
        for (let vx = x + 12; vx < x + q.w - 6; vx += 16) { g.rect(vx, y + 1, 2, 1, 2); }
      }
      // coins
      for (const c of this.coins) {
        if (c.got) continue;
        const x = Math.round(c.x - cam), y = Math.round(c.y + Math.sin((t + c.x) * 0.12) * 1.5);
        const col = (t >> 3) & 1 ? 3 : 2;
        g.pset(x, y - 2, col); g.rect(x - 1, y - 1, 3, 1, col); g.rect(x - 2, y, 5, 1, col); g.rect(x - 1, y + 1, 3, 1, col); g.pset(x, y + 2, col);
        g.pset(x, y, 0);
      }
      // obstacles
      for (const o of this.obs) {
        const x = Math.round(o.x - cam), y = Math.round(o.y);
        if (o.type === 'cap') {
          // electrolytic capacitor: dark can, light polarity stripe, crimped top, pulsing charge
          g.rect(x, y, o.w, o.h, 3); g.rect(x + 1, y + 2, 2, o.h - 3, 1);
          g.rect(x - 1, y - 1, o.w + 2, 2, 3); g.rect(x + 1, y + 2, o.w - 2, 1, 2);
          if ((t >> 3) & 1) g.pset(x + 5, y + o.h - 3, 0);
          g.pset(x - 1, y - 1, 0); g.pset(x + o.w, y - 1, 0);
        } else {
          g.spr(BUG[(t >> 3) & 1], x, y, o.dir < 0);
        }
      }
      // trail + player
      if (this.state !== 'dead') {
        this.trail.forEach(([x, y], i) => { if (i % 2 === 0) g.pset(Math.round(x - cam - (10 - i)), Math.round(y + ((t + i) % 3) - 1), i > 5 ? 2 : 1); });
        g.spr(SPARK[(t >> 2) & 1], Math.round(this.p.x - cam), Math.round(this.p.y - 7));
      }
      this.parts.forEach((q) => g.pset(q.x - cam, q.y, q.life > 18 ? 3 : 2));
      // HUD
      const score = Math.floor(this.dist / 8) + this.bits * 25;
      g.rect(0, 0, 160, 9, 0);
      g.text(String(score).padStart(5, '0'), 3, 2, 3);
      g.text('BITS ' + this.bits, 40, 2, 2);
      g.text('BEST ' + Math.max(api.sys.hiscore('spark'), this.state === 'dead' ? this.final : 0), 157, 2, 2, { align: 'right' });
      g.rect(0, 9, Math.round((this.spd - 1.5) / 1.8 * 160), 1, 2);

      if (this.state === 'title') {
        g.rect(16, 30, 128, 52, 0); g.rectb(16, 30, 128, 52, 3);
        g.text('SPARK', 80, 37, 3, { align: 'center', scale: 3 });
        g.text('A: JUMP  HOLD: HIGHER', 80, 58, 2, { align: 'center' });
        g.text('DOWN: DROP FASTER', 80, 65, 2, { align: 'center' });
        if ((t >> 4) & 1) g.text('PRESS A TO RUN', 80, 73, 3, { align: 'center' });
      }
      if (this.state === 'dead' && this.deadT > 20) {
        g.rect(14, 34, 132, 58, 0); g.rectb(14, 34, 132, 58, 3); g.rectb(16, 36, 128, 54, 2);
        g.text('SHORT CIRCUIT', 80, 41, 3, { align: 'center', scale: 2 });
        g.text(this.why, 80, 55, 2, { align: 'center' });
        g.text('SCORE ' + this.final + (this.newBest ? '  NEW BEST!' : ''), 80, 64, 3, { align: 'center' });
        if (this.deadT > 45) {
          g.text('A: RUN AGAIN', 80, 74, (t >> 4) & 1 ? 3 : 2, { align: 'center' });
          g.text('B: MENU', 80, 81, 2, { align: 'center' });
        }
      }
    }
  };
  window.PA.sys.register(game);
})();
