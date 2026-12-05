/* ============================================================
   Wafi's Shop: the pictures. Wafi, the things on sale, his room, and
   Bahraini coins and notes, all drawn as inline SVG (no photos, no files).

   Wafi (the school mascot) is copied from House Quest's mns-art.js, branch
   house-quest-wafi: the front view only, so the shop stands alone. Same
   outline colour, same shapes; o.shirt recolours his T-shirt.

   Money is drawn, not photographed: real-ish colours, the value written
   large on every piece. Coins: 5, 10, 25, 50, 100 fils. Notes: half, 1, 5,
   10 and 20 dinars (there is no 1 dinar coin and no 2 dinar note).
   ============================================================ */
(function () {
  'use strict';

  var LINE = '#2A2745';
  var FUR = '#56657D', FUR_DARK = '#3F4B5F', WHITE = '#F6F4EF';
  var EYE = '#A6CE6E', NOSE = '#F3A1B2', SHIRT = '#1F2D6B', ORANGE = '#F2A33A';
  var NS = '';   // inline SVG in HTML needs no namespace
  function svg(viewBox, body) {
    return '<svg ' + NS + ' viewBox="' + viewBox + '" aria-hidden="true">' + body + '</svg>';
  }
  function path(d, fill, stroke, sw) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>';
  }
  /* A thick line with the dark outline round it (arms, tail, eyebrow tufts). */
  function outlined(d, w, col) {
    return path(d, null, LINE, w + 3.5) + path(d, null, col, w);
  }
  function paw(x, y, s, fill) {
    return '<ellipse cx="' + x + '" cy="' + (y + 2.6 * s) + '" rx="' + 5 * s + '" ry="' + 4 * s + '" fill="' + fill + '"/>' +
      [[-5.2, -2.8, 2], [-1.8, -6, 2.2], [1.8, -6, 2.2], [5.2, -2.8, 2]].map(function (t) {
        return '<circle cx="' + (x + t[0] * s) + '" cy="' + (y + t[1] * s) + '" r="' + t[2] * s + '" fill="' + fill + '"/>';
      }).join('');
  }

  /* Wafi's head from the front, about 112 wide with the whiskers; chin at y 94.
     f.look turns the face a little (0 = straight on); f.blink closes the eyes;
     f.ears 'droop' lowers them; f.mouth is 'smile', 'open', 'tongue' or 'frown';
     f.tilt leans the head (degrees); f.down drops the pupils. */
  function head(f) {
    f = f || {};
    var dx = f.look || 0, pd = f.down ? 2.5 : 0;
    var eyes = [[44, -8], [76, 8]].map(function (e) {
      var x = e[0];
      if (f.blink) return path('M' + (x - 8) + ',53 Q' + x + ',58 ' + (x + 8) + ',53', null, LINE, 3);
      return '<g transform="rotate(' + e[1] + ' ' + x + ' 53)">' +
        '<ellipse cx="' + x + '" cy="53" rx="9.5" ry="10.5" fill="' + EYE + '" stroke="' + LINE + '" stroke-width="2.8"/>' +
        '<ellipse cx="' + (x + dx * 0.6) + '" cy="' + (54 + pd) + '" rx="3.4" ry="7" fill="' + LINE + '"/>' +
        '<circle cx="' + (x + 3 + dx * 0.6) + '" cy="' + (48.5 + pd) + '" r="2.4" fill="#FFFFFF"/></g>';
    }).join('');
    var mouths = {
      smile: path('M60,71 L60,74 M52,74 Q56,78 60,74 Q64,78 68,74', null, LINE, 2.2),
      tongue: path('M57,76 Q60,83 63,76 Z', NOSE, LINE, 1.6) + path('M60,71 L60,74 M52,74 Q56,78 60,74 Q64,78 68,74', null, LINE, 2.2),
      open: '<ellipse cx="60" cy="79" rx="6.5" ry="8" fill="#5A2633" stroke="' + LINE + '" stroke-width="2.2"/>' +
        '<ellipse cx="60" cy="84" rx="4" ry="2.6" fill="' + NOSE + '"/>',
      frown: path('M60,71 L60,74 M53,78 Q60,73 67,78', null, LINE, 2.2)
    };
    var ear = function (side) {
      var droop = f.ears === 'droop', s = side < 0;
      var t = droop ? ' transform="rotate(' + (s ? -50 : 50) + ' ' + (s ? 40 : 80) + ' 38)"' : '';
      return '<g' + t + '>' + (s
        ? path('M27,50 L20,8 Q21,3 26,5 L56,28 Z', FUR, LINE, 3) + path('M30,42 L25,13 L47,30 Z', FUR_DARK) +
          path('M31,39 L28,22 M35,36 L31,25 M39,33 L34,27', null, WHITE, 2.6)
        : path('M93,50 L100,8 Q99,3 94,5 L64,28 Z', FUR, LINE, 3) + path('M90,42 L95,13 L73,30 Z', FUR_DARK) +
          path('M89,39 L92,22 M85,36 L89,25 M81,33 L86,27', null, WHITE, 2.6)) + '</g>';
    };
    return '<g transform="rotate(' + (f.tilt || 0) + ' 60 70)">' +
      ear(-1) + ear(1) +
      // head with fluffy cheeks
      path(HEAD, FUR, LINE, 3) +
      path('M53,24 Q55,29 54,33 M60,22 L60,31 M67,24 Q65,29 66,33', null, FUR_DARK, 2.5) +
      '<g transform="translate(' + dx + ' 0)">' +
      // white muzzle, cheeks and chin
      path('M25,70 L15,76 L27,77 C35,89 46,92 60,92 C74,92 85,89 93,77 L105,76 L95,70 ' +
        'C88,63 74,61 60,66 C46,61 32,63 25,70 Z', WHITE) +
      // the white tufts above the eyes
      outlined('M46,38 Q45,33 43,27 M41,38 Q39,34 36,31', 2.4, WHITE) +
      outlined('M74,38 Q75,33 77,27 M79,38 Q81,34 84,31', 2.4, WHITE) +
      eyes +
      path('M53,64 Q60,60 67,64 Q65,70 60,71 Q55,70 53,64 Z', NOSE, LINE, 2.2) +
      (mouths[f.mouth] || mouths.smile) +
      path('M38,72 L6,66 M38,76 L6,78 M40,80 L10,88 M82,72 L114,66 M82,76 L114,78 M80,80 L110,88', null, LINE, 1.6) +
      '</g></g>';
  }
  var HEAD = 'M60,20 C86,20 102,36 102,56 L111,63 L101,68 L107,76 L94,78 C86,90 74,94 60,94 ' +
    'C46,94 34,90 26,78 L13,76 L19,68 L9,63 L18,56 C18,36 34,20 60,20 Z';

  /* The back of the head: all fur, tabby stripes, whisker tips at the sides. */
  /* Each pose: where the two paws are, and how far each leg swings (degrees). */
  var POSES = {
    idle:  { hands: [[30, 118], [90, 118]], legs: [0, 0] },
    cheer: { hands: [[10, 48], [110, 48]], legs: [0, 0] }
  };
  function legsSvg(ps, colourBack) {
    return [[44, 50], [63, 70]].map(function (l, i) {
      return '<g transform="rotate(' + ps.legs[i] + ' ' + l[1] + ' 122)">' +
        '<rect x="' + l[0] + '" y="120" width="13" height="20" rx="6" fill="' + (i && colourBack ? FUR_DARK : FUR) + '" stroke="' + LINE + '" stroke-width="3"/>' +
        '<ellipse cx="' + l[1] + '" cy="141" rx="9" ry="5" fill="' + WHITE + '" stroke="' + LINE + '" stroke-width="2.5"/></g>';
    }).join('');
  }
  function armsSvg(ps) {
    return [[38, 95], [82, 95]].map(function (s, i) {
      var h = ps.hands[i];
      return outlined('M' + s[0] + ',' + s[1] + ' L' + h[0] + ',' + h[1], 8, FUR) +
        '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="6" fill="' + FUR + '" stroke="' + LINE + '" stroke-width="2.5"/>';
    }).join('');
  }
  function sleevesSvg(shirt) {
    return [[38, 95], [82, 95]].map(function (s) {
      return '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="8.5" fill="' + shirt + '" stroke="' + LINE + '" stroke-width="3"/>';
    }).join('');
  }

  /* Wafi standing, as SVG content in his own 120 x 150 box (no <svg> wrapper,
     so the room can place him and draw what he wears on top). */
  function wafiBody(o) {
    o = o || {};
    var ps = POSES[o.pose] || POSES.idle, shirt = o.shirt || SHIRT;
    return outlined('M80,130 Q104,130 104,108 Q104,96 96,92', 8, FUR) +
      legsSvg(ps) + armsSvg(ps) +
      '<rect x="34" y="86" width="52" height="42" rx="15" fill="' + shirt + '" stroke="' + LINE + '" stroke-width="3"/>' +
      paw(47, 108, 1, ORANGE) +
      path('M68,101 H78 V106 Q78,111 73,113 Q68,111 68,106 Z', null, ORANGE, 1.6) +
      sleevesSvg(shirt) + head({ mouth: o.mouth, blink: o.blink });
  }
  function wafiHead() { return svg('2 0 116 98', head({})); }

  /* ---------- The things on sale ----------
     on: 'wafi' draws in Wafi's box (h = his two hands), 'room' in the room's
     360 x 230 box, 'shirt' recolours his T-shirt. box is the catalogue picture's
     viewBox around the drawing. One thing per slot: a new hat replaces the old. */
  var c = function (x, y, r, fill, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (sw ? ' stroke="' + LINE + '" stroke-width="' + sw + '"' : '') + '/>';
  };
  var el = function (x, y, rx, ry, fill, sw) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' + (sw ? ' stroke="' + LINE + '" stroke-width="' + sw + '"' : '') + '/>';
  };
  var rect = function (x, y, w, h, fill, rx, sw) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (sw ? ' stroke="' + LINE + '" stroke-width="' + sw + '"' : '') + '/>';
  };
  function tee(col) {
    return path('M18,10 L6,19 L12,30 L18,27 V52 H42 V27 L48,30 L54,19 L42,10 Q30,19 18,10 Z', col, LINE, 3) +
      path('M24,12 Q30,17 36,12', null, LINE, 2);
  }
  var ITEMS = {
    cap: { name: 'cap', slot: 'head', on: 'wafi', box: '24 0 82 42', draw: function () {
      return path('M34,32 C34,8 86,8 86,32 Z', '#D94841', LINE, 3) +
        path('M80,30 Q100,28 104,36 Q92,40 78,36 Z', '#B83A33', LINE, 3) +
        path('M60,11 V31', null, '#B83A33', 2.5) + c(60, 11, 3.5, '#F2C94C', 2);
    } },
    sunhat: { name: 'sun hat', slot: 'head', on: 'wafi', box: '6 0 108 42', draw: function () {
      return el(60, 30, 50, 8, '#E9C46A', 3) + path('M36,30 C36,4 84,4 84,30 Z', '#E9C46A', LINE, 3) +
        path('M37,22 Q60,17 83,22 L84,29 Q60,24 36,29 Z', '#2A9D8F');
    } },
    glasses: { name: 'sunglasses', plural: 'pairs of sunglasses', slot: 'eyes', on: 'wafi', box: '18 36 84 32', draw: function () {
      return path('M33,50 L20,46 M87,50 L100,46', null, LINE, 3) +
        rect(31, 44, 25, 17, '#2A2745', 7, 2.5) + rect(64, 44, 25, 17, '#2A2745', 7, 2.5) +
        path('M56,51 Q60,47 64,51', null, LINE, 3) +
        path('M36,49 L42,47 M69,49 L75,47', null, 'rgba(255,255,255,.7)', 2.5);
    } },
    scarf: { name: 'scarf', slot: 'neck', on: 'wafi', box: '26 80 70 48', draw: function () {
      return path('M68,94 L80,94 L84,122 L72,122 Z', '#E63946', LINE, 3) +
        path('M32,86 Q60,98 88,86 L88,96 Q60,108 32,96 Z', '#E63946', LINE, 3) +
        path('M45,93 L44,101 M60,96 V104 M75,93 L76,101 M73,108 L82,108 M74,115 L83,115', null, '#FFFFFF', 2.5);
    } },
    bowtie: { name: 'bow tie', slot: 'neck', on: 'wafi', box: '38 82 44 32', draw: function () {
      return path('M60,97 L44,88 L44,106 Z', '#F2C94C', LINE, 3) + path('M60,97 L76,88 L76,106 Z', '#F2C94C', LINE, 3) +
        c(60, 97, 4.5, '#D9A400', 2.5);
    } },
    redshirt: { name: 'red T-shirt', slot: 'shirt', on: 'shirt', colour: '#C0392B', box: '0 4 60 52', draw: function () { return tee('#C0392B'); } },
    greenshirt: { name: 'green T-shirt', slot: 'shirt', on: 'shirt', colour: '#2E8B57', box: '0 4 60 52', draw: function () { return tee('#2E8B57'); } },
    football: { name: 'football', slot: 'handL', on: 'wafi', box: '10 108 30 30', draw: function (h) {
      var x = h[0][0] - 5, y = h[0][1] + 5, pent = [], spokes = '';
      for (var k = 0; k < 5; k++) {
        var t = (-90 + 72 * k) * Math.PI / 180, px = x + 5.2 * Math.cos(t), py = y + 5.2 * Math.sin(t);
        pent.push(px.toFixed(1) + ',' + py.toFixed(1));
        spokes += 'M' + px.toFixed(1) + ',' + py.toFixed(1) + ' L' + (x + 11 * Math.cos(t)).toFixed(1) + ',' + (y + 11 * Math.sin(t)).toFixed(1) + ' ';
      }
      return c(x, y, 12, '#FFFFFF', 2.5) + path(spokes, null, LINE, 1.6) + '<polygon points="' + pent.join(' ') + '" fill="' + LINE + '"/>';
    } },
    balloon: { name: 'balloon', slot: 'handL', on: 'wafi', box: '-6 34 46 90', draw: function (h) {
      var x = h[0][0], y = h[0][1], bx = x - 14, by = y - 66;
      return path('M' + x + ',' + y + ' Q' + (bx + 8) + ',' + (by + 40) + ' ' + bx + ',' + (by + 16), null, LINE, 1.6) +
        el(bx, by, 13, 16, '#E63946', 2.5) + path('M' + (bx - 3) + ',' + (by + 15) + ' l3,4 3,-4 Z', '#E63946', LINE, 1.6) +
        path('M' + (bx - 6) + ',' + (by - 7) + ' Q' + (bx - 5) + ',' + (by - 12) + ' ' + bx + ',' + (by - 12), null, 'rgba(255,255,255,.75)', 2.5);
    } },
    icecream: { name: 'ice cream', slot: 'handR', on: 'wafi', box: '74 92 32 46', draw: function (h) {
      var x = h[1][0], y = h[1][1];
      return path('M' + (x - 8) + ',' + (y - 4) + ' L' + (x + 8) + ',' + (y - 4) + ' L' + x + ',' + (y + 16) + ' Z', '#D4A373', LINE, 2.5) +
        c(x - 3, y - 17, 6.5, '#A8E6CF', 2.5) + c(x + 1, y - 9, 8, '#F4A6C0', 2.5);
    } },
    rug: { name: 'rug', slot: 'rug', on: 'room', box: '94 194 172 34', draw: function () {
      return el(180, 212, 82, 13, '#E76F51', 3) + el(180, 212, 64, 8, 'none') +
        '<ellipse cx="180" cy="212" rx="62" ry="8" fill="none" stroke="#F4D35E" stroke-width="3"/>';
    } },
    lamp: { name: 'lamp', slot: 'lamp', on: 'room', box: '22 78 56 140', draw: function () {
      return el(50, 212, 18, 5, '#6C757D', 2.5) + rect(47, 110, 6, 102, '#6C757D', 2, 2) +
        path('M28,114 L72,114 L62,84 L38,84 Z', '#F4D35E', LINE, 3) + path('M36,120 L26,140 M64,120 L74,140', null, 'rgba(244,211,94,.7)', 3);
    } },
    plant: { name: 'plant', slot: 'plant', on: 'room', box: '288 138 58 80', draw: function () {
      return el(306, 162, 9, 20, '#40916C', 2.5) + el(330, 160, 9, 20, '#52B788', 2.5) + el(318, 152, 9, 24, '#2D6A4F', 2.5) +
        path('M302,180 L334,180 L329,214 L307,214 Z', '#C8714A', LINE, 3);
    } },
    poster: { name: 'poster', slot: 'poster', on: 'room', box: '18 20 72 88', draw: function () {
      return rect(26, 28, 56, 72, '#1F2D6B', 3, 3) + rect(31, 33, 46, 62, '#BDE0FE') +
        c(64, 48, 8, '#F2C94C') + path('M31,95 V78 Q44,62 56,76 Q66,66 77,74 V95 Z', '#52B788');
    } },
    teddy: { name: 'teddy', slot: 'teddy', on: 'room', box: '252 160 56 58', draw: function () {
      return c(268, 178, 6, '#B07D4F', 2.5) + c(292, 178, 6, '#B07D4F', 2.5) +
        el(280, 202, 17, 14, '#B07D4F', 3) + c(280, 184, 13, '#B07D4F', 3) +
        el(280, 189, 6, 4.5, '#E6C9A8') + c(275, 181, 1.8, LINE) + c(285, 181, 1.8, LINE) + c(280, 187, 1.8, LINE);
    } },
    fishbowl: { name: 'fish bowl', slot: 'fishbowl', on: 'room', box: '246 54 96 56', draw: function () {
      return rect(250, 100, 88, 7, '#8A5F34', 2, 2.5) +
        path('M282,64 C262,64 258,98 274,100 H290 C306,98 302,64 282,64 Z', '#CAF0F8', LINE, 3) +
        path('M266,80 Q282,76 298,80 V92 Q282,104 266,92 Z', '#90E0EF') +
        path('M278,86 q6,-5 10,0 q-4,5 -10,0 Z M278,86 l-4,-3 v6 Z', '#F77F00', LINE, 1.2);
    } }
  };

  /* Wafi in his room with everything bought so far. owned: { slot: itemId }. */
  var ROOM_ORDER = ['poster', 'fishbowl', 'lamp', 'plant', 'rug', 'teddy'];
  function room(owned, o) {
    owned = owned || {};
    o = o || {};
    var ps = POSES[o.pose] || POSES.idle;
    var shirt = owned.shirt ? ITEMS[owned.shirt].colour : null;
    var s = rect(0, 0, 360, 168, '#FDF1DC') + rect(0, 166, 360, 64, '#E3C08D') +
      path('M0,190 H360 M0,212 H360 M70,166 V190 M200,190 V212 M300,166 V190 M130,212 V230', null, 'rgba(138,95,52,.25)', 2) +
      rect(0, 162, 360, 6, '#F6F4EF') +
      rect(146, 14, 68, 46, '#BDE0FE', 4, 3) + path('M180,14 V60 M146,37 H214', null, LINE, 2.5);
    ROOM_ORDER.forEach(function (slot) {
      if (owned[slot] && slot !== 'teddy') s += ITEMS[owned[slot]].draw();
    });
    var on = '';
    ['head', 'eyes', 'neck', 'handL', 'handR'].forEach(function (slot) {
      if (owned[slot]) on += ITEMS[owned[slot]].draw(ps.hands);
    });
    s += '<g transform="translate(120 66)">' + wafiBody({ pose: o.pose, shirt: shirt, mouth: o.pose === 'cheer' ? 'open' : 'smile' }) + on + '</g>';
    if (owned.teddy) s += ITEMS[owned.teddy].draw();
    var list = Object.keys(owned).map(function (k) { return ITEMS[owned[k]].name; });
    return '<svg ' + NS + ' viewBox="0 0 360 230" role="img" aria-label="Wafi in his room' +
      (list.length ? ', with his ' + list.join(', ') : '') + '">' + s + '</svg>';
  }
  function itemPic(id) {
    var it = ITEMS[id];
    return svg(it.box, it.draw(POSES.idle.hands));
  }

  /* ---------- Bahraini money ---------- */
  var COINS = {
    5: { fill: '#B87333', size: 0.8 }, 10: { fill: '#C27C45', size: 0.84 },
    25: { fill: '#CDD3DA', size: 0.88 }, 50: { fill: '#C3CAD2', size: 0.94 },
    100: { fill: '#CDD3DA', ring: '#D8B45A', size: 1 }
  };
  var NOTES = {
    500: { fill: '#9A6650', big: '½', word: 'dinar' }, 1000: { fill: '#B03A48', big: '1', word: 'dinar' },
    5000: { fill: '#D9822B', big: '5', word: 'dinars' }, 10000: { fill: '#2F855A', big: '10', word: 'dinars' },
    20000: { fill: '#6B46A3', big: '20', word: 'dinars' }
  };
  var VALUES = [20000, 10000, 5000, 1000, 500, 100, 50, 25, 10, 5];
  function moneyName(v) {
    return v === 500 ? 'half a dinar note' : v >= 1000 ? (v / 1000) + ' dinar note' : v + ' fils coin';
  }
  function money(v) {
    var t = '<text x="50%" text-anchor="middle" font-weight="700" fill="' + LINE + '"';
    if (NOTES[v]) {
      var n = NOTES[v];
      return '<svg ' + NS + ' class="note" viewBox="0 0 120 60" role="img" aria-label="' + moneyName(v) + '">' +
        rect(2, 2, 116, 56, n.fill, 7, 2.5) + rect(10, 8, 100, 44, 'rgba(255,255,255,.88)', 22) +
        '<circle cx="98" cy="30" r="7" fill="none" stroke="' + n.fill + '" stroke-width="3"/>' +
        t + ' y="34" font-size="' + (v === 500 ? 30 : 26) + '">' + n.big + '</text>' +
        t + ' y="47" font-size="11">' + n.word + '</text></svg>';
    }
    var k = COINS[v], r = 46 * k.size;
    return '<svg ' + NS + ' class="coin" viewBox="0 0 100 100" role="img" aria-label="' + moneyName(v) + '">' +
      c(50, 50, r, k.ring || k.fill, 3) + (k.ring ? c(50, 50, r * 0.68, k.fill, 0) : '') +
      '<circle cx="50" cy="50" r="' + (r - 6) + '" fill="none" stroke="rgba(42,39,69,.35)" stroke-width="2" stroke-dasharray="3 4"/>' +
      t + ' y="' + (v === 100 ? 52 : 54) + '" font-size="' + (v === 100 ? 28 : 32) + '">' + v + '</text>' +
      t + ' y="72" font-size="14">fils</text></svg>';
  }
  /* A handful of money as one picture: notes first, then coins, biggest first. */
  function moneySet(list) {
    return '<div class="moneyset">' + list.slice().sort(function (a, b) { return b - a; })
      .map(function (v) { return '<span class="piece">' + money(v) + '</span>'; }).join('') + '</div>';
  }

  var ShopArt = { wafiBody: wafiBody, wafiHead: wafiHead, room: room, itemPic: itemPic, ITEMS: ITEMS,
    money: money, moneySet: moneySet, moneyName: moneyName, VALUES: VALUES };
  if (typeof module !== 'undefined' && module.exports) { module.exports = ShopArt; return; }
  window.ShopArt = ShopArt;
})();
