/* Page behaviour: plotted title, drawing callouts, exploded assembly, main board, prototype + bench. */
(function () {
  'use strict';
  const { G, BOM, LAYERS, heroSVG, layerSVG, boardSVG, consoleSVG } = window.PA_GEOM;
  const PA = window.PA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  /* ======================= Sheet 1: plotted title + drawing ======================= */
  const GLYPHS = {
    P: 'M0 6V0H2.8Q4 0 4 1.5Q4 3 2.8 3H0',
    O: 'M1.2 0H2.8Q4 0 4 1.2V4.8Q4 6 2.8 6H1.2Q0 6 0 4.8V1.2Q0 0 1.2 0Z',
    C: 'M4 1.2Q4 0 2.8 0H1.2Q0 0 0 1.2V4.8Q0 6 1.2 6H2.8Q4 6 4 4.8',
    K: 'M0 0V6M4 0L0 3.8M1.45 2.45L4 6',
    E: 'M4 0H0V6H4M0 3H3.2',
    T: 'M0 0H4M2 0V6',
    A: 'M0 6L2 0L4 6M.67 4H3.33',
    R: 'M0 6V0H2.8Q4 0 4 1.5Q4 3 2.8 3H0M2.3 3L4 6',
    D: 'M0 0V6H2.3Q4 6 4 4.3V1.7Q4 0 2.3 0Z'
  };
  function buildTitle() {
    const lines = ['POCKET', 'ARCADE'], adv = 5.4, lh = 9.4;
    let s = '', k = 0;
    lines.forEach((word, li) => {
      const y = li * lh;
      s += `<path class="guide" pathLength="1" style="--d:${0.05 + li * 0.15}s" d="M-1.5 ${y}H32.5M-1.5 ${y + 6}H32.5"/>`;
      word.split('').forEach((ch, i) => {
        s += `<path class="glyph" pathLength="1" style="--d:${(0.35 + k * 0.085).toFixed(3)}s" transform="translate(${(i * adv).toFixed(2)} ${y})" d="${GLYPHS[ch]}"/>`;
        k++;
      });
    });
    s += `<path class="guide guide-red" pathLength="1" style="--d:1.4s" d="M-1.5 ${lh + 7.6}H11"/>`;
    $('#title-art').innerHTML = `<svg viewBox="-2 -1.5 35 19.6" focusable="false">${s}</svg>`;
  }
  buildTitle();

  const heroFig = $('#hero-drawing');
  heroFig.innerHTML = heroSVG();
  $$('.plot path, .plot circle', heroFig).forEach((el) => el.setAttribute('pathLength', '1'));
  const sheet1 = $('#sheet-1');
  if (reduceMotion) sheet1.classList.add('plotted');
  else {
    requestAnimationFrame(() => requestAnimationFrame(() => sheet1.classList.add('plotting')));
    setTimeout(() => { sheet1.classList.remove('plotting'); sheet1.classList.add('plotted'); }, 4200);
  }

  const gaDetail = $('#ga-detail');
  function partHTML(n, withLink) {
    const b = BOM[n - 1];
    return `<h4><span>${b.n}</span>${b.name}</h4><p class="mat">${b.mat}</p><p>${b.note}</p>` +
      (withLink ? `<p style="margin-top:8px"><button type="button" class="link-btn" data-goto="${b.n}">Find it in the exploded view</button></p>` : '');
  }
  $$('.balloon', heroFig).forEach((b) => {
    const n = +b.dataset.part;
    const show = () => {
      $$('.balloon.on', heroFig).forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
      gaDetail.innerHTML = partHTML(n, true);
    };
    b.addEventListener('mouseenter', show);
    b.addEventListener('focus', show);
    b.addEventListener('click', show);
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
  });
  gaDetail.addEventListener('click', (e) => {
    const t = e.target.closest('[data-goto]');
    if (!t) return;
    const n = +t.dataset.goto;
    selectPart(n);
    const sec = $('#sheet-2');
    const top = sec.getBoundingClientRect().top + scrollY + (sec.offsetHeight - innerHeight) * 0.72;
    scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ======================= Sheet 2: exploded assembly ======================= */
  const xpSec = $('#sheet-2'), stage = $('#xp-stage'), world = $('#xp-world');
  const xpDetail = $('#xp-detail'), sepOut = $('#xp-sep');
  const SPREAD_MM = 20;
  const TAGS = {
    cart: [20, 4], rear: [0, 104], power: [16, 98], pcb: [3, 104], lcd: [14, 58],
    membrane: [5, 112], buttons: [12, 102], front: [0, 104], lens: [10, 58]
  };
  const layerEls = LAYERS.map((L) => {
    const el = document.createElement('div');
    el.className = 'xp-layer';
    el.dataset.key = L.key;
    const ghost = L.key === 'membrane' || L.key === 'lens' ? '' : `<div class="slab ghost" style="transform:translateZ(calc(var(--s) * -1.4))">${layerSVG(L.key)}</div>`;
    const [tx, ty] = TAGS[L.key];
    el.innerHTML = `${ghost}<div class="slab">${layerSVG(L.key)}</div>` +
      `<div class="xp-tag" style="left:${((tx + 4) / 100 * 100).toFixed(2)}%;top:${((ty + 16) / 172 * 100).toFixed(2)}%"><button type="button" data-items="${L.items.join(',')}" aria-label="${L.items.map((n) => BOM[n - 1].name).join(', ')}">${L.items.join(' ')}</button></div>`;
    world.appendChild(el);
    return { L, el };
  });

  const bomBody = $('#bom tbody');
  bomBody.innerHTML = BOM.map((b) => `<tr data-part="${b.n}" tabindex="0"><td>${b.n}</td><td>${b.name}</td><td>${b.qty}</td></tr>`).join('');

  let selected = 0;
  function layerOf(n) { return layerEls.find(({ L }) => L.items.includes(n)); }
  function highlight(n, temp) {
    const hit = n ? layerOf(n) : null;
    layerEls.forEach((x) => {
      x.el.classList.toggle('hl', x === hit);
      x.el.classList.toggle('dim', !!hit && x !== hit && !temp);
    });
  }
  function selectPart(n) {
    selected = n;
    highlight(n);
    $$('tr', bomBody).forEach((tr) => tr.classList.toggle('on', +tr.dataset.part === n));
    const b = BOM[n - 1];
    xpDetail.innerHTML = `<h4>${b.n}. ${b.name}</h4><p class="mat">${b.mat}${b.qty > 1 ? ', ' + b.qty + ' off' : ''}</p><p>${b.note}</p>`;
  }
  function clearPreview() { if (selected) highlight(selected); else highlight(0); }
  xpDetail.innerHTML = '<p>Pick a part in the list or on the drawing.</p>';

  $$('tr', bomBody).forEach((tr) => {
    const n = +tr.dataset.part;
    tr.addEventListener('click', () => selectPart(n));
    tr.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectPart(n); } });
    tr.addEventListener('mouseenter', () => highlight(n, true));
    tr.addEventListener('mouseleave', clearPreview);
  });
  world.addEventListener('click', (e) => {
    const tag = e.target.closest('.xp-tag button');
    if (tag) {
      const items = tag.dataset.items.split(',').map(Number);
      const i = items.indexOf(selected);
      selectPart(items[(i + 1) % items.length]);
      return;
    }
    const layer = e.target.closest('.xp-layer');
    if (layer && e.target.classList.contains('fillable') && !dragMoved) {
      const items = LAYERS.find((L) => L.key === layer.dataset.key).items;
      const i = items.indexOf(selected);
      selectPart(items[(i + 1) % items.length]);
    }
  });
  world.addEventListener('mouseover', (e) => {
    const layer = e.target.closest('.xp-layer');
    if (layer && (e.target.classList.contains('fillable') || e.target.closest('.xp-tag'))) {
      const items = LAYERS.find((L) => L.key === layer.dataset.key).items;
      highlight(items[0], true);
    }
  });
  world.addEventListener('mouseout', clearPreview);

  let rot = { rx: 0, rz: 0 }, drag = null, dragMoved = false, xpScale = 3, xpProgress = 0;
  function sizeStage() {
    const r = stage.getBoundingClientRect();
    xpScale = clamp(Math.min(r.width / 190, r.height / 190), 1.2, 4.6);
    world.style.setProperty('--s', xpScale + 'px');
  }
  function renderXP() {
    const r = xpSec.getBoundingClientRect();
    const total = xpSec.offsetHeight - innerHeight;
    xpProgress = clamp(-r.top / Math.max(1, total), 0, 1);
    const e = smooth(clamp((xpProgress - 0.04) / 0.56, 0, 1));
    const rx = clamp(60 - e * 3 + rot.rx, 15, 85), rz = -36 + xpProgress * 12 + rot.rz;
    world.style.setProperty('--rx', rx.toFixed(2) + 'deg');
    world.style.setProperty('--rz', rz.toFixed(2) + 'deg');
    const zMin = -1.0 * SPREAD_MM * e, zMax = 17.5 + 4.7 * SPREAD_MM * e;
    world.style.setProperty('--zc', (-(zMin + zMax) / 2 * xpScale).toFixed(1) + 'px');
    layerEls.forEach(({ L, el }) => {
      const z = (L.z + e * L.spread * SPREAD_MM) * xpScale;
      const y = (L.slide || 0) * e * xpScale;
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px)`;
    });
    sepOut.textContent = Math.round((4.7 + 1.0) * SPREAD_MM * e + 15);
  }
  let xpQueued = false;
  function queueXP() { if (!xpQueued) { xpQueued = true; requestAnimationFrame(() => { xpQueued = false; renderXP(); }); } }
  addEventListener('scroll', queueXP, { passive: true });
  addEventListener('resize', () => { sizeStage(); queueXP(); });
  sizeStage(); renderXP();

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.xp-tag')) return;
    drag = { x: e.clientX, y: e.clientY, rx: rot.rx, rz: rot.rz, id: e.pointerId, type: e.pointerType };
    dragMoved = false;
  });
  addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) { dragMoved = true; stage.classList.add('dragging'); }
    rot.rz = drag.rz + dx * 0.35;
    if (drag.type === 'mouse') rot.rx = clamp(drag.rx - dy * 0.25, -40, 28);
    queueXP();
  });
  const endDrag = () => { drag = null; stage.classList.remove('dragging'); setTimeout(() => { dragMoved = false; }, 0); };
  addEventListener('pointerup', endDrag);
  addEventListener('pointercancel', endDrag);
  $('#xp-reset').addEventListener('click', () => {
    world.style.transition = 'transform .5s cubic-bezier(.3,.7,.2,1)';
    rot = { rx: 0, rz: 0 }; renderXP();
    setTimeout(() => { world.style.transition = ''; }, 520);
  });

  /* ======================= Sheet 3: main board ======================= */
  const boardFig = $('#board-fig');
  boardFig.innerHTML = boardSVG();
  const partCard = $('#part-card');
  const PARTS = window.PA_GEOM.PCB.parts;
  function showPart(id) {
    const p = PARTS.find((x) => x.id === id);
    if (!p) return;
    $$('.pcb-part', boardFig).forEach((g) => g.classList.toggle('on', g.dataset.id === id));
    partCard.innerHTML = `<p class="part-ref">${p.id}</p><h3 class="part-name">${p.name}</h3><p class="part-desc">${p.desc}</p>`;
  }
  $$('.pcb-part', boardFig).forEach((g) => {
    const id = g.dataset.id;
    g.addEventListener('mouseenter', () => showPart(id));
    g.addEventListener('focus', () => showPart(id));
    g.addEventListener('click', () => showPart(id));
  });
  showPart('U1');

  /* ======================= input register displays ======================= */
  const BITS = [['up', '↑', 'Up'], ['down', '↓', 'Down'], ['left', '←', 'Left'], ['right', '→', 'Right'], ['a', 'A', 'A'], ['b', 'B', 'B'], ['start', 'St', 'Start'], ['select', 'Se', 'Select']];
  ['#reg-bits-board', '#reg-bits-play'].forEach((sel) => {
    $(sel).innerHTML = BITS.map(([k, sym, name], i) => `<div class="reg-bit" data-btn="${k}" title="${name}, bit ${i}"><i>${sym}</i>${i}</div>`).join('');
  });
  const bitEls = $$('.reg-bit');
  const routeEls = {}, padEls = {};
  $$('.route', boardFig).forEach((r) => { routeEls[r.dataset.btn] = r; });
  $$('.pcb-btnpad', boardFig).forEach((p) => { padEls[p.dataset.btn] = p; });
  const mcu = $('.pcb-part[data-id="U1"]', boardFig);

  /* ======================= Sheet 4: prototype ======================= */
  const consoleEl = $('#console');
  consoleEl.insertAdjacentHTML('afterbegin', consoleSVG());
  const csvg = $('.console-svg', consoleEl);
  PA.sys.attach($('#screen'));
  const btnEls = {};
  $$('.c-btn', csvg).forEach((g) => { btnEls[g.dataset.btn] = g; });

  function syncButtons(b, down) {
    const H = PA.input.isHeld;
    ['a', 'b', 'start', 'select'].forEach((k) => btnEls[k].classList.toggle('down', H(k)));
    const d = btnEls.dpad;
    ['up', 'down', 'left', 'right'].forEach((k) => d.classList.toggle('tilt-' + k, H(k)));
    let any = false;
    BITS.forEach(([k]) => {
      const h = H(k);
      if (h) any = true;
      if (routeEls[k]) routeEls[k].classList.toggle('live', h);
      if (padEls[k]) padEls[k].classList.toggle('live', h);
    });
    bitEls.forEach((el) => el.classList.toggle('on', H(el.dataset.btn)));
    mcu.classList.toggle('live', any);
  }
  PA.input.onChange(syncButtons);

  // pointer / touch on the console buttons (multi-touch aware)
  const pointers = new Map();
  function toSVG(e) {
    const m = csvg.getScreenCTM();
    if (!m) return { x: 0, y: 0 };
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: pt.x, y: pt.y };
  }
  function pointerButtons(e, g) {
    const k = g.dataset.btn;
    if (k !== 'dpad') return [k];
    const { x, y } = toSVG(e);
    const dx = x - G.dpad.x, dy = y - G.dpad.y, dz = 2.2, out = [];
    if (Math.abs(dx) > dz && Math.abs(dx) > Math.abs(dy) * 0.45) out.push(dx < 0 ? 'left' : 'right');
    if (Math.abs(dy) > dz && Math.abs(dy) > Math.abs(dx) * 0.45) out.push(dy < 0 ? 'up' : 'down');
    return out;
  }
  function applyTouch() {
    const held = new Set();
    pointers.forEach((st) => st.btns.forEach((b) => held.add(b)));
    ['up', 'down', 'left', 'right', 'a', 'b', 'start', 'select'].forEach((b) => PA.input.set('touch', b, held.has(b)));
  }
  csvg.addEventListener('pointerdown', (e) => {
    const g = e.target.closest('.c-btn');
    if (!g) return;
    e.preventDefault();
    try { g.setPointerCapture(e.pointerId); } catch (err) { /* old browsers */ }
    const st = { g, btns: pointerButtons(e, g) };
    const before = pointers.size;
    pointers.set(e.pointerId, st);
    applyTouch();
    if (e.pointerType !== 'mouse' && navigator.vibrate && st.btns.length && before >= 0) navigator.vibrate(6);
  });
  csvg.addEventListener('pointermove', (e) => {
    const st = pointers.get(e.pointerId);
    if (!st || st.g.dataset.btn !== 'dpad') return;
    const nb = pointerButtons(e, st.g);
    if (nb.join() !== st.btns.join()) {
      st.btns = nb; applyTouch();
      if (e.pointerType !== 'mouse' && navigator.vibrate && nb.length) navigator.vibrate(4);
    }
  });
  const upPointer = (e) => { if (pointers.delete(e.pointerId)) applyTouch(); };
  csvg.addEventListener('pointerup', upPointer);
  csvg.addEventListener('pointercancel', upPointer);
  csvg.addEventListener('lostpointercapture', upPointer);
  csvg.addEventListener('contextmenu', (e) => e.preventDefault());

  // keyboard
  const KEYMAP = {
    ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
    KeyZ: 'a', KeyJ: 'a', Space: 'a', KeyX: 'b', KeyK: 'b', Enter: 'start', NumpadEnter: 'start', ShiftLeft: 'select', ShiftRight: 'select'
  };
  let playInView = false, boardInView = false, focusMode = false;
  const capturing = () => playInView || focusMode;
  addEventListener('keydown', (e) => {
    const b = KEYMAP[e.code];
    if (!b || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
    // Enter/Space on a page control activates that control. While the console is being played, only
    // the play sheet's own controls keep that right: a control elsewhere still holding focus from an
    // earlier click is off screen, and pressing Start must not fire it.
    const control = t && t.closest && t.closest('a, button, [role="button"], tr[tabindex]');
    if ((e.code === 'Enter' || e.code === 'Space') && control && t.id !== 'power-hit' &&
        (!capturing() || control.closest('#sheet-4'))) return;
    if (!capturing() && !boardInView) return;
    if (capturing()) e.preventDefault();
    if (!e.repeat) PA.input.set('key', b, true);
  });
  addEventListener('keyup', (e) => { const b = KEYMAP[e.code]; if (b) PA.input.set('key', b, false); });
  addEventListener('blur', () => { PA.input.clearSource('key'); pointers.clear(); applyTouch(); });

  // power
  const powerHit = $('#power-hit');
  function togglePower() {
    if (PA.sys.state === 'off') PA.sys.powerOn(); else PA.sys.powerOff();
  }
  powerHit.addEventListener('click', togglePower);
  $('[data-power]', csvg).addEventListener('click', togglePower);
  PA.sys.on('power', (on) => {
    consoleEl.classList.toggle('on', on);
    powerHit.setAttribute('aria-pressed', String(on));
    if (!on) setCart(null);
  });

  // cartridges
  const rackList = $('#rack-list');
  function cartSVG(g) {
    return `<svg viewBox="-1 -1 54 60" aria-hidden="true">
      <path d="${window.PA_GEOM.rr(0, 0, 52, 58, 2.5)}" fill="rgba(13,42,76,.6)" stroke="#e6f0f7" stroke-width=".9"/>
      <path d="M6 0v5h40v-5" fill="none" stroke="rgba(230,240,247,.5)" stroke-width=".6"/>
      <rect x="6" y="9" width="40" height="30" rx="1.6" fill="${g.color}"/>
      <path d="M6 15h40" stroke="rgba(255,255,255,.35)" stroke-width=".5"/>
      <text x="26" y="35" text-anchor="middle" font-size="5.2" fill="rgba(255,255,255,.95)" font-family="Bahnschrift, DIN Alternate, sans-serif" letter-spacing=".5">${g.title}</text>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${8.5 + i * 4}" y="51" width="2" height="5" fill="rgba(230,240,247,.55)"/>`).join('')}
    </svg>`;
  }
  rackList.innerHTML = PA.sys.games.map((g) => `<li><button type="button" class="cart-card" data-id="${g.id}">
      ${cartSVG(g)}
      <span><span class="cart-title">${g.title.charAt(0) + g.title.slice(1).toLowerCase()}</span>
      <span class="cart-blurb">${g.blurb}</span>
      <span class="cart-best" data-best="${g.id}"></span></span>
    </button></li>`).join('');
  function refreshBest() {
    $$('[data-best]').forEach((el) => {
      const id = el.dataset.best, hi = PA.sys.hiscore(id);
      const inserted = PA.sys.game && PA.sys.game.id === id;
      el.innerHTML = (inserted ? '<span class="cart-state">In the console. </span>' : '') + (hi ? 'Best score ' + hi : 'Not played yet');
    });
  }
  refreshBest();
  $$('.cart-card', rackList).forEach((b) => b.addEventListener('click', () => {
    PA.sys.insert(b.dataset.id);
    b.blur();
    if (innerWidth <= 900 && !focusMode) consoleEl.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  }));
  function setCart(g) {
    consoleEl.classList.toggle('has-cart', !!g);
    $$('.cart-card', rackList).forEach((b) => b.classList.toggle('inserted', !!g && b.dataset.id === g.id));
    if (g) {
      consoleEl.style.setProperty('--cart-color', g.color);
      consoleEl.style.setProperty('--cart-shade', g.shade);
      $('.c-cart-label', csvg).textContent = g.title;
    }
    refreshBest();
  }
  PA.sys.on('cart', setCart);
  PA.sys.on('menu', (g) => {
    $$('.cart-card', rackList).forEach((b) => b.classList.toggle('picked', b.dataset.id === g.id));
  });

  // sound controls
  const muteBtn = $('#btn-mute'), vol = $('#vol');
  const savedVol = PA.store.get('vol', 60), savedMute = PA.store.get('mute', false);
  vol.value = savedVol; PA.audio.volume = savedVol / 100;
  PA.audio.muted = savedMute; muteBtn.setAttribute('aria-pressed', String(savedMute));
  muteBtn.addEventListener('click', () => {
    const m = !PA.audio.muted;
    PA.audio.setMuted(m); muteBtn.setAttribute('aria-pressed', String(m)); PA.store.set('mute', m);
    muteBtn.blur();
  });
  vol.addEventListener('input', () => { PA.audio.setVolume(vol.value / 100); PA.store.set('vol', +vol.value); });

  // full screen play
  const focusBtn = $('#btn-focus');
  function setFocus(on) {
    focusMode = on;
    document.body.classList.toggle('focus-mode', on);
    PA.sys.autoPower = capturing();
    if (on) { $('#focus-exit').focus({ preventScroll: true }); $('#focus-exit').blur(); }
    else focusBtn.focus({ preventScroll: true });
  }
  focusBtn.addEventListener('click', () => setFocus(true));
  $('#focus-exit').addEventListener('click', () => setFocus(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && focusMode) setFocus(false); });

  /* ======================= visibility: sheets, auto-pause ======================= */
  const navLinks = $$('.tb-sheets a');
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) navLinks.forEach((a) => a.setAttribute('aria-current', String(a.dataset.sheet === en.target.dataset.sheet)));
    });
  }, { rootMargin: '-48% 0px -48% 0px' });
  $$('.sheet').forEach((s) => secObs.observe(s));

  function pauseIfPlaying() {
    if (PA.sys.state === 'game') { PA.sys.state = 'pause'; PA.sys.pauseIndex = 0; }
  }
  // "in view" means the console itself is mostly on screen, not just its (very tall on phones) section
  new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      playInView = en.intersectionRatio > 0.45;
      PA.sys.autoPower = capturing();
      if (!capturing()) pauseIfPlaying();
    });
  }, { threshold: [0, 0.2, 0.45, 0.7, 1] }).observe($('#console'));
  new IntersectionObserver((entries) => {
    entries.forEach((en) => { boardInView = en.intersectionRatio > 0.3; });
  }, { threshold: [0, 0.3, 0.6] }).observe($('#board-fig'));
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseIfPlaying(); });
  PA.sys.autoPower = false;

  /* ======================= test bench ======================= */
  const msOut = $('#b-ms'), statusOut = $('#b-status');
  const fCan = $('#b-frames'), fCtx = fCan.getContext('2d');
  const sCan = $('#b-scope'), sCtx = sCan.getContext('2d');
  const hist = new Array(60).fill(0);
  let scopeBuf = null, benchN = 0, lastStatus = '';
  const LINE = '#e6f0f7', DIM = 'rgba(230,240,247,.25)', RED = '#ff6a45';
  function statusText() {
    const s = PA.sys;
    switch (s.state) {
      case 'off': return 'Off. Slide the power switch or press any button.';
      case 'boot': return 'Starting up';
      case 'eject': return 'Changing cartridge';
      case 'menu': return 'Cartridge menu';
      case 'pause': return 'Paused: ' + cap(s.game.title);
      case 'game': return 'Running ' + cap(s.game.title) + ' at ' + s.fps + ' fps';
      default: return '';
    }
  }
  const cap = (t) => t.charAt(0) + t.slice(1).toLowerCase();
  PA.sys.on('frame', () => {
    benchN++;
    hist.push(PA.sys.frameMs); hist.shift();
    if (!(playInView || focusMode)) return;
    if (benchN % 8 === 0) msOut.textContent = PA.sys.frameMs.toFixed(1);
    if (benchN % 15 === 0) {
      const st = statusText();
      if (st !== lastStatus) { statusOut.textContent = st; lastStatus = st; }
      refreshBestThrottled();
    }
    // frame-time bars
    const fw = fCan.width, fh = fCan.height;
    fCtx.clearRect(0, 0, fw, fh);
    fCtx.fillStyle = DIM; fCtx.fillRect(0, 0, fw, 1);
    const bw = fw / hist.length;
    hist.forEach((v, i) => {
      const h = clamp(v / 16.7, 0, 1) * (fh - 2);
      fCtx.fillStyle = v > 12 ? RED : LINE;
      fCtx.fillRect(i * bw + 1, fh - h, Math.max(1, bw - 2), Math.max(1, h));
    });
    // scope
    const sw = sCan.width, sh = sCan.height;
    sCtx.clearRect(0, 0, sw, sh);
    sCtx.strokeStyle = DIM; sCtx.lineWidth = 1;
    sCtx.beginPath(); sCtx.moveTo(0, sh / 2 + 0.5); sCtx.lineTo(sw, sh / 2 + 0.5); sCtx.stroke();
    const an = PA.audio.analyser;
    sCtx.strokeStyle = LINE; sCtx.lineWidth = 1.5;
    sCtx.beginPath();
    if (an) {
      if (!scopeBuf) scopeBuf = new Uint8Array(an.fftSize);
      an.getByteTimeDomainData(scopeBuf);
      // trigger on a rising edge so the trace holds still
      let start = 0;
      for (let i = 1; i < scopeBuf.length / 2; i++) if (scopeBuf[i - 1] < 128 && scopeBuf[i] >= 128) { start = i; break; }
      const n = Math.min(scopeBuf.length - start, 400);
      for (let i = 0; i < n; i++) {
        const x = i / (n - 1) * sw, y = sh / 2 - (scopeBuf[start + i] - 128) / 128 * (sh / 2 - 3) * 1.6;
        i ? sCtx.lineTo(x, clamp(y, 1, sh - 1)) : sCtx.moveTo(x, y);
      }
    } else { sCtx.moveTo(0, sh / 2); sCtx.lineTo(sw, sh / 2); }
    sCtx.stroke();
  });
  let bestT = 0;
  function refreshBestThrottled() { const n = performance.now(); if (n - bestT > 2000) { bestT = n; refreshBest(); } }
  statusOut.textContent = statusText();
})();
