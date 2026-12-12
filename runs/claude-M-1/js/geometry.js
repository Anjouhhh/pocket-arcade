/* Pocket Arcade PA-1 — single source of truth for the hardware geometry.
   Every drawing on the page (orthographic views, exploded layers, main board,
   the playable prototype) is generated from these numbers, in millimetres. */
(function () {
  'use strict';

  const G = {
    W: 92, H: 152, R: 9, D: 24,
    bezel: { x: 10, y: 10, w: 72, h: 64, r: 4 },
    lcd: { x: 18, y: 15, w: 56, h: 50.4 },          // 160 x 144 active area
    led: { x: 14, y: 28 },
    dpad: { x: 24, y: 102, L: 12, t: 4 },
    a: { x: 73, y: 97, r: 6 },
    b: { x: 60, y: 106, r: 6 },
    select: { x: 36, y: 127, w: 10, h: 4 },
    start: { x: 54, y: 127, w: 10, h: 4 },
    grille: { x: 70, y: 137, r: 8 },
    cart: { x: 20, y: -12, w: 52, h: 58 },
    wheel: { y: 40, h: 16 },
    power: { x: 12, w: 10 },
    usb: { x: 40, w: 12 },
    jack: { x: 18, w: 6 }
  };

  /* ---------- path helpers ---------- */
  const f = (n) => +n.toFixed(2);
  function rr(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    return `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`;
  }
  function dpadPath(cx, cy, L, t, r = 1.2) {
    // plus shape with softened outer corners
    const p = [
      [cx - t, cy - L], [cx + t, cy - L], [cx + t, cy - t], [cx + L, cy - t], [cx + L, cy + t],
      [cx + t, cy + t], [cx + t, cy + L], [cx - t, cy + L], [cx - t, cy + t], [cx - L, cy + t],
      [cx - L, cy - t], [cx - t, cy - t]
    ];
    const outer = new Set([0, 1, 3, 4, 6, 7, 9, 10]);
    let d = '';
    for (let i = 0; i < p.length; i++) {
      const [x, y] = p[i];
      if (!outer.has(i)) { d += (d ? 'L' : 'M') + f(x) + ' ' + f(y); continue; }
      const prev = p[(i + p.length - 1) % p.length], next = p[(i + 1) % p.length];
      const ax = x + Math.sign(prev[0] - x) * r, ay = y + Math.sign(prev[1] - y) * r;
      const bx = x + Math.sign(next[0] - x) * r, by = y + Math.sign(next[1] - y) * r;
      d += (d ? 'L' : 'M') + f(ax) + ' ' + f(ay) + 'Q' + f(x) + ' ' + f(y) + ' ' + f(bx) + ' ' + f(by);
    }
    return d + 'Z';
  }
  function pill(cx, cy, w, h) { return rr(cx - w / 2, cy - h / 2, w, h, h / 2); }
  function grilleHoles() {
    const out = [], { x, y, r } = G.grille, p = 2.5;
    for (let row = -4; row <= 4; row++) {
      const yy = y + row * p * 0.866, off = (row & 1) ? p / 2 : 0;
      for (let col = -5; col <= 5; col++) {
        const xx = x + col * p + off;
        if (Math.hypot(xx - x, yy - y) <= r - 0.9) out.push([f(xx), f(yy)]);
      }
    }
    return out;
  }

  /* ---------- bill of materials (item numbers are used on every sheet) ---------- */
  const BOM = [
    { n: 1, name: 'Window lens', mat: 'PMMA 1.0 mm, anti-glare both sides', qty: 1,
      note: 'Bonded into a 0.4 mm recess so the lens sits flush with the bezel.' },
    { n: 2, name: 'Front shell', mat: 'PC/ABS, bead-blasted, 1.6 mm wall', qty: 1,
      note: 'Carries the window, the button guides and the speaker grille. Snaps to the rear shell on 6 hooks.' },
    { n: 3, name: 'Direction pad', mat: 'POM, single piece', qty: 1,
      note: 'Rocks on a centre pivot so opposite directions can never be pressed together.' },
    { n: 4, name: 'Action buttons A and B', mat: 'POM, Ø12 mm, domed', qty: 2,
      note: 'Set 13° off horizontal to follow the natural arc of the right thumb.' },
    { n: 5, name: 'Start and Select', mat: 'TPE, 60 Shore A', qty: 2,
      note: 'Soft and recessed, so they are hard to hit by accident mid-game.' },
    { n: 6, name: 'Contact membrane', mat: 'Silicone 50A with carbon pills', qty: 1,
      note: 'Each pill bridges a pair of copper fingers on the main board when pressed. 1.2 mm travel, 0.9 N.' },
    { n: 7, name: 'Display module', mat: 'Reflective LCD, 160 × 144 px, 4 tones', qty: 1,
      note: 'Readable in sunlight with no backlight. Connected by a 16-way flat-flex cable.' },
    { n: 8, name: 'Main board', mat: 'FR-4, 4 layers, 1.0 mm, ENIG finish', qty: 1,
      note: 'One board, components on the front only. See sheet 3.' },
    { n: 9, name: 'Battery and speaker', mat: 'Li-ion 3.7 V 1100 mAh; 15 mm 8 Ω speaker', qty: 2,
      note: 'Around 10 hours of play per charge. The speaker fires through the front grille.' },
    { n: 10, name: 'Rear shell', mat: 'PC/ABS, 4 × M2 inserts', qty: 1,
      note: 'Holds the cartridge bay and the battery door. Four Torx screws close the case.' },
    { n: 11, name: 'Cartridge', mat: 'ABS shell, 22-pin edge board', qty: 1,
      note: 'Slides into the top of the rear shell. One game per cartridge, high scores kept on board.' }
  ];

  /* ---------- main board layout (sheet 3) ---------- */
  const pinX = (i) => 38.667 + 1.333 * i;       // MCU bottom/top pins
  const pinY = (i) => 26.667 + 1.333 * i;       // MCU left/right pins
  const PCB = {
    outline: { x: 3, y: 3, w: 86, h: 146, r: 7 },
    holes: [[8, 8], [84, 8], [8, 144], [84, 144]],
    parts: [
      { id: 'U1', kind: 'qfp', x: 38, y: 26, w: 16, h: 16, name: 'Microcontroller',
        desc: 'Runs the game code and draws every frame. 32-bit core at 133 MHz with 264 KB of RAM on chip.' },
      { id: 'U2', kind: 'sop', x: 60, y: 14, w: 8, h: 6, name: 'Frame memory',
        desc: '8 MB of RAM. Holds the 160 × 144 frame buffer and whatever the cartridge needs to remember mid-game.' },
      { id: 'U3', kind: 'sop', x: 16, y: 25, w: 6, h: 6, name: 'Boot flash',
        desc: '2 MB flash with the start-up check and the cartridge menu.' },
      { id: 'J1', kind: 'edge', x: 24, y: 4, w: 44, h: 5, name: 'Cartridge connector',
        desc: '22 gold fingers. The game is read from the cartridge over this bus when you switch on.' },
      { id: 'J2', kind: 'fpc', x: 66, y: 44, w: 4, h: 16, name: 'Display connector',
        desc: 'Flat-flex cable to the 160 × 144 panel. An 8-bit bus refreshed 60 times a second.' },
      { id: 'Y1', kind: 'xtal', x: 30, y: 46, w: 6, h: 3.5, name: 'Crystal',
        desc: '12 MHz reference. Every timer, every frame and every note of audio counts from this.' },
      { id: 'RV1', kind: 'pot', x: 82, y: 40, w: 6, h: 16, name: 'Volume wheel',
        desc: 'Thumb-wheel potentiometer on the right edge. Read by the microcontroller and applied in software.' },
      { id: 'U4', kind: 'qfn', x: 62, y: 118, w: 4, h: 4, name: 'Audio amplifier',
        desc: 'Class-D, 0.5 W into the 15 mm speaker. Mixes two pulse channels and one noise channel.' },
      { id: 'U5', kind: 'qfn', x: 11, y: 128, w: 6, h: 6, name: 'Power manager',
        desc: 'Charges the battery from USB-C and steps it down to 3.3 V for everything else.' },
      { id: 'L1', kind: 'ind', x: 21, y: 130, w: 5, h: 5, name: 'Inductor',
        desc: 'Stores energy for the 3.3 V switching regulator. The largest part on the board.' },
      { id: 'J3', kind: 'usb', x: 40, y: 143, w: 12, h: 6, name: 'USB-C port',
        desc: 'Charging only. Empty to full in about 90 minutes.' },
      { id: 'J4', kind: 'jst', x: 80, y: 104, w: 6, h: 8, name: 'Battery connector',
        desc: 'Two-pin lead to the 1100 mAh cell, keyed so it only fits one way round.' },
      { id: 'SW1', kind: 'slide', x: 9, y: 11, w: 9, h: 5, name: 'Power switch',
        desc: 'Slide switch on the top edge. Disconnects the battery completely when off.' }
    ],
    pads: [
      { id: 'up', shape: 'c', x: 24, y: 94, r: 3 },
      { id: 'down', shape: 'c', x: 24, y: 110, r: 3 },
      { id: 'left', shape: 'c', x: 16, y: 102, r: 3 },
      { id: 'right', shape: 'c', x: 32, y: 102, r: 3 },
      { id: 'a', shape: 'c', x: 73, y: 97, r: 4.4 },
      { id: 'b', shape: 'c', x: 60, y: 106, r: 4.4 },
      { id: 'select', shape: 'p', x: 36, y: 127, w: 9, h: 3.6 },
      { id: 'start', shape: 'p', x: 54, y: 127, w: 9, h: 3.6 }
    ],
    // Button routes: [pin vertical on top layer] -> [bus on bottom layer] -> [pad vertical on top layer]
    routes: [
      { btn: 'down', pin: 1, row: 64, pts: [[24, 113], [24, 116], [10.6, 116], [10.6, null]] },
      { btn: 'left', pin: 2, row: 62.4, pts: [[16, 99], [16, null]] },
      { btn: 'up', pin: 3, row: 60.8, pts: [[24, 91], [24, null]] },
      { btn: 'right', pin: 4, row: 59.2, pts: [[32, 99], [32, null]] },
      { btn: 'select', pin: 5, row: 57.6, pts: [[36, 125.2], [36, null]] },
      { btn: 'start', pin: 8, row: 60.8, pts: [[54, 125.2], [54, null]] },
      { btn: 'b', pin: 9, row: 62.4, pts: [[60, 101.6], [60, null]] },
      { btn: 'a', pin: 10, row: 64, pts: [[73, 92.6], [73, null]] }
    ],
    pinX, pinY
  };

  /* ---------- SVG primitives for blueprint drawings ---------- */
  function arrow(x, y, ang) {
    const L = 2.2, Wd = 0.62, c = Math.cos(ang), s = Math.sin(ang);
    const bx = x - c * L, by = y - s * L;
    return `<path class="arw" d="M${f(x)} ${f(y)}L${f(bx - s * Wd)} ${f(by + c * Wd)}L${f(bx + s * Wd)} ${f(by - c * Wd)}Z"/>`;
  }
  function dimH(x1, x2, y, yRef, label, cls = '') {
    const dir = Math.sign(y - yRef) || 1;
    return `<g class="dim ${cls}">` +
      `<path class="l-dim" d="M${x1} ${yRef + dir}V${y + dir * 1.6}M${x2} ${yRef + dir}V${y + dir * 1.6}M${x1} ${y}H${x2}"/>` +
      arrow(x1, y, Math.PI) + arrow(x2, y, 0) +
      `<text class="t-dim" x="${f((x1 + x2) / 2)}" y="${f(y - 1.1)}" text-anchor="middle">${label}</text></g>`;
  }
  function dimV(y1, y2, x, xRef, label, cls = '') {
    const dir = Math.sign(x - xRef) || 1;
    const tx = f(x - 1.1), ty = f((y1 + y2) / 2);
    return `<g class="dim ${cls}">` +
      `<path class="l-dim" d="M${xRef + dir} ${y1}H${x + dir * 1.6}M${xRef + dir} ${y2}H${x + dir * 1.6}M${x} ${y1}V${y2}"/>` +
      arrow(x, y1, -Math.PI / 2) + arrow(x, y2, Math.PI / 2) +
      `<text class="t-dim" x="${tx}" y="${ty}" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${label}</text></g>`;
  }
  function balloon(n, bx, by, tx, ty) {
    const a = Math.atan2(ty - by, tx - bx), r = 3.1;
    const sx = bx + Math.cos(a) * r, sy = by + Math.sin(a) * r;
    return `<g class="balloon" data-part="${n}" tabindex="0" role="button" aria-label="Item ${n}: ${BOM[n - 1].name}">` +
      `<circle class="b-hit" cx="${bx}" cy="${by}" r="8"/>` +
      `<path class="l-lead" d="M${f(sx)} ${f(sy)}L${tx} ${ty}"/><circle class="lead-dot" cx="${tx}" cy="${ty}" r="0.55"/>` +
      `<circle class="b-ring" cx="${bx}" cy="${by}" r="${r}"/>` +
      `<text class="t-balloon" x="${bx}" y="${f(by + 1.15)}" text-anchor="middle">${n}</text></g>`;
  }
  const P = (d, cls, extra = '') => `<path class="${cls}" d="${d}" ${extra}/>`;
  const C = (x, y, r, cls, extra = '') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" ${extra}/>`;

  /* ---------- Sheet 1: orthographic views ---------- */
  function frontViewParts() {
    const g = G;
    const parts = {};
    parts.body = P(rr(0, 0, g.W, g.H, g.R), 'l-main');
    parts.bezel = P(rr(g.bezel.x, g.bezel.y, g.bezel.w, g.bezel.h, g.bezel.r), 'l-main');
    parts.lcd = P(`M${g.lcd.x} ${g.lcd.y}h${g.lcd.w}v${g.lcd.h}h${-g.lcd.w}Z`, 'l-thin') +
      P(`M${g.lcd.x} ${g.lcd.y}l${g.lcd.w} ${g.lcd.h}M${g.lcd.x + g.lcd.w} ${g.lcd.y}l${-g.lcd.w} ${g.lcd.h}`, 'l-faint');
    parts.led = C(g.led.x, g.led.y, 1.1, 'l-thin');
    parts.dpad = P(dpadPath(g.dpad.x, g.dpad.y, g.dpad.L, g.dpad.t), 'l-main') + C(g.dpad.x, g.dpad.y, 2.4, 'l-thin');
    parts.ab = C(g.a.x, g.a.y, g.a.r, 'l-main') + C(g.b.x, g.b.y, g.b.r, 'l-main') +
      C(g.a.x, g.a.y, g.a.r + 1.2, 'l-faint') + C(g.b.x, g.b.y, g.b.r + 1.2, 'l-faint');
    parts.ss = P(pill(g.select.x, g.select.y, g.select.w, g.select.h), 'l-main') +
      P(pill(g.start.x, g.start.y, g.start.w, g.start.h), 'l-main');
    parts.grille = grilleHoles().map(([x, y]) => C(x, y, 0.75, 'l-thin')).join('');
    parts.ridges = [0, 1, 2, 3].map((i) => P(`M${8 + i * 2.6} 146L${16 + i * 2.6} 138`, 'l-thin')).join('');
    parts.cart = P(`M${g.cart.x} 0V-10Q${g.cart.x} -12 ${g.cart.x + 2} -12H${g.cart.x + g.cart.w - 2}Q${g.cart.x + g.cart.w} -12 ${g.cart.x + g.cart.w} -10V0`, 'l-main') +
      P(`M${g.cart.x} 0V${g.cart.y + g.cart.h}H${g.cart.x + g.cart.w}V0`, 'l-hidden') +
      P(`M${g.cart.x + 6} -12V-7H${g.cart.x + g.cart.w - 6}V-12`, 'l-thin');
    parts.wheel = P(`M${g.W} ${g.wheel.y}h1.6v${g.wheel.h}h-1.6`, 'l-main') +
      [1, 2, 3, 4, 5, 6, 7].map((i) => P(`M${g.W} ${g.wheel.y + i * 2}h1.6`, 'l-faint')).join('');
    parts.power = P(`M${g.power.x} 0v-1.6h${g.power.w}v1.6`, 'l-main') + P(`M${g.power.x + 2} -1.6v1.6`, 'l-thin');
    parts.ports = P(`M${g.usb.x} ${g.H}v1h${g.usb.w}v-1`, 'l-thin') + P(`M${g.jack.x} ${g.H}v1h${g.jack.w}v-1`, 'l-thin');
    parts.text = `<text class="t-silk" x="46" y="70.6" text-anchor="middle">POCKET ARCADE</text>` +
      `<text class="t-silk sm" x="${g.select.x}" y="${g.select.y + 6}" text-anchor="middle">SELECT</text>` +
      `<text class="t-silk sm" x="${g.start.x}" y="${g.start.y + 6}" text-anchor="middle">START</text>` +
      `<text class="t-silk" x="${g.a.x}" y="${g.a.y + 10.2}" text-anchor="middle">A</text>` +
      `<text class="t-silk" x="${g.b.x}" y="${g.b.y + 10.2}" text-anchor="middle">B</text>`;
    parts.center = P(`M46 -17V157M-5 ${g.dpad.y}H38M${g.a.x - 9} ${g.a.y}H${g.a.x + 9}M${g.a.x} ${g.a.y - 9}V${g.a.y + 9}M${g.b.x - 9} ${g.b.y}H${g.b.x + 9}M${g.b.x} ${g.b.y - 9}V${g.b.y + 9}M${g.dpad.x} ${g.dpad.y - 16}V${g.dpad.y + 16}M5 ${g.lcd.y + g.lcd.h / 2}H87`, 'l-center');
    return parts;
  }

  function sideViewParts(ox) {
    const g = G;
    const parts = {};
    parts.body = P(rr(ox, 0, 18, g.H, 4), 'l-main') +
      P(`M${ox + 18} 2V48Q${ox + 18} 50 ${ox + 20} 50H${ox + 22}Q${ox + 24} 50 ${ox + 24} 48V2Q${ox + 24} 0 ${ox + 22} 0H${ox + 16}`, 'l-main');
    parts.split = P(`M${ox + 9} 0.4V${g.H - 0.4}`, 'l-thin');
    parts.cart = P(`M${ox + 17} 0V-10Q${ox + 17} -12 ${ox + 19} -12H${ox + 22}Q${ox + 24} -12 ${ox + 24} -10V0`, 'l-main') +
      P(`M${ox + 17} 0V46H${ox + 24}`, 'l-hidden');
    parts.buttons = P(`M${ox} ${g.dpad.y - 12}h-1.5v24h1.5`, 'l-main') +
      P(`M${ox} ${g.a.y - 6}h-2.2v12h2.2`, 'l-main') + P(`M${ox} ${g.b.y - 6}h-2.2v12h2.2`, 'l-thin') +
      P(`M${ox} ${g.start.y - 2}h-0.8v4h0.8`, 'l-main');
    parts.wheel = P(rr(ox + 4, g.wheel.y, 10, g.wheel.h, 1.5), 'l-main') +
      [1, 2, 3, 4, 5, 6, 7].map((i) => P(`M${ox + 4} ${g.wheel.y + i * 2}h10`, 'l-faint')).join('');
    parts.battery = P(`M${ox + 9.6} 82h7v44h-7z`, 'l-hidden');
    parts.center = P(`M${ox + 12} -17V157`, 'l-center');
    return parts;
  }

  function heroSVG() {
    const fv = frontViewParts();
    const ox = 124;
    const sv = sideViewParts(ox);
    let i = 0;
    const seq = (s, extra = '') => `<g class="plot ${extra}" style="--d:${(0.15 + (i++) * 0.11).toFixed(2)}s">${s}</g>`;
    const g = G;
    let out = '';
    out += seq(fv.body, 'k-body') + seq(sv.body, 'k-body');
    out += seq(fv.bezel) + seq(fv.lcd) + seq(fv.dpad) + seq(fv.ab) + seq(fv.ss);
    out += seq(fv.cart) + seq(sv.cart) + seq(fv.grille + fv.ridges) + seq(fv.led + fv.wheel + fv.power + fv.ports);
    out += seq(sv.split + sv.buttons + sv.wheel + sv.battery);
    out += `<g class="fadein" style="--d:${(0.3 + i * 0.11).toFixed(2)}s">` + fv.center + sv.center + fv.text + '</g>';
    i++;
    const dims =
      dimH(0, g.W, g.H + 13, g.H + 1, '92') +
      dimV(0, g.H, -13, 0, '152') +
      dimV(-12, 0, -6.5, -12, '12', 'small') +
      dimH(ox, ox + 24, -19, -12, '24') +
      dimH(g.lcd.x, g.lcd.x + g.lcd.w, 6, g.lcd.y, '56 ACTIVE') +
      dimV(g.lcd.y, g.lcd.y + g.lcd.h, 87.5, g.lcd.x + g.lcd.w, '50.4') +
      `<g class="dim"><path class="l-dim" d="M${g.a.x + 4.3} ${g.a.y - 4.3}L${g.a.x + 10} ${g.a.y - 12}H${g.a.x + 18}"/>${arrow(g.a.x + 4.3, g.a.y - 4.3, Math.atan2(-7.7, -5.7) + Math.PI)}<text class="t-dim" x="${g.a.x + 10.5}" y="${g.a.y - 13}">Ø12</text></g>`;
    out += `<g class="fadein" style="--d:${(0.4 + i * 0.11).toFixed(2)}s">${dims}</g>`;
    i++;
    const balloons =
      balloon(1, 2, 18, g.bezel.x + 2.5, g.lcd.y + 6) +
      balloon(2, -6, 60, 0.2, 66) +
      balloon(3, 6, 122, g.dpad.x - 6, g.dpad.y + 6) +
      balloon(4, 87, 116, g.a.x + 3, g.a.y + 4) +
      balloon(5, 45, 140, g.start.x - 3, g.start.y + 1) +
      balloon(9, 87, 155, g.grille.x + 4, g.grille.y + 4) +
      balloon(11, 82, -18, g.cart.x + g.cart.w - 4, -9);
    out += `<g class="fadein balloons" style="--d:${(0.5 + i * 0.11).toFixed(2)}s">${balloons}</g>`;
    out += `<text class="t-view" x="46" y="${g.H + 22}" text-anchor="middle">FRONT VIEW</text>`;
    out += `<text class="t-view" x="${ox + 12}" y="${g.H + 22}" text-anchor="middle">RIGHT SIDE</text>`;
    return `<svg class="bp hero-svg" viewBox="-24 -26 190 204" role="img" aria-labelledby="hero-svg-title"><title id="hero-svg-title">Front and right side views of the Pocket Arcade PA-1, 92 by 152 by 24 millimetres</title>${out}</svg>`;
  }

  /* ---------- Sheet 2: exploded layers ---------- */
  // z in millimetres when assembled; spread is the extra distance added per unit of explode
  const LAYERS = [
    { key: 'cart', items: [11], z: 6, spread: 0, slide: -46 },
    { key: 'rear', items: [10], z: 0, spread: -1.0 },
    { key: 'power', items: [9], z: 4, spread: -0.25 },
    { key: 'pcb', items: [8], z: 9, spread: 0.5 },
    { key: 'lcd', items: [7], z: 11, spread: 1.3 },
    { key: 'membrane', items: [6], z: 12, spread: 2.0 },
    { key: 'buttons', items: [3, 4, 5], z: 13.5, spread: 2.8 },
    { key: 'front', items: [2], z: 15, spread: 3.7 },
    { key: 'lens', items: [1], z: 17.5, spread: 4.7 }
  ];

  function layerSVG(key) {
    const g = G;
    let s = '';
    const body = rr(0, 0, g.W, g.H, g.R);
    switch (key) {
      case 'lens':
        s += P(rr(g.bezel.x, g.bezel.y, g.bezel.w, g.bezel.h, g.bezel.r), 'l-main fillable');
        s += P(`M${g.lcd.x} ${g.lcd.y}h${g.lcd.w}v${g.lcd.h}h${-g.lcd.w}Z`, 'l-faint');
        s += P(`M24 22l14 -6M26 30l22 -10`, 'l-thin');
        break;
      case 'front':
        s += P(body, 'l-main fillable');
        s += P(rr(g.bezel.x - 0.6, g.bezel.y - 0.6, g.bezel.w + 1.2, g.bezel.h + 1.2, g.bezel.r + 0.6), 'l-thin');
        s += P(dpadPath(g.dpad.x, g.dpad.y, g.dpad.L + 0.6, g.dpad.t + 0.6), 'l-thin');
        s += C(g.a.x, g.a.y, g.a.r + 0.5, 'l-thin') + C(g.b.x, g.b.y, g.b.r + 0.5, 'l-thin');
        s += P(pill(g.select.x, g.select.y, g.select.w + 1, g.select.h + 1), 'l-thin') + P(pill(g.start.x, g.start.y, g.start.w + 1, g.start.h + 1), 'l-thin');
        s += grilleHoles().map(([x, y]) => C(x, y, 0.75, 'l-faint')).join('');
        break;
      case 'buttons':
        s += P(dpadPath(g.dpad.x, g.dpad.y, g.dpad.L, g.dpad.t), 'l-main fillable');
        s += C(g.a.x, g.a.y, g.a.r, 'l-main fillable') + C(g.b.x, g.b.y, g.b.r, 'l-main fillable');
        s += P(pill(g.select.x, g.select.y, g.select.w, g.select.h), 'l-main fillable') + P(pill(g.start.x, g.start.y, g.start.w, g.start.h), 'l-main fillable');
        s += C(g.dpad.x, g.dpad.y, 1.4, 'l-thin');
        break;
      case 'membrane':
        s += P(rr(5, 84, 82, 50, 6), 'l-main fillable');
        PCB.pads.forEach((p) => {
          if (p.shape === 'c') s += C(p.x, p.y, p.r + 0.8, 'l-thin') + C(p.x, p.y, Math.max(1.2, p.r - 1.6), 'l-faint');
          else s += P(pill(p.x, p.y, p.w + 1.4, p.h + 1.4), 'l-thin');
        });
        break;
      case 'lcd':
        s += P(rr(14, 12, 64, 58, 1.5), 'l-main fillable');
        s += P(`M${g.lcd.x} ${g.lcd.y}h${g.lcd.w}v${g.lcd.h}h${-g.lcd.w}Z`, 'l-thin');
        s += P(`M78 45h4v14h-4`, 'l-thin') + [0, 1, 2, 3].map((i) => P(`M78 ${47 + i * 3}h4`, 'l-faint')).join('');
        break;
      case 'pcb': {
        const o = PCB.outline;
        s += P(rr(o.x, o.y, o.w, o.h, o.r), 'l-main fillable');
        PCB.holes.forEach(([x, y]) => { s += C(x, y, 1.4, 'l-thin'); });
        PCB.parts.forEach((p) => { s += P(`M${p.x} ${p.y}h${p.w}v${p.h}h${-p.w}Z`, 'l-thin'); });
        PCB.pads.forEach((p) => { s += p.shape === 'c' ? C(p.x, p.y, p.r, 'l-faint') : P(pill(p.x, p.y, p.w, p.h), 'l-faint'); });
        break;
      }
      case 'power':
        s += P(rr(16, 80, 46, 30, 3), 'l-main fillable');
        s += P('M20 86h10M20 90h6', 'l-thin');
        s += `<text class="t-silk" x="39" y="99" text-anchor="middle">3.7V 1100mAh</text>`;
        s += C(g.grille.x, g.grille.y, 7.5, 'l-main fillable') + C(g.grille.x, g.grille.y, 4, 'l-thin') + C(g.grille.x, g.grille.y, 1.5, 'l-faint');
        s += P(`M62 95H72V${g.grille.y - 7.5}`, 'l-faint');
        break;
      case 'rear':
        s += P(body, 'l-main fillable');
        s += P(rr(g.cart.x - 1, 0, g.cart.w + 2, 47, 2), 'l-thin');
        s += P(rr(14, 78, 50, 34, 3), 'l-thin');
        [[6.5, 6.5], [85.5, 6.5], [6.5, 145.5], [85.5, 145.5]].forEach(([x, y]) => { s += C(x, y, 1.8, 'l-thin') + P(`M${x - 0.9} ${y}h1.8M${x} ${y - 0.9}v1.8`, 'l-faint'); });
        s += [0, 1, 2, 3, 4].map((i) => P(`M${30 + i * 7} 124v14`, 'l-faint')).join('');
        break;
      case 'cart':
        s += P(rr(g.cart.x, g.cart.y, g.cart.w, g.cart.h, 2.5), 'l-main fillable');
        s += P(rr(g.cart.x + 5, g.cart.y + 4, g.cart.w - 10, 30, 1.5), 'l-thin');
        s += Array.from({ length: 11 }, (_, i) => P(`M${g.cart.x + 9 + i * 3.4} ${g.cart.y + g.cart.h - 5}v4`, 'l-faint')).join('');
        break;
    }
    return `<svg class="bp layer-svg" viewBox="-4 -16 100 172" aria-hidden="true">${s}</svg>`;
  }

  /* ---------- Sheet 3: main board ---------- */
  function partSVG(p) {
    let s = '';
    const box = `M${p.x} ${p.y}h${p.w}v${p.h}h${-p.w}Z`;
    switch (p.kind) {
      case 'qfp': {
        s += P(box, 'pcb-body');
        for (let i = 0; i < 12; i++) {
          const x = pinX(i), y = pinY(i);
          s += P(`M${f(x)} ${p.y}v-1.2M${f(x)} ${p.y + p.h}v1.2M${p.x} ${f(y)}h-1.2M${p.x + p.w} ${f(y)}h1.2`, 'pcb-pin');
        }
        s += C(p.x + 2, p.y + 2, 0.7, 'pcb-mark');
        break;
      }
      case 'sop':
        s += P(box, 'pcb-body');
        for (let i = 0; i < 4; i++) {
          const y = p.y + 0.9 + i * (p.h - 1.8) / 3;
          s += P(`M${p.x} ${f(y)}h-1M${p.x + p.w} ${f(y)}h1`, 'pcb-pin');
        }
        s += C(p.x + 1.2, p.y + 1.2, 0.45, 'pcb-mark');
        break;
      case 'edge':
        for (let k = 0; k < 22; k++) s += P(`M${25 + k * 2} ${p.y}h1.2v${p.h}h-1.2Z`, 'pcb-gold');
        break;
      case 'fpc':
        s += P(box, 'pcb-body');
        for (let k = 0; k < 8; k++) s += P(`M${p.x} ${45 + 2 * k}h-0.9`, 'pcb-pin');
        break;
      case 'xtal': s += P(rr(p.x, p.y, p.w, p.h, 1.2), 'pcb-body'); break;
      case 'pot':
        s += P(rr(p.x, p.y, p.w, p.h, 1), 'pcb-body');
        for (let k = 1; k < 8; k++) s += P(`M${p.x + 1} ${p.y + k * 2}h${p.w - 2}`, 'pcb-pin');
        break;
      case 'ind': s += P(box, 'pcb-body') + C(p.x + p.w / 2, p.y + p.h / 2, 1.7, 'pcb-pin'); break;
      case 'usb': s += P(rr(p.x, p.y, p.w, p.h, 1.5), 'pcb-body') + P(rr(p.x + 2, p.y + 2.2, p.w - 4, 2, 1), 'pcb-pin'); break;
      case 'jst': s += P(box, 'pcb-body') + P(`M${p.x + 1.5} ${p.y + 2}v4M${p.x + 4.5} ${p.y + 2}v4`, 'pcb-pin'); break;
      case 'slide': s += P(box, 'pcb-body') + P(`M${p.x + 1.5} ${p.y + 1.5}h3v2h-3z`, 'pcb-pin'); break;
      default: s += P(box, 'pcb-body');
    }
    const lx = p.kind === 'edge' ? p.x + p.w + 1.5 : p.x + p.w / 2;
    const ly = p.kind === 'edge' ? p.y + 3.6 : (p.kind === 'pot' ? p.y - 1.6 : p.y + p.h + 3);
    const anchor = p.kind === 'edge' ? 'start' : 'middle';
    s += `<text class="pcb-ref" x="${f(lx)}" y="${f(ly)}" text-anchor="${anchor}">${p.id}</text>`;
    return `<g class="pcb-part" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.id}, ${p.name}">${P(`M${p.x - 1.6} ${p.y - 1.6}h${p.w + 3.2}v${p.h + 3.2}h${-p.w - 3.2}Z`, 'pcb-hit')}${s}</g>`;
  }

  function padSVG(p) {
    let s = '';
    if (p.shape === 'c') {
      s += C(p.x, p.y, p.r, 'pcb-pad');
      // interleaved fingers
      const n = p.r > 4 ? 5 : 3;
      for (let k = 0; k < n; k++) {
        const yy = p.y - p.r * 0.62 + k * (p.r * 1.24) / (n - 1);
        const half = Math.sqrt(Math.max(0, p.r * p.r - (yy - p.y) ** 2)) * 0.78;
        const off = k % 2 ? 0.6 : -0.6;
        s += P(`M${f(p.x - half + off)} ${f(yy)}H${f(p.x + half + off)}`, 'pcb-finger');
      }
    } else {
      s += P(pill(p.x, p.y, p.w, p.h), 'pcb-pad');
      s += P(`M${p.x - p.w / 2 + 1.6} ${p.y - 0.6}H${p.x + p.w / 2 - 2.4}M${p.x - p.w / 2 + 2.4} ${p.y + 0.6}H${p.x + p.w / 2 - 1.6}`, 'pcb-finger');
    }
    return `<g class="pcb-btnpad" data-btn="${p.id}">${s}</g>`;
  }

  function boardSVG() {
    const o = PCB.outline;
    let s = '';
    s += P(rr(o.x, o.y, o.w, o.h, o.r), 'pcb-outline');
    PCB.holes.forEach(([x, y]) => { s += C(x, y, 2.6, 'pcb-annulus') + C(x, y, 1.4, 'pcb-hole'); });

    // static traces: cartridge bus, memory, flash, crystal, display, power, audio, volume
    let t = '';
    for (let i = 0; i < 12; i++) {
      const fx = 25.6 + (5 + i) * 2, px = f(pinX(i));
      t += P(`M${fx} 9V13L${px} 19V24.8`, 'trace');
    }
    t += P(`M54.6 ${f(pinY(0))}H61V20`, 'trace') + P(`M54.6 ${f(pinY(1))}H63V20`, 'trace');
    for (let i = 0; i < 4; i++) t += P(`M37.4 ${f(pinY(i))}H22`, 'trace');
    t += P(`M37.4 ${f(pinY(10))}H33V46`, 'trace') + P(`M37.4 ${f(pinY(11))}H35V46`, 'trace');
    for (let i = 0; i < 8; i++) {
      const py = f(pinY(i + 2)), xi = f(64 - 0.9 * i), ty = 45 + 2 * i;
      t += P(`M54.6 ${py}H${xi}V${ty}H65.1`, 'trace');
    }
    t += P(`M54.6 ${f(pinY(11))}H82`, 'trace bottom') + C(82, f(pinY(11)), 0.6, 'via');
    t += P(`M${f(pinX(11))} 42.6V66`, 'trace') + P(`M${f(pinX(11))} 66H64`, 'trace bottom') + P(`M64 66V118`, 'trace') +
      C(f(pinX(11)), 66, 0.6, 'via') + C(64, 66, 0.6, 'via');
    t += P('M63 122V137L66 140', 'trace') + P('M65 122V136H74V140', 'trace') + C(66, 140, 1, 'pcb-pad') + C(74, 140, 1, 'pcb-pad');
    t += P('M44 143V138H34L28.5 132.5H26', 'trace power') + P('M21 132.5H17', 'trace power');
    t += P('M14 128V123.5H83V112', 'trace power bottom') + C(14, 123.5, 0.7, 'via') + C(83, 112, 0.7, 'via');
    t += P('M13.5 16H22V22L30 22L30 24.8', 'trace power');
    // test points
    [70, 76, 82, 88].forEach((y, i) => { t += C(80, y, 0.9, 'pcb-pad') + `<text class="pcb-ref sm" x="82" y="${y + 0.9}">TP${i + 1}</text>`; });
    s += `<g class="traces">${t}</g>`;

    // button routes
    let r = '';
    PCB.routes.forEach((rt) => {
      const px = f(pinX(rt.pin));
      const last = rt.pts[rt.pts.length - 1];
      const padX = last[0];
      let pv = `M${px} 42.6V${rt.row}`;
      let bus = `M${px} ${rt.row}H${padX}`;
      let padPath = 'M' + rt.pts.map(([x, y]) => `${x} ${y === null ? rt.row : y}`).join('L');
      r += `<g class="route" data-btn="${rt.btn}">${P(pv, 'trace sig')}${P(bus, 'trace sig bottom')}${P(padPath, 'trace sig')}${C(px, rt.row, 0.6, 'via')}${C(padX, rt.row, 0.6, 'via')}</g>`;
    });
    s += `<g class="routes">${r}</g>`;
    s += PCB.pads.map(padSVG).join('');
    s += PCB.parts.map(partSVG).join('');
    // passives
    [[35.5, 23.4], [55.2, 23.4], [35.5, 43.6], [55.2, 43.6], [24, 33.5], [58, 22], [28, 140], [66, 113]].forEach(([x, y]) => {
      s += P(`M${x} ${y}h1.6v0.9h-1.6z`, 'pcb-passive');
    });
    s += `<text class="pcb-silk" x="74" y="34" text-anchor="middle">PA-1 MAIN</text><text class="pcb-silk" x="74" y="37.6" text-anchor="middle">REV C</text>`;
    return `<svg class="bp board-svg" viewBox="-2 -2 96 156" role="img" aria-labelledby="board-title"><title id="board-title">Main board, front side, with button contacts, microcontroller and connectors</title>${s}</svg>`;
  }

  /* ---------- Sheet 4: the physical prototype ---------- */
  function consoleSVG() {
    const g = G;
    const holes = grilleHoles().map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.78"/>`).join('');
    return `<svg class="console-svg" viewBox="-6 -16 104 172" aria-hidden="true">
      <defs>
        <linearGradient id="resin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f1ece1"/><stop offset=".55" stop-color="#e3dccc"/><stop offset="1" stop-color="#cfc6b3"/>
        </linearGradient>
        <linearGradient id="bezelg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2d3138"/><stop offset="1" stop-color="#1d2025"/>
        </linearGradient>
        <radialGradient id="btnRed" cx=".38" cy=".32" r=".8">
          <stop offset="0" stop-color="#ff8a6e"/><stop offset=".6" stop-color="#e2462b"/><stop offset="1" stop-color="#a92a16"/>
        </radialGradient>
        <radialGradient id="btnDark" cx=".4" cy=".3" r=".9">
          <stop offset="0" stop-color="#4a4f57"/><stop offset="1" stop-color="#1f2226"/>
        </radialGradient>
        <linearGradient id="cartg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style="stop-color: var(--cart-color, #8f99a6)"/><stop offset="1" style="stop-color: var(--cart-shade, #6b7480)"/>
        </linearGradient>
      </defs>
      <g class="c-cart" data-cart>
        <path d="${rr(g.cart.x, -13, g.cart.w, 20, 2.5)}" fill="url(#cartg)" stroke="rgba(0,0,0,.35)" stroke-width=".3"/>
        <path d="M${g.cart.x + 6} -13v5h${g.cart.w - 12}v-5" fill="none" stroke="rgba(0,0,0,.25)" stroke-width=".35"/>
        <text class="c-cart-label" x="46" y="-3.4" text-anchor="middle"></text>
      </g>
      <path d="M${g.power.x} 0v-1.8h${g.power.w}v1.8" fill="#2a2d33"/>
      <rect class="c-power-knob" x="${g.power.x + 0.6}" y="-1.6" width="3.6" height="1.6" fill="#e2462b" data-power/>
      <path d="M${g.W - 0.4} ${g.wheel.y}h2v${g.wheel.h}h-2z" fill="#2a2d33"/>
      <path d="${rr(0, 0, g.W, g.H, g.R)}" fill="url(#resin)"/>
      <path d="${rr(0.6, 0.6, g.W - 1.2, g.H - 1.2, g.R - 0.6)}" fill="none" stroke="rgba(255,255,255,.65)" stroke-width=".5"/>
      <path d="${rr(0, 0, g.W, g.H, g.R)}" fill="none" stroke="rgba(60,50,30,.35)" stroke-width=".35"/>
      <path d="${rr(g.bezel.x, g.bezel.y, g.bezel.w, g.bezel.h, g.bezel.r)}" fill="url(#bezelg)"/>
      <path d="${rr(g.bezel.x + 0.3, g.bezel.y + 0.3, g.bezel.w - 0.6, g.bezel.h - 0.6, g.bezel.r - 0.3)}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width=".5"/>
      <rect x="${g.lcd.x - 0.8}" y="${g.lcd.y - 0.8}" width="${g.lcd.w + 1.6}" height="${g.lcd.h + 1.6}" rx=".6" fill="#0c1a29"/>
      <circle class="c-led" cx="${g.led.x}" cy="${g.led.y}" r="1.05"/>
      <text x="${g.led.x}" y="${g.led.y + 4.2}" text-anchor="middle" class="c-silk dark">PWR</text>
      <text x="46" y="70.8" text-anchor="middle" class="c-silk dark wide">POCKET ARCADE</text>
      <g fill="#3b3428" opacity=".85">${holes}</g>
      ${[0, 1, 2, 3].map((i) => `<path d="M${8 + i * 2.6} 146L${16 + i * 2.6} 138" stroke="rgba(80,66,44,.35)" stroke-width=".7" stroke-linecap="round"/>`).join('')}
      <circle cx="${g.dpad.x}" cy="${g.dpad.y}" r="15" fill="rgba(80,66,44,.08)"/>
      <circle cx="${g.a.x}" cy="${g.a.y}" r="${g.a.r + 1.3}" fill="rgba(80,66,44,.12)"/>
      <circle cx="${g.b.x}" cy="${g.b.y}" r="${g.b.r + 1.3}" fill="rgba(80,66,44,.12)"/>
      <path d="${pill(g.select.x, g.select.y, g.select.w + 1.6, g.select.h + 1.6)}" fill="rgba(80,66,44,.14)"/>
      <path d="${pill(g.start.x, g.start.y, g.start.w + 1.6, g.start.h + 1.6)}" fill="rgba(80,66,44,.14)"/>
      <g class="c-btn" data-btn="dpad">
        <g class="c-dpad-tilt">
          <path d="${dpadPath(g.dpad.x + 0.4, g.dpad.y + 0.8, g.dpad.L, g.dpad.t)}" fill="rgba(0,0,0,.28)"/>
          <path d="${dpadPath(g.dpad.x, g.dpad.y, g.dpad.L, g.dpad.t)}" fill="url(#btnDark)"/>
          <circle cx="${g.dpad.x}" cy="${g.dpad.y}" r="2.3" fill="rgba(0,0,0,.25)"/>
          <path d="M${g.dpad.x} ${g.dpad.y - 9.6}l-1.4 2.2h2.8zM${g.dpad.x} ${g.dpad.y + 9.6}l-1.4 -2.2h2.8zM${g.dpad.x - 9.6} ${g.dpad.y}l2.2 -1.4v2.8zM${g.dpad.x + 9.6} ${g.dpad.y}l-2.2 -1.4v2.8z" fill="rgba(255,255,255,.18)"/>
        </g>
        <circle class="hit" cx="${g.dpad.x}" cy="${g.dpad.y}" r="17" fill="transparent"/>
      </g>
      <g class="c-btn" data-btn="b">
        <circle cx="${g.b.x + 0.4}" cy="${g.b.y + 0.9}" r="${g.b.r}" fill="rgba(0,0,0,.3)"/>
        <circle class="cap" cx="${g.b.x}" cy="${g.b.y}" r="${g.b.r}" fill="url(#btnRed)"/>
        <circle class="hit" cx="${g.b.x}" cy="${g.b.y}" r="${g.b.r + 3}" fill="transparent"/>
      </g>
      <g class="c-btn" data-btn="a">
        <circle cx="${g.a.x + 0.4}" cy="${g.a.y + 0.9}" r="${g.a.r}" fill="rgba(0,0,0,.3)"/>
        <circle class="cap" cx="${g.a.x}" cy="${g.a.y}" r="${g.a.r}" fill="url(#btnRed)"/>
        <circle class="hit" cx="${g.a.x}" cy="${g.a.y}" r="${g.a.r + 3}" fill="transparent"/>
      </g>
      <text x="${g.b.x}" y="${g.b.y + 10.4}" text-anchor="middle" class="c-silk">B</text>
      <text x="${g.a.x}" y="${g.a.y + 10.4}" text-anchor="middle" class="c-silk">A</text>
      <g class="c-btn" data-btn="select">
        <path class="cap" d="${pill(g.select.x, g.select.y, g.select.w, g.select.h)}" fill="#3a3e45"/>
        <rect class="hit" x="${g.select.x - 8}" y="${g.select.y - 5}" width="16" height="10" fill="transparent"/>
      </g>
      <g class="c-btn" data-btn="start">
        <path class="cap" d="${pill(g.start.x, g.start.y, g.start.w, g.start.h)}" fill="#3a3e45"/>
        <rect class="hit" x="${g.start.x - 8}" y="${g.start.y - 5}" width="16" height="10" fill="transparent"/>
      </g>
      <text x="${g.select.x}" y="${g.select.y + 6.4}" text-anchor="middle" class="c-silk">SELECT</text>
      <text x="${g.start.x}" y="${g.start.y + 6.4}" text-anchor="middle" class="c-silk">START</text>
    </svg>`;
  }

  window.PA_GEOM = { G, BOM, PCB, LAYERS, rr, heroSVG, layerSVG, boardSVG, consoleSVG };
})();
