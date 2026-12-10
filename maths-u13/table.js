/* Wafi's Money Table: the money logic, shared by the page and check-table.js.
   Amounts are whole fils (BD 1 = 1000 fils). Mats are arrays of piece values,
   kept biggest first. Every function returns a new array. */
(function () {
  // Each piece breaks into the next smaller money, in as few pieces as possible.
  var BREAK = {
    20000: [10000, 10000], 10000: [5000, 5000], 5000: [1000, 1000, 1000, 1000, 1000],
    1000: [500, 500], 500: [100, 100, 100, 100, 100], 100: [50, 50], 50: [25, 25],
    25: [10, 10, 5], 10: [5, 5]
  };
  // ponytail: a fixed cap keeps the mat readable on an iPad; raise it with the mat's size.
  var MAX_PIECES = 60;
  // Progress Check amounts, copied from check-shop.js (PC_ANY, PC_PRICE, PC_HELD).
  // check-table.js fails if that list grows and this one doesn't.
  var AVOID = [12350, 8625, 18450, 3700, 5800, 13000, 1800, 3600, 5600, 12000, 7000, 900];

  function sorted(m) { return m.slice().sort(function (a, b) { return b - a; }); }
  function total(m) { return m.reduce(function (a, v) { return a + v; }, 0); }

  function breakPiece(mat, i) {
    var set = BREAK[mat[i]];
    if (!set || mat.length - 1 + set.length > MAX_PIECES) return null;
    var m = mat.slice();
    m.splice(i, 1);
    return sorted(m.concat(set));
  }

  // Take `set` out of `mat` as a multiset; null if the mat doesn't hold all of it.
  function without(mat, set) {
    var m = mat.slice();
    for (var k = 0; k < set.length; k++) {
      var at = m.indexOf(set[k]);
      if (at < 0) return null;
      m.splice(at, 1);
    }
    return m;
  }
  function swapUp(mat, v) {
    var m = BREAK[v] && without(mat, BREAK[v]);
    return m ? sorted(m.concat([v])) : null;
  }
  function swaps(mat) {
    return Object.keys(BREAK).map(Number).filter(function (v) { return without(mat, BREAK[v]); })
      .sort(function (a, b) { return b - a; });
  }

  // "BD 3.250", "3.250", "3250", "3250 fils", "BD 5" (dinars).
  function readAmount(text) {
    var t = String(text).trim().toLowerCase(), bd = /^bd/.test(t);
    t = t.replace(/^bd/, '').replace(/fils$/, '').replace(/\s+/g, '');
    if (!t) return { error: 'empty' };
    if (/^\d+$/.test(t)) return coins(bd ? +t * 1000 : +t);
    var m = /^(\d+)\.(\d+)$/.exec(t);
    if (!m) return { error: 'format' };
    if (m[2].length !== 3) return { error: 'digits' };
    return coins(+m[1] * 1000 + +m[2]);
  }
  // The smallest coin is 5 fils, so an amount ending in 1-4 or 6-9 can't be made.
  function coins(f) { return f % 5 ? { error: 'coins' } : { fils: f }; }

  // A multiple of 50 fils from 50 to max, never a Progress Check amount.
  function newAmount(rand, max) {
    for (;;) {
      var a = 50 * (1 + Math.floor(rand() * Math.floor(max / 50)));
      if (AVOID.indexOf(a) < 0) return a;
    }
  }

  // Progress Check change sums [paid, price], copied from check-shop.js PC_SUB.
  var PC_SUB = [[10000, 6000], [10000, 4500], [5000, 3500], [20000, 13000], [4000, 3500], [900, 500]];
  // A price to pay with `note`: never a PC change sum, nor its inverse (the change being the PC price).
  function newPrice(rand, note) {
    for (;;) {
      var p = newAmount(rand, note - 50);
      if (!PC_SUB.some(function (s) { return s[0] === note && (p === s[1] || note - p === s[1]); })) return p;
    }
  }

  function startPay(note, price) {
    return price > note ? { error: 'more' } : { mat: [note] };
  }

  var Table = { BREAK: BREAK, MAX_PIECES: MAX_PIECES, AVOID: AVOID, total: total,
    breakPiece: breakPiece, swaps: swaps, swapUp: swapUp, readAmount: readAmount,
    newAmount: newAmount, newPrice: newPrice, PC_SUB: PC_SUB, startPay: startPay };
  if (typeof module !== 'undefined' && module.exports) module.exports = Table;
  else window.Table = Table;
})();
