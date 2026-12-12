/* DESCENT — fly a probe down to a landing pad. Gentle, upright and on the pad, or it's scrap. */
(function () {
  'use strict';
  const GRAV = 0.016, THRUST = 0.044, TURN = 0.055;
  const SAFE_VY = 0.55, SAFE_VX = 0.38, SAFE_ANG = 0.21;

  const SHIP = {
    body: [[-3, -6], [3, -6], [4, -2], [-4, -2]],
    legs: [[[-3, -2], [-5, 2]], [[3, -2], [5, 2]], [[-6, 2], [-4, 2]], [[4, 2], [6, 2]], [[-1, -2], [-1.5, 0]], [[1, -2], [1.5, 0]]],
    feet: [[-5, 2], [5, 2]],
    hull: [[-4, -2], [4, -2], [-3, -6], [3, -6], [0, -6]]
  };

  function rot(p, a) { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
  function fillPoly(g, pts, col) {
    let y0 = Infinity, y1 = -Infinity;
    pts.forEach((p) => { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
    for (let y = Math.ceil(y0); y <= Math.floor(y1); y++) {
      let xa = Infinity, xb = -Infinity;
      for (let i = 0; i < pts.length; i++) {
        const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
        if ((ay <= y && by >= y) || (by <= y && ay >= y)) {
          if (ay === by) { xa = Math.min(xa, ax, bx); xb = Math.max(xb, ax, bx); continue; }
          const x = ax + (y - ay) * (bx - ax) / (by - ay);
          xa = Math.min(xa, x); xb = Math.max(xb, x);
        }
      }
      if (xa <= xb) g.rect(Math.round(xa), y, Math.round(xb) - Math.round(xa) + 1, 1, col);
    }
  }

  const game = {
    id: 'descent', title: 'DESCENT', tagline: 'LAND IT IN ONE PIECE', color: '#5b7fc0', shade: '#3e5d94',
    blurb: 'Physics. Fight gravity and drift with a single engine. Small pads score triple.',
    controls: [['Left / right', 'rotate'], ['A or up', 'fire engine'], ['B', 'auto-level'], ['Start', 'pause']],

    icon(api, x, y, sel) {
      const g = api.gfx, c = sel ? 0 : 3, m = sel ? 1 : 2;
      g.rect(x + 6, y + 1, 6, 4, c); g.line(x + 6, y + 5, x + 4, y + 8, c); g.line(x + 11, y + 5, x + 13, y + 8, c);
      g.pset(x + 8, y + 7, m); g.pset(x + 9, y + 8, m);
      g.rect(x, y + 11, 18, 1, c); g.rect(x + 3, y + 10, 6, 1, m);
    },

    init() { this.state = 'title'; this.t = 0; this.level = 1; this.score = 0; this.probes = 3; this.newLevel(); },

    newLevel() {
      const L = this.level;
      // terrain by midpoint displacement
      const h = new Float32Array(161);
      h[0] = 100 + Math.random() * 30; h[160] = 100 + Math.random() * 30;
      const sub = (a, b, rough) => {
        if (b - a < 2) return;
        const m = (a + b) >> 1;
        h[m] = (h[a] + h[b]) / 2 + (Math.random() - 0.5) * rough;
        sub(a, m, rough * 0.55); sub(m, b, rough * 0.55);
      };
      sub(0, 160, 70 + L * 6);
      for (let i = 0; i <= 160; i++) h[i] = Math.max(58, Math.min(138, h[i]));
      // pads
      // the probe stands 10 px wide: the small pad never drops below 14 px (±2 px of slack)
      const bigW = Math.max(20, 34 - L * 2), smallW = Math.max(14, 18 - L);
      const placeA = 10 + Math.random() * 50, placeB = 95 + Math.random() * 45;
      const swap = Math.random() < 0.5;
      const pads = [
        { x: Math.round(swap ? placeB - bigW / 2 : placeA), w: bigW, mult: 1 },
        { x: Math.round(swap ? placeA : placeB - smallW / 2), w: smallW, mult: 3 }
      ];
      pads.forEach((p) => {
        p.x = Math.max(4, Math.min(156 - p.w, p.x));
        let y = 0; for (let i = p.x; i <= p.x + p.w; i++) y += h[i];
        y = Math.round(Math.min(132, Math.max(70, y / (p.w + 1))));
        p.y = y;
        for (let i = p.x; i <= p.x + p.w; i++) h[i] = y;
        // ease the shoulders so pads don't sit in a pit
        for (let k = 1; k <= 6; k++) {
          const tt = k / 7;
          if (p.x - k >= 0) h[p.x - k] = h[p.x - k] * tt + y * (1 - tt);
          if (p.x + p.w + k <= 160) h[p.x + p.w + k] = h[p.x + p.w + k] * tt + y * (1 - tt);
        }
      });
      this.h = h; this.pads = pads;
      this.wind = L >= 3 ? (Math.random() < 0.5 ? -1 : 1) * (0.0015 + Math.min(0.004, (L - 3) * 0.0008)) : 0;
      this.stars = Array.from({ length: 26 }, () => [Math.random() * 160 | 0, 12 + Math.random() * 50 | 0]);
      this.resetShip();
    },

    resetShip() {
      this.s = { x: 30 + Math.random() * 100, y: 30, vx: (Math.random() < 0.5 ? -1 : 1) * (0.25 + Math.random() * 0.35), vy: 0.1, a: 0, fuel: 100, thrust: false };
      this.parts = []; this.shake = 0; this.endT = 0;
      if (this.state !== 'title') this.state = 'fly';
    },

    ground(x) {
      x = Math.max(0, Math.min(160, x));
      const i = Math.floor(x), f = x - i;
      return i >= 160 ? this.h[160] : this.h[i] * (1 - f) + this.h[i + 1] * f;
    },

    explode(api) {
      const s = this.s;
      for (let k = 0; k < 46; k++) {
        const a = Math.random() * Math.PI * 2, v = Math.random() * 2.2;
        this.parts.push({ x: s.x, y: s.y - 3, vx: Math.cos(a) * v + s.vx * 0.5, vy: Math.sin(a) * v - 1.2, life: 30 + Math.random() * 40, c: Math.random() < 0.5 ? 3 : 2 });
      }
      this.shake = 14;
      api.audio.note(2, 900, 0.9, { vol: 1, slide: 60 });
      api.audio.note(0, 200, 0.5, { vol: 0.4, slide: 40 });
    },

    update(api) {
      const I = api.input, A = api.audio, s = this.s;
      this.t++;
      this.parts.forEach((q) => { q.x += q.vx; q.y += q.vy; q.vy += 0.05; q.life--; if (q.y > this.ground(q.x)) { q.y = this.ground(q.x); q.vy *= -0.3; q.vx *= 0.6; } });
      this.parts = this.parts.filter((q) => q.life > 0);
      if (this.shake > 0) this.shake--;

      if (this.state === 'title') {
        if (I.pressed.a || I.pressed.up) { this.state = 'fly'; A.sfx('select'); }
        return;
      }
      if (this.state === 'landed') {
        this.endT++;
        if (this.endT > 50 && I.pressed.a) { this.level++; this.newLevel(); this.state = 'fly'; A.sfx('select'); }
        return;
      }
      if (this.state === 'crashed') {
        this.endT++;
        if (this.endT > 60 && I.pressed.a) {
          if (this.probes > 0) { this.resetShip(); A.sfx('select'); }
          else { this.init(); this.state = 'fly'; A.sfx('select'); }
        }
        if (this.endT > 60 && I.pressed.b && this.probes <= 0) api.sys.exitToMenu();
        return;
      }

      // flight
      if (I.held.left) s.a -= TURN;
      if (I.held.right) s.a += TURN;
      if (I.held.b && !I.held.left && !I.held.right) {
        if (Math.abs(s.a) > 0.01) { s.a -= Math.sign(s.a) * Math.min(Math.abs(s.a), TURN * 0.8); if (this.t % 3 === 0) A.note(1, 2400, 0.02, { vol: 0.15 }); }
      }
      s.a = Math.max(-1.7, Math.min(1.7, s.a));
      s.thrust = (I.held.a || I.held.up) && s.fuel > 0;
      if (s.thrust) {
        s.vx += Math.sin(s.a) * THRUST;
        s.vy -= Math.cos(s.a) * THRUST;
        s.fuel = Math.max(0, s.fuel - 0.22);
        if (this.t % 5 === 0) A.note(2, 380 + Math.random() * 120, 0.12, { vol: 0.55 });
        if (s.fuel === 0) A.note(0, 220, 0.3, { vol: 0.3, slide: 110 });
      }
      if (s.fuel > 0 && s.fuel < 20 && this.t % 30 === 0) A.note(1, 1500, 0.05, { vol: 0.2 });
      s.vy += GRAV; s.vx += this.wind;
      s.x += s.vx; s.y += s.vy;
      if (s.x < -6) s.x += 172; if (s.x > 166) s.x -= 172;
      // soft ceiling just under the instrument bar
      if (s.y < 26) { s.vy += (26 - s.y) * 0.01; if (s.y < 20) { s.y = 20; s.vy = Math.max(0, s.vy); } }

      // contact
      const feet = SHIP.feet.map((p) => { const r = rot(p, s.a); return [s.x + r[0], s.y + r[1]]; });
      const hull = SHIP.hull.map((p) => { const r = rot(p, s.a); return [s.x + r[0], s.y + r[1]]; });
      const hullHit = hull.some(([x, y]) => y >= this.ground(x));
      const footHit = feet.some(([x, y]) => y >= this.ground(x) - 0.3);
      if (hullHit || footHit) {
        const pad = this.pads.find((p) => feet.every(([x]) => x >= p.x - 0.5 && x <= p.x + p.w + 0.5));
        const gentle = s.vy <= SAFE_VY && Math.abs(s.vx) <= SAFE_VX && Math.abs(s.a) <= SAFE_ANG;
        if (pad && gentle && !hullHit) {
          this.state = 'landed'; this.endT = 0;
          const softness = Math.round((1 - Math.max(0, s.vy) / SAFE_VY) * 20);
          s.y = pad.y - 2; s.vy = 0; s.vx = 0; s.a = 0;
          this.gained = Math.round((50 + s.fuel + softness) * pad.mult);
          this.lastMult = pad.mult;
          this.score += this.gained;
          this.newBest = api.sys.submitScore('descent', this.score);
          A.seq(0, [67, 72, 76, 79], 0.09, { vol: 0.45 });
          A.seq(1, [55, 60, 64, 67], 0.09, { vol: 0.3 });
        } else {
          this.state = 'crashed'; this.endT = 0; this.probes--;
          const why = [];
          if (s.vy > SAFE_VY) why.push('TOO FAST');
          if (!pad) why.push('OFF THE PAD');
          if (Math.abs(s.vx) > SAFE_VX) why.push('SLIDING');
          if (Math.abs(s.a) > SAFE_ANG || hullHit) why.push('NOT UPRIGHT');
          this.why = why.slice(0, 2).join(', ') || 'HARD LANDING';
          this.explode(api);
          if (this.probes <= 0) this.newBest = api.sys.submitScore('descent', this.score);
        }
      }
    },

    drawShip(g, ox, oy) {
      const s = this.s;
      const P = (p) => { const r = rot(p, s.a); return [s.x + r[0] + ox, s.y + r[1] + oy]; };
      fillPoly(g, SHIP.body.map(P), 3);
      const w = P([0, -4.5]); g.pset(Math.round(w[0]), Math.round(w[1]), 0);
      SHIP.legs.forEach(([a, b]) => { const A = P(a), B = P(b); g.line(A[0], A[1], B[0], B[1], 3); });
      if (s.thrust && this.state === 'fly') {
        const len = 3 + ((this.t * 7) % 4);
        for (let k = 1; k <= len; k++) {
          const p = P([((k * 13 + this.t) % 3) - 1, k + 0.5]);
          g.pset(Math.round(p[0]), Math.round(p[1]), k > len - 2 ? 1 : 2);
        }
      }
    },

    draw(api) {
      const g = api.gfx, t = this.t, s = this.s;
      const ox = this.shake ? ((Math.random() * 4) | 0) - 2 : 0, oy = this.shake ? ((Math.random() * 4) | 0) - 2 : 0;
      g.cls(0);
      this.stars.forEach(([x, y], i) => { if (((t >> 5) + i) % 7) g.pset(x + ox, y + oy, 1); });
      // terrain
      for (let x = 0; x < 160; x++) {
        const y = Math.round(this.ground(x + 0.5)) + oy;
        g.dither(x + ox, y + 1, 1, 144 - y, 2, 2);
        g.pset(x + ox, y, 3);
        const y2 = Math.round(this.ground(x + 1.5)) + oy;
        if (Math.abs(y2 - y) > 1) g.rect(x + ox, Math.min(y, y2), 1, Math.abs(y2 - y), 3);
      }
      // pads
      this.pads.forEach((p) => {
        g.rect(p.x + ox, p.y + oy, p.w + 1, 2, 3);
        const on = (t >> 4) & 1;
        g.rect(p.x + ox, p.y - 2 + oy, 1, 2, on ? 3 : 1); g.rect(p.x + p.w + ox, p.y - 2 + oy, 1, 2, on ? 1 : 3);
        g.rect(p.x + Math.round(p.w / 2) - 6 + ox, p.y + 4 + oy, 13, 7, 0);
        g.text('X' + p.mult, p.x + p.w / 2 + 1 + ox, p.y + 5 + oy, 3, { align: 'center' });
      });
      if (this.state !== 'crashed') this.drawShip(g, ox, oy);
      this.parts.forEach((q) => g.pset(q.x + ox, q.y + oy, q.c));

      // HUD
      g.rect(0, 0, 160, 11, 3);
      g.text('FUEL', 3, 3, 1);
      g.rectb(21, 2, 34, 7, 1);
      const fw = Math.round(s.fuel / 100 * 30);
      if (s.fuel > 20 || (t >> 3) & 1) g.rect(23, 4, fw, 3, 0);
      const vsBad = s.vy > SAFE_VY, hsBad = Math.abs(s.vx) > SAFE_VX, aBad = Math.abs(s.a) > SAFE_ANG;
      const blink = (t >> 3) & 1;
      g.text('V' + (s.vy * 10).toFixed(1).padStart(4, ' '), 60, 3, vsBad && blink ? 1 : 0);
      g.text('H' + (Math.abs(s.vx) * 10).toFixed(1).padStart(4, ' '), 86, 3, hsBad && blink ? 1 : 0);
      // attitude indicator
      const cx = 118, cy = 5;
      g.circb(cx, cy, 3, aBad && blink ? 1 : 0);
      g.line(cx, cy, cx + Math.round(Math.sin(s.a) * 3), cy - Math.round(Math.cos(s.a) * 3), 0);
      g.text('LV' + this.level, 156, 3, 1, { align: 'right' });
      for (let k = 0; k < 3; k++) g.rect(126 + k * 3, 13, 2, 3, k < this.probes ? 3 : 1);
      g.text(String(this.score), 3, 13, 2);
      if (this.wind) {
        const wx = 80, wy = 14, d = Math.sign(this.wind);
        g.text('WIND', wx - 14, wy, 1);
        const len = 3 + Math.round(Math.abs(this.wind) * 1500);
        g.rect(d > 0 ? wx + 4 : wx + 4, wy + 2, len, 1, 1);
        if (d > 0) { g.pset(wx + 3 + len, wy + 1, 1); g.pset(wx + 3 + len, wy + 3, 1); }
        else { g.pset(wx + 5, wy + 1, 1); g.pset(wx + 5, wy + 3, 1); }
      }

      if (this.state === 'title') {
        g.rect(14, 26, 132, 60, 0); g.rectb(14, 26, 132, 60, 3);
        g.text('DESCENT', 80, 32, 3, { align: 'center', scale: 3 });
        g.text('LEFT/RIGHT: ROTATE', 80, 52, 2, { align: 'center' });
        g.text('A: ENGINE   B: AUTO-LEVEL', 80, 59, 2, { align: 'center' });
        g.text('TOUCH DOWN UPRIGHT, V<5.5 H<3.8', 80, 66, 2, { align: 'center' });
        if ((t >> 4) & 1) g.text('PRESS A TO LAUNCH', 80, 76, 3, { align: 'center' });
      }
      if (this.state === 'landed' && this.endT > 10) {
        g.rect(20, 34, 120, 44, 0); g.rectb(20, 34, 120, 44, 3); g.rectb(22, 36, 116, 40, 2);
        g.text('TOUCHDOWN', 80, 40, 3, { align: 'center', scale: 2 });
        g.text('+' + this.gained + (this.lastMult > 1 ? '  (X' + this.lastMult + ')' : ''), 80, 54, 3, { align: 'center' });
        g.text('SCORE ' + this.score + (this.newBest ? '  NEW BEST!' : ''), 80, 61, 2, { align: 'center' });
        if (this.endT > 50 && blink) g.text('A: NEXT SITE', 80, 69, 3, { align: 'center' });
      }
      if (this.state === 'crashed' && this.endT > 30) {
        g.rect(16, 34, 128, 50, 0); g.rectb(16, 34, 128, 50, 3); g.rectb(18, 36, 124, 46, 2);
        const over = this.probes <= 0;
        g.text(over ? 'NO PROBES LEFT' : 'PROBE LOST', 80, 40, 3, { align: 'center', scale: 2 });
        g.text(this.why, 80, 54, 2, { align: 'center' });
        g.text(over ? 'FINAL SCORE ' + this.score + (this.newBest ? '  BEST!' : '') : this.probes + ' PROBE' + (this.probes > 1 ? 'S' : '') + ' LEFT', 80, 61, 3, { align: 'center' });
        if (this.endT > 60) {
          g.text(over ? 'A: NEW MISSION' : 'A: TRY AGAIN', 80, 69, blink ? 3 : 2, { align: 'center' });
          if (over) g.text('B: MENU', 80, 76, 2, { align: 'center' });
        }
      }
    }
  };
  window.PA.sys.register(game);
})();
