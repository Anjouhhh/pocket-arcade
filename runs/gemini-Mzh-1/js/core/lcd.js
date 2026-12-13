(function (global) {
  'use strict';

  var PA = (global.PA = global.PA || {});
  var WIDTH = 160;
  var HEIGHT = 144;
  var SCALE = 4;
  var PHYS_W = WIDTH * SCALE;
  var PHYS_H = HEIGHT * SCALE;

  var PALETTES = {
    olive: {
      name: 'DMG OLIVE',
      shades: [
        [155, 188, 15],
        [139, 172, 15],
        [48, 98, 48],
        [15, 56, 15]
      ],
      gridTint: [145, 177, 15],
      offShade: [112, 134, 34]
    },
    amber: {
      name: 'EL AMBER',
      shades: [
        [255, 210, 125],
        [224, 159, 62],
        [158, 71, 22],
        [59, 23, 6]
      ],
      gridTint: [240, 196, 114],
      offShade: [110, 88, 52]
    },
    cyan: {
      name: 'CYAN PHOSPHOR',
      shades: [
        [214, 238, 255],
        [126, 194, 245],
        [38, 100, 158],
        [9, 32, 56]
      ],
      gridTint: [198, 224, 245],
      offShade: [54, 88, 118]
    }
  };

  var BAYER4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5]
  ];

  // Crisp 5x7 pixel font (rows encoded as 5-bit integers, MSB = left)
  var FONT5X7 = {
    ' ': [0, 0, 0, 0, 0, 0, 0],
    '0': [14, 17, 19, 21, 25, 17, 14],
    '1': [4, 12, 4, 4, 4, 4, 14],
    '2': [14, 17, 1, 6, 8, 16, 31],
    '3': [31, 2, 4, 6, 1, 17, 14],
    '4': [2, 6, 10, 18, 31, 2, 2],
    '5': [31, 16, 30, 1, 1, 17, 14],
    '6': [6, 8, 16, 30, 17, 17, 14],
    '7': [31, 1, 2, 4, 8, 8, 8],
    '8': [14, 17, 17, 14, 17, 17, 14],
    '9': [14, 17, 17, 15, 1, 2, 12],
    'A': [14, 17, 17, 31, 17, 17, 17],
    'B': [30, 17, 17, 30, 17, 17, 30],
    'C': [14, 17, 16, 16, 16, 17, 14],
    'D': [28, 18, 17, 17, 17, 18, 28],
    'E': [31, 16, 16, 30, 16, 16, 31],
    'F': [31, 16, 16, 30, 16, 16, 16],
    'G': [14, 17, 16, 23, 17, 17, 15],
    'H': [17, 17, 17, 31, 17, 17, 17],
    'I': [14, 4, 4, 4, 4, 4, 14],
    'J': [7, 2, 2, 2, 18, 18, 12],
    'K': [17, 18, 20, 24, 20, 18, 17],
    'L': [16, 16, 16, 16, 16, 16, 31],
    'M': [17, 27, 21, 21, 17, 17, 17],
    'N': [17, 25, 21, 19, 17, 17, 17],
    'O': [14, 17, 17, 17, 17, 17, 14],
    'P': [30, 17, 17, 30, 16, 16, 16],
    'Q': [14, 17, 17, 17, 21, 18, 13],
    'R': [30, 17, 17, 30, 20, 18, 17],
    'S': [15, 16, 16, 14, 1, 1, 30],
    'T': [31, 4, 4, 4, 4, 4, 4],
    'U': [17, 17, 17, 17, 17, 17, 14],
    'V': [17, 17, 17, 17, 17, 10, 4],
    'W': [17, 17, 17, 21, 21, 27, 17],
    'X': [17, 17, 10, 4, 10, 17, 17],
    'Y': [17, 17, 10, 4, 4, 4, 4],
    'Z': [31, 1, 2, 4, 8, 16, 31],
    ':': [0, 4, 4, 0, 4, 4, 0],
    '.': [0, 0, 0, 0, 0, 12, 12],
    ',': [0, 0, 0, 0, 4, 4, 8],
    '-': [0, 0, 0, 14, 0, 0, 0],
    '+': [0, 4, 4, 31, 4, 4, 0],
    '/': [1, 2, 2, 4, 8, 8, 16],
    '!': [4, 4, 4, 4, 4, 0, 4],
    '?': [14, 17, 1, 6, 4, 0, 4],
    '%': [25, 25, 2, 4, 8, 19, 19],
    '(': [2, 4, 8, 8, 8, 4, 2],
    ')': [8, 4, 2, 2, 2, 4, 8],
    '[': [14, 8, 8, 8, 8, 8, 14],
    ']': [14, 2, 2, 2, 2, 2, 14],
    '<': [2, 4, 8, 16, 8, 4, 2],
    '>': [8, 4, 2, 1, 2, 4, 8],
    '=': [0, 0, 31, 0, 31, 0, 0],
    '*': [0, 21, 14, 31, 14, 21, 0],
    '#': [10, 31, 10, 10, 31, 10, 0],
    '♥': [0, 10, 31, 31, 14, 4, 0],
    '★': [4, 4, 31, 14, 10, 17, 0],
    '▲': [0, 4, 14, 31, 0, 0, 0],
    '▼': [0, 0, 31, 14, 4, 0, 0],
    '◀': [2, 6, 14, 30, 14, 6, 2],
    '▶': [8, 12, 14, 15, 14, 12, 8],
    '×': [0, 17, 10, 4, 10, 17, 0]
  };

  // Compact 3x5 pixel font for tight HUD readouts
  var FONT3X5 = {
    ' ': [0, 0, 0, 0, 0],
    '0': [7, 5, 5, 5, 7],
    '1': [2, 6, 2, 2, 7],
    '2': [7, 1, 7, 4, 7],
    '3': [7, 1, 7, 1, 7],
    '4': [5, 5, 7, 1, 1],
    '5': [7, 4, 7, 1, 7],
    '6': [7, 4, 7, 5, 7],
    '7': [7, 1, 2, 2, 2],
    '8': [7, 5, 7, 5, 7],
    '9': [7, 5, 7, 1, 7],
    'A': [2, 5, 7, 5, 5],
    'B': [6, 5, 6, 5, 6],
    'C': [7, 4, 4, 4, 7],
    'D': [6, 5, 5, 5, 6],
    'E': [7, 4, 6, 4, 7],
    'F': [7, 4, 6, 4, 4],
    'G': [7, 4, 5, 5, 7],
    'H': [5, 5, 7, 5, 5],
    'I': [7, 2, 2, 2, 7],
    'J': [1, 1, 1, 5, 7],
    'K': [5, 5, 6, 5, 5],
    'L': [4, 4, 4, 4, 7],
    'M': [5, 7, 5, 5, 5],
    'N': [5, 7, 7, 5, 5],
    'O': [7, 5, 5, 5, 7],
    'P': [7, 5, 7, 4, 4],
    'Q': [7, 5, 5, 7, 1],
    'R': [7, 5, 6, 5, 5],
    'S': [7, 4, 7, 1, 7],
    'T': [7, 2, 2, 2, 2],
    'U': [5, 5, 5, 5, 7],
    'V': [5, 5, 5, 2, 2],
    'W': [5, 5, 5, 7, 5],
    'X': [5, 5, 2, 5, 5],
    'Y': [5, 5, 2, 2, 2],
    'Z': [7, 1, 2, 4, 7],
    ':': [0, 2, 0, 2, 0],
    '.': [0, 0, 0, 0, 2],
    '-': [0, 0, 7, 0, 0],
    '+': [0, 2, 7, 2, 0],
    '/': [1, 1, 2, 4, 4],
    '!': [2, 2, 2, 0, 2],
    '%': [5, 1, 2, 4, 5],
    '[': [6, 4, 4, 4, 6],
    ']': [3, 1, 1, 1, 3],
    '♥': [0, 5, 7, 2, 0],
    '★': [2, 7, 2, 5, 0],
    '▶': [4, 6, 7, 6, 4],
    '×': [0, 5, 2, 5, 0]
  };

  var isLE = new Uint8Array(new Uint32Array([0x11223344]).buffer)[0] === 0x44;
  function packRGB(r, g, b) {
    return isLE
      ? (255 << 24) | (b << 16) | (g << 8) | r
      : (r << 24) | (g << 16) | (b << 8) | 255;
  }

  var fb = new Uint8Array(WIDTH * HEIGHT);
  var prevFb = new Uint8Array(WIDTH * HEIGHT);
  var canvas = null;
  var ctx = null;
  var imgData = null;
  var u32 = null;

  var activePaletteKey = (PA.state && PA.state.getSettings().palette) || 'olive';
  if (!PALETTES[activePaletteKey]) activePaletteKey = 'olive';

  var packedShades = new Uint32Array(4);
  var packedBlend = new Uint32Array(16); // [prev*4 + curr]
  var packedGrid = 0;
  var packedOff = 0;

  var shakeX = 0;
  var shakeY = 0;
  var shakeFrames = 0;
  var shakeIntensity = 0;
  var powered = true;

  var reducedMotion = !!(
    global.matchMedia &&
    global.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  function rebuildPaletteCache() {
    var p = PALETTES[activePaletteKey];
    for (var i = 0; i < 4; i++) {
      var c = p.shades[i];
      packedShades[i] = packRGB(c[0], c[1], c[2]);
    }
    for (var prev = 0; prev < 4; prev++) {
      for (var curr = 0; curr < 4; curr++) {
        var cp = p.shades[prev];
        var cc = p.shades[curr];
        var r = Math.round(cc[0] * 0.86 + cp[0] * 0.14);
        var g = Math.round(cc[1] * 0.86 + cp[1] * 0.14);
        var b = Math.round(cc[2] * 0.86 + cp[2] * 0.14);
        packedBlend[prev * 4 + curr] = packRGB(r, g, b);
      }
    }
    packedGrid = packRGB(p.gridTint[0], p.gridTint[1], p.gridTint[2]);
    packedOff = packRGB(p.offShade[0], p.offShade[1], p.offShade[2]);
  }
  rebuildPaletteCache();

  function psetRaw(x, y, shade) {
    var ix = (x + shakeX) | 0;
    var iy = (y + shakeY) | 0;
    if (ix < 0 || ix >= WIDTH || iy < 0 || iy >= HEIGHT) return;
    fb[iy * WIDTH + ix] = shade & 3;
  }

  PA.lcd = {
    WIDTH: WIDTH,
    HEIGHT: HEIGHT,
    PALETTES: PALETTES,
    init: function (canvasEl) {
      canvas = canvasEl;
      canvas.width = PHYS_W;
      canvas.height = PHYS_H;
      ctx = canvas.getContext('2d', { alpha: false });
      imgData = ctx.createImageData(PHYS_W, PHYS_H);
      u32 = new Uint32Array(imgData.data.buffer);
    },
    setPowered: function (on) {
      powered = !!on;
      if (!powered) {
        fb.fill(0);
        prevFb.fill(0);
      }
    },
    isPowered: function () {
      return powered;
    },
    setPalette: function (key) {
      if (!PALETTES[key]) return;
      activePaletteKey = key;
      rebuildPaletteCache();
      if (PA.state) PA.state.updateSettings({ palette: key });
    },
    getPalette: function () {
      return activePaletteKey;
    },
    cyclePalette: function () {
      var keys = ['olive', 'amber', 'cyan'];
      var next = keys[(keys.indexOf(activePaletteKey) + 1) % keys.length];
      PA.lcd.setPalette(next);
      return next;
    },
    shake: function (frames, intensity) {
      if (reducedMotion) return;
      shakeFrames = Math.max(shakeFrames, frames | 0);
      shakeIntensity = Math.max(shakeIntensity, intensity || 2);
    },
    stepEffects: function () {
      if (shakeFrames > 0) {
        shakeFrames--;
        shakeX = Math.round((Math.random() * 2 - 1) * shakeIntensity);
        shakeY = Math.round((Math.random() * 2 - 1) * shakeIntensity);
        if (shakeFrames === 0) {
          shakeX = 0;
          shakeY = 0;
          shakeIntensity = 0;
        }
      }
    },
    clear: function (shade) {
      fb.fill((shade || 0) & 3);
    },
    pset: psetRaw,
    pget: function (x, y) {
      var ix = x | 0;
      var iy = y | 0;
      if (ix < 0 || ix >= WIDTH || iy < 0 || iy >= HEIGHT) return 0;
      return fb[iy * WIDTH + ix];
    },
    hline: function (x, y, len, shade) {
      var iy = (y + shakeY) | 0;
      if (iy < 0 || iy >= HEIGHT) return;
      var s = shade & 3;
      var x0 = Math.max(0, (x + shakeX) | 0);
      var x1 = Math.min(WIDTH, (x + shakeX + len) | 0);
      var row = iy * WIDTH;
      for (var ix = x0; ix < x1; ix++) fb[row + ix] = s;
    },
    vline: function (x, y, len, shade) {
      var ix = (x + shakeX) | 0;
      if (ix < 0 || ix >= WIDTH) return;
      var s = shade & 3;
      var y0 = Math.max(0, (y + shakeY) | 0);
      var y1 = Math.min(HEIGHT, (y + shakeY + len) | 0);
      for (var iy = y0; iy < y1; iy++) fb[iy * WIDTH + ix] = s;
    },
    line: function (x0, y0, x1, y1, shade) {
      x0 |= 0; y0 |= 0; x1 |= 0; y1 |= 0;
      var dx = Math.abs(x1 - x0);
      var dy = -Math.abs(y1 - y0);
      var sx = x0 < x1 ? 1 : -1;
      var sy = y0 < y1 ? 1 : -1;
      var err = dx + dy;
      while (true) {
        psetRaw(x0, y0, shade);
        if (x0 === x1 && y0 === y1) break;
        var e2 = 2 * err;
        if (e2 >= dy) { err += dy; x0 += sx; }
        if (e2 <= dx) { err += dx; y0 += sy; }
      }
    },
    rect: function (x, y, w, h, shade) {
      if (w <= 0 || h <= 0) return;
      PA.lcd.hline(x, y, w, shade);
      PA.lcd.hline(x, y + h - 1, w, shade);
      PA.lcd.vline(x, y, h, shade);
      PA.lcd.vline(x + w - 1, y, h, shade);
    },
    rectFill: function (x, y, w, h, shade) {
      var s = shade & 3;
      var x0 = Math.max(0, (x + shakeX) | 0);
      var y0 = Math.max(0, (y + shakeY) | 0);
      var x1 = Math.min(WIDTH, (x + shakeX + w) | 0);
      var y1 = Math.min(HEIGHT, (y + shakeY + h) | 0);
      for (var iy = y0; iy < y1; iy++) {
        var row = iy * WIDTH;
        for (var ix = x0; ix < x1; ix++) fb[row + ix] = s;
      }
    },
    ditherRect: function (x, y, w, h, shade, density) {
      var s = shade & 3;
      var d = density | 0;
      var x0 = Math.max(0, (x + shakeX) | 0);
      var y0 = Math.max(0, (y + shakeY) | 0);
      var x1 = Math.min(WIDTH, (x + shakeX + w) | 0);
      var y1 = Math.min(HEIGHT, (y + shakeY + h) | 0);
      for (var iy = y0; iy < y1; iy++) {
        var bRow = BAYER4[iy & 3];
        var row = iy * WIDTH;
        for (var ix = x0; ix < x1; ix++) {
          if (bRow[ix & 3] < d) fb[row + ix] = s;
        }
      }
    },
    circle: function (cx, cy, r, shade, fill) {
      cx |= 0; cy |= 0; r |= 0;
      if (r <= 0) { psetRaw(cx, cy, shade); return; }
      var x = r;
      var y = 0;
      var err = 1 - x;
      while (x >= y) {
        if (fill) {
          PA.lcd.hline(cx - x, cy + y, x * 2 + 1, shade);
          PA.lcd.hline(cx - x, cy - y, x * 2 + 1, shade);
          PA.lcd.hline(cx - y, cy + x, y * 2 + 1, shade);
          PA.lcd.hline(cx - y, cy - x, y * 2 + 1, shade);
        } else {
          psetRaw(cx + x, cy + y, shade); psetRaw(cx + y, cy + x, shade);
          psetRaw(cx - y, cy + x, shade); psetRaw(cx - x, cy + y, shade);
          psetRaw(cx - x, cy - y, shade); psetRaw(cx - y, cy - x, shade);
          psetRaw(cx + y, cy - x, shade); psetRaw(cx + x, cy - y, shade);
        }
        y++;
        if (err < 0) {
          err += 2 * y + 1;
        } else {
          x--;
          err += 2 * (y - x + 1);
        }
      }
    },
    sprite: function (x, y, rows, opts) {
      if (!rows || !rows.length) return;
      var h = rows.length;
      var w = rows[0].length;
      var flipX = opts && opts.flipX;
      var flipY = opts && opts.flipY;
      var scale = (opts && opts.scale) || 1;
      var map = opts && opts.map;
      var ox = x | 0;
      var oy = y | 0;

      for (var ry = 0; ry < h; ry++) {
        var rowStr = rows[flipY ? h - 1 - ry : ry];
        for (var rx = 0; rx < w; rx++) {
          var ch = rowStr.charAt(flipX ? w - 1 - rx : rx);
          if (ch === '.' || ch === ' ') continue;
          var shade = ch.charCodeAt(0) - 48;
          if (map && map[shade] !== undefined) shade = map[shade];
          if (scale === 1) {
            psetRaw(ox + rx, oy + ry, shade);
          } else {
            PA.lcd.rectFill(ox + rx * scale, oy + ry * scale, scale, scale, shade);
          }
        }
      }
    },
    measureText: function (str, opts) {
      var fontName = (opts && opts.font) || '5x7';
      var scale = (opts && opts.scale) || 1;
      var spacing = opts && opts.spacing !== undefined ? opts.spacing : 1;
      var cw = fontName === '3x5' ? 3 : 5;
      var s = String(str || '');
      if (!s.length) return 0;
      return (s.length * cw + (s.length - 1) * spacing) * scale;
    },
    text: function (str, x, y, shade, opts) {
      var fontName = (opts && opts.font) || '5x7';
      var table = fontName === '3x5' ? FONT3X5 : FONT5X7;
      var cw = fontName === '3x5' ? 3 : 5;
      var ch = fontName === '3x5' ? 5 : 7;
      var scale = (opts && opts.scale) || 1;
      var spacing = opts && opts.spacing !== undefined ? opts.spacing : 1;
      var align = (opts && opts.align) || 'left';
      var s = String(str || '').toUpperCase();
      var totalW = PA.lcd.measureText(s, { font: fontName, scale: scale, spacing: spacing });
      var cx = x | 0;
      if (align === 'center') cx = Math.round(x - totalW / 2);
      else if (align === 'right') cx = Math.round(x - totalW);
      var cy = y | 0;
      var col = shade === undefined ? 3 : shade & 3;

      for (var i = 0; i < s.length; i++) {
        var glyph = table[s.charAt(i)] || table[' '];
        for (var row = 0; row < ch; row++) {
          var bits = glyph[row];
          if (!bits) continue;
          for (var bit = 0; bit < cw; bit++) {
            if ((bits >> (cw - 1 - bit)) & 1) {
              if (scale === 1) {
                psetRaw(cx + bit, cy + row, col);
              } else {
                PA.lcd.rectFill(cx + bit * scale, cy + row * scale, scale, scale, col);
              }
            }
          }
        }
        cx += (cw + spacing) * scale;
      }
    },
    present: function () {
      if (!ctx || !u32) return;
      if (!powered) {
        for (var idx = 0; idx < u32.length; idx++) {
          u32[idx] = packedOff;
        }
        // Subtle 1px grid lines even when off
        for (var py = 3; py < PHYS_H; py += 4) {
          var off = py * PHYS_W;
          for (var px = 0; px < PHYS_W; px++) u32[off + px] = packedGrid;
        }
        ctx.putImageData(imgData, 0, 0);
        return;
      }

      var useGhost = !reducedMotion;
      for (var y = 0; y < HEIGHT; y++) {
        var fbRow = y * WIDTH;
        var py0 = y * 4;
        var r0 = py0 * PHYS_W;
        var r1 = r0 + PHYS_W;
        var r2 = r1 + PHYS_W;
        var r3 = r2 + PHYS_W;

        for (var x = 0; x < WIDTH; x++) {
          var i = fbRow + x;
          var curr = fb[i];
          var prev = prevFb[i];
          var col = useGhost && curr !== prev ? packedBlend[prev * 4 + curr] : packedShades[curr];
          prevFb[i] = curr;

          var px0 = x * 4;
          u32[r0 + px0] = col; u32[r0 + px0 + 1] = col; u32[r0 + px0 + 2] = col; u32[r0 + px0 + 3] = packedGrid;
          u32[r1 + px0] = col; u32[r1 + px0 + 1] = col; u32[r1 + px0 + 2] = col; u32[r1 + px0 + 3] = packedGrid;
          u32[r2 + px0] = col; u32[r2 + px0 + 1] = col; u32[r2 + px0 + 2] = col; u32[r2 + px0 + 3] = packedGrid;
          u32[r3 + px0] = packedGrid; u32[r3 + px0 + 1] = packedGrid; u32[r3 + px0 + 2] = packedGrid; u32[r3 + px0 + 3] = packedGrid;
        }
      }
      ctx.putImageData(imgData, 0, 0);
    },
    getFramebufferCopy: function () {
      return new Uint8Array(fb);
    }
  };
})(window);
