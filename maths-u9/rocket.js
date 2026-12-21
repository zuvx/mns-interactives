/* Rocket Launch Pad engine. Everything is drawn from window.ROCKET_DATA.
   No network, no storage, no names, no scores, no timers. Progress lives in
   memory and goes when the page closes.
   window.__widgets lists every question for scan_interactives.js. */
(function () {
  'use strict';

  var planets = window.ROCKET_DATA;
  var widgets = window.__widgets = [];
  var rail = document.getElementById('rail');
  var pad = document.getElementById('pad');
  var live = document.getElementById('live');
  var landed = {};

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }
  function button(cls, html, onTap) {
    var b = el('button', cls, html);
    b.type = 'button';
    if (onTap) b.addEventListener('click', onTap);
    return b;
  }
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- art ---------- */
  var FLAG = '<svg viewBox="0 0 40 56" aria-hidden="true"><path d="M7 3v50" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M9 5h28l-7 9 7 9H9z" fill="#ff7a45" stroke="#fff" stroke-width="2"/></svg>';
  function planetSVG(p) {
    var id = 'clip-' + p.id + '-' + (planetSVG.n = (planetSVG.n || 0) + 1);
    var ring = '<ellipse cx="60" cy="60" rx="56" ry="15" fill="none" stroke="#fff" stroke-width="5" opacity=".8" transform="rotate(-18 60 60)"';
    return '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<clipPath id="' + id + '"><circle cx="60" cy="60" r="40"/></clipPath>' +
      (p.ring ? ring + ' stroke-dasharray="90 200" stroke-dashoffset="-112"/>' : '') +
      '<g clip-path="url(#' + id + ')"><circle cx="60" cy="60" r="40" fill="' + p.colour + '"/>' +
      '<path d="M10 46q40 16 100-6v12q-50 20-100 6zM10 76q50 14 100-4v9q-50 16-100 3z" fill="#fff" opacity=".35"/>' +
      '<circle cx="86" cy="86" r="46" fill="#131a45" opacity=".22"/></g>' +
      (p.ring ? ring + ' pathLength="300" stroke-dasharray="150 150"/>' : '') + '</svg>';
  }
  var ROCKET = '<svg viewBox="0 0 80 140" aria-hidden="true">' +
    '<g class="flame"><path d="M28 108q12 34 12 30t12-30z" fill="#ffd23f"/><path d="M33 108q7 20 7 18t7-18z" fill="#ff7a45"/></g>' +
    '<path d="M22 70 6 104v8l18-10zM58 70l16 34v8l-18-10z" fill="#ff7a45"/>' +
    '<path d="M40 4C58 22 62 48 60 76l-4 30H24l-4-30C18 48 22 22 40 4z" fill="#fff"/>' +
    '<path d="M40 4c8 8 13 17 16 27H24C27 21 32 12 40 4z" fill="#ff7a45"/>' +
    '<circle cx="40" cy="54" r="12" fill="#45c9b5" stroke="#131a45" stroke-width="4"/>' +
    '<path d="M28 106h24v6H28z" fill="#131a45"/></svg>';

  /* ---------- screens and tabs ---------- */
  var screens = [];
  function show(i) {
    screens.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    [].forEach.call(rail.children, function (b, k) {
      if (k === i) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
    // on a phone, start a planet at the fuel station so the question gets the room
    var play = screens[i].querySelector('.play');
    if (play && window.innerWidth < 700) play.scrollIntoView();
  }
  function addScreen(tab) {
    var i = screens.length;
    var s = el('section', 'screen');
    s.setAttribute('data-s', i);
    pad.appendChild(s);
    screens.push(s);
    rail.appendChild(button('', tab, function () { show(i); }));
    return s;
  }

  var map = addScreen('Map');
  function drawMap() {
    map.innerHTML = '';
    map.appendChild(el('h1', '', 'Rocket Launch Pad'));
    map.appendChild(el('p', 'lead', 'Pick a planet. Fill your rocket with fuel, then launch!'));
    var list = el('div', 'sky');
    planets.forEach(function (p, k) {
      var b = button('world' + (landed[p.id] ? ' landed' : ''),
        planetSVG(p) + (landed[p.id] ? '<span class="flag">' + FLAG + '</span>' : '') + '<span class="wname">' + p.name + '</span><span class="wstate">' +
        (landed[p.id] ? 'You landed here' : 'Ready to fuel') + '</span>',
        function () { show(k + 1); });
      b.setAttribute('aria-label', 'Go to ' + p.name + (landed[p.id] ? ', landed' : ''));
      list.appendChild(b);
    });
    map.appendChild(list);
    map.appendChild(el('div', 'padart', ROCKET));
  }

  /* ---------- one question: shared shell ---------- */
  function shell(act, prompt) {
    // a fieldset, so a question that is not on screen has every button disabled
    var box = el('fieldset', 'ask');
    box.appendChild(el('h2', '', act.title));
    box.appendChild(el('p', 'say', act.say));
    var q = el('p', 'ask-q' + (prompt ? '' : ' sr'), prompt || act.title);
    box.appendChild(q);
    var body = el('div', 'body');
    box.appendChild(body);
    var fb = el('p', 'fb');
    var after = el('div', 'after');
    box.appendChild(fb);
    box.appendChild(after);
    var misses = 0;
    var w = { el: box };
    w.no = function (message) {
      misses++;
      fb.className = 'fb miss';
      fb.textContent = (misses === 1 ? 'Not yet. ' : 'Have another go. ') +
        (message || (misses === 1 ? act.hint : act.hint2));
      live.textContent = fb.textContent;
    };
    w.yes = function () {
      if (box.classList.contains('solved')) return;
      box.classList.add('solved');
      fb.className = 'fb hit';
      fb.textContent = 'Yes! Fuel loaded.';
      live.textContent = fb.textContent;
      if (w.onSolved) w.onSolved();
    };
    w.body = body;
    w.after = after;
    w.fbText = function () { return fb.textContent; };
    return w;
  }

  /* ---------- gaps and number pad (fill, stones, tower) ---------- */
  function gapPad(w, answers, makeRow, extraCheck) {
    var gaps = [], cur = 0;
    function select(i) {
      cur = i;
      gaps.forEach(function (g, k) { g.classList.toggle('cur', k === i); });
    }
    function gap() {
      var i = gaps.length;
      var g = button('gap', '', function () { select(i); });
      g.setAttribute('aria-label', 'Empty box ' + (i + 1));
      gaps.push(g);
      return g;
    }
    function set(i, v) {
      gaps[i].textContent = v;
      gaps[i].classList.remove('off');
      gaps[i].setAttribute('aria-label', 'Box ' + (i + 1) + (v ? ', ' + v : ', empty'));
    }
    w.body.appendChild(makeRow(gap));
    var keys = el('div', 'keys');
    function type(d) {
      if (w.el.classList.contains('solved')) return;
      if (gaps[cur].classList.contains('off')) set(cur, '');
      if (gaps[cur].textContent.length < 3) set(cur, gaps[cur].textContent + d);
    }
    '1234567890'.split('').forEach(function (d) {
      var k = button('key', d, function () { type(d); });
      k.setAttribute('data-k', d);
      keys.appendChild(k);
    });
    var del = button('key wide', 'Rub out', function () {
      if (!w.el.classList.contains('solved')) set(cur, gaps[cur].textContent.slice(0, -1));
    });
    keys.appendChild(del);
    var go = button('go', 'Check', function () {
      var bad = [];
      gaps.forEach(function (g, i) { if (g.textContent !== String(answers[i])) bad.push(i); });
      var extra = extraCheck && extraCheck();
      if (!bad.length && !extra) { w.yes(); return; }
      bad.forEach(function (i) { gaps[i].classList.add('off'); });
      if (bad.length) select(bad[0]);
      w.no(extra);
    });
    w.body.appendChild(keys);
    w.body.appendChild(go);
    select(0);

    function enter(values) {
      values.forEach(function (v, i) {
        gaps[i].click();
        set(i, '');
        String(v).split('').forEach(function (d) { keys.querySelector('[data-k="' + d + '"]').click(); });
      });
      go.click();
    }
    w.enter = enter;
    w.solve = function () { enter(answers); };
    w.wrong = function () {
      var junk = answers.map(function () { return 999; });
      enter(junk); var a = w.fbText();
      enter(junk); return [a, w.fbText()];
    };
  }

  function sumLines(text, gap) {
    var wrap = el('div', 'sums');
    text.split('|').forEach(function (line) {
      var row = el('div', 'sum');
      line.trim().split('_').forEach(function (bit, k) {
        if (k) row.appendChild(gap());
        // keep "10 × 5" together so a line only breaks between terms
        if (bit.trim()) row.appendChild(el('span', /[a-z]{3}/.test(bit) ? 'words' : 'term', bit.trim()));
      });
      wrap.appendChild(row);
    });
    return wrap;
  }

  /* ---------- the activity types ---------- */
  var BUILD = {
    fill: function (act, item) {
      var w = shell(act);
      if (item.halve) {
        w.body.appendChild(el('div', 'bars',
          '<div class="bar">' + item.halve + ' × 10</div>' +
          '<div class="pair"><div class="bar">' + item.halve + ' × 5</div><div class="bar">' + item.halve + ' × 5</div></div>'));
      }
      gapPad(w, item.a, function (gap) { return sumLines(item.t, gap); });
      return w;
    },

    stones: function (act, item) {
      var w = shell(act);
      gapPad(w, item.a, function (gap) {
        var path = el('ol', 'stones');
        item.seq.forEach(function (v) {
          var li = el('li');
          if (v === '_') li.appendChild(gap()); else li.appendChild(el('span', 'stone', v));
          path.appendChild(li);
        });
        return path;
      });
      return w;
    },

    tower: function (act, item) {
      var w = shell(act);
      var n = 0;
      var stack = el('div', 'tower');
      var cubes = new Array(item.size + 1).join('<i></i>');
      var add = button('tool', 'Add a block of ' + item.size, function () {
        if (w.el.classList.contains('solved') || n >= 12) return;
        n++; stack.appendChild(el('div', 'block', cubes));
      });
      var take = button('tool', 'Take one off', function () {
        if (w.el.classList.contains('solved') || !n) return;
        n--; stack.removeChild(stack.lastChild);
      });
      var tools = el('div', 'tools');
      tools.appendChild(add); tools.appendChild(take);
      w.body.appendChild(tools);
      w.body.appendChild(stack);
      gapPad(w, [item.a], function (gap) { return sumLines(item.size + ' × ' + item.groups + ' = _', gap); }, function () {
        if (n !== item.groups) return 'Look at the second number. It tells you how many blocks to stack.';
      });
      var solve = w.solve, wrong = w.wrong;
      function build() { while (n > 0) take.click(); for (var i = 0; i < item.groups; i++) add.click(); }
      w.solve = function () { build(); solve(); };
      w.wrong = function () { build(); return wrong(); };
      return w;
    },

    choice: function (act, item) {
      var w = shell(act, item.q);
      var opts = el('div', 'opts');
      var btns = item.opts.map(function (text, i) {
        return button('opt', text, function () {
          if (w.el.classList.contains('solved')) return;
          btns.forEach(function (b) { b.classList.remove('off', 'on'); });
          this.classList.add(i === item.a ? 'on' : 'off');
          if (i === item.a) w.yes(); else w.no();
        });
      });
      shuffle(btns).forEach(function (b) { opts.appendChild(b); });
      w.body.appendChild(opts);
      w.solve = function () { btns[item.a].click(); };
      w.wrong = function () {
        var i = item.a ? 0 : 1;
        btns[i].click(); var a = w.fbText();
        btns[i].click(); return [a, w.fbText()];
      };
      return w;
    },

    all: function (act, item) {
      var w = shell(act, 'Multiples of ' + item.mult);
      var grid = el('div', 'crates');
      var btns = shuffle(item.cards).map(function (v) {
        var b = button('crate', v, function () {
          if (w.el.classList.contains('solved')) return;
          b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        });
        b.setAttribute('aria-pressed', 'false');
        b.value = v;
        grid.appendChild(b);
        return b;
      });
      var go = button('go', 'Check', function () {
        var good = btns.every(function (b) {
          return (b.getAttribute('aria-pressed') === 'true') === (item.a.indexOf(+b.value) !== -1);
        });
        if (good) w.yes(); else w.no();
      });
      w.body.appendChild(grid);
      w.body.appendChild(go);
      function press(want) {
        btns.forEach(function (b) {
          if ((b.getAttribute('aria-pressed') === 'true') !== want(+b.value)) b.click();
        });
        go.click();
      }
      w.solve = function () { press(function (v) { return item.a.indexOf(v) !== -1; }); };
      w.wrong = function () {
        press(function () { return false; }); var a = w.fbText();
        go.click(); return [a, w.fbText()];
      };
      return w;
    },

    match: function (act, item) {
      var w = shell(act);
      var cols = el('div', 'pipes');
      var left = el('div'), right = el('div');
      var picked = null, done = 0, lefts = [], rights = [];
      function make(text, i, side, list) {
        var b = button('pipe', text, function () {
          if (b.disabled) return;
          if (!picked || picked.side === side) {
            if (picked) picked.b.setAttribute('aria-pressed', 'false');
            picked = { b: b, i: i, side: side };
            b.setAttribute('aria-pressed', 'true');
            return;
          }
          var other = picked;
          picked = null;
          other.b.setAttribute('aria-pressed', 'false');
          if (other.i !== i) { w.no(); return; }
          [b, other.b].forEach(function (x) {
            x.disabled = true;
            x.classList.add('joined', 'c' + done);
          });
          done++;
          if (done === item.pairs.length) w.yes();
        });
        b.setAttribute('aria-pressed', 'false');
        list[i] = b;
        return b;
      }
      var order = item.pairs.map(function (_, i) { return i; });
      shuffle(order).forEach(function (i) { left.appendChild(make(item.pairs[i][0], i, 'l', lefts)); });
      shuffle(order).forEach(function (i) { right.appendChild(make(item.pairs[i][1], i, 'r', rights)); });
      cols.appendChild(left); cols.appendChild(right);
      w.body.appendChild(cols);
      w.solve = function () { lefts.forEach(function (b, i) { if (!b.disabled) { b.click(); rights[i].click(); } }); };
      w.wrong = function () {
        lefts[0].click(); rights[1].click(); var a = w.fbText();
        lefts[0].click(); rights[1].click(); return [a, w.fbText()];
      };
      return w;
    },

    sort: function (act, item) {
      var w = shell(act);
      var bank = el('div', 'bank'), bays = el('div', 'bays');
      var picked = null, left = item.cards.length;
      function pick(c) {
        if (picked) picked.b.setAttribute('aria-pressed', 'false');
        picked = c;
        if (c) c.b.setAttribute('aria-pressed', 'true');
      }
      var bins = item.bins.map(function (label, i) {
        var bin = el('div', 'bay');
        var head = button('bayname', label, function () { if (picked) drop(picked, i); });
        var hold = el('div', 'hold');
        bin.setAttribute('data-bin', i);
        bin.appendChild(head); bin.appendChild(hold);
        hold.addEventListener('click', function () { if (picked) drop(picked, i); });
        bays.appendChild(bin);
        return { head: head, hold: hold };
      });
      function drop(c, i) {
        pick(null);
        if (c.bin !== i) { w.no(); return; }
        var tag = el('span', 'stowed', c.b.textContent);
        bins[i].hold.appendChild(tag);
        bank.removeChild(c.b);
        if (--left === 0) w.yes();
      }
      var cards = item.cards.map(function (pair) {
        var c = { bin: pair[1] };
        var moved = false, start = null;
        c.b = button('crate', pair[0], function () {
          if (moved) { moved = false; return; }
          pick(picked === c ? null : c);
        });
        c.b.setAttribute('aria-pressed', 'false');
        c.b.addEventListener('pointerdown', function (e) {
          start = { x: e.clientX, y: e.clientY }; moved = false;
          c.b.setPointerCapture(e.pointerId);
        });
        c.b.addEventListener('pointermove', function (e) {
          if (!start) return;
          var dx = e.clientX - start.x, dy = e.clientY - start.y;
          if (!moved && Math.abs(dx) + Math.abs(dy) < 8) return;
          moved = true;
          c.b.classList.add('drag');
          c.b.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
        });
        function end(e) {
          if (!start) return;
          start = null;
          c.b.classList.remove('drag');
          c.b.style.transform = '';
          if (!moved || e.type === 'pointercancel') return;
          c.b.style.visibility = 'hidden';
          var under = document.elementFromPoint(e.clientX, e.clientY);
          c.b.style.visibility = '';
          var bay = under && under.closest('.bay');
          if (bay && w.el.contains(bay)) drop(c, +bay.getAttribute('data-bin'));
          setTimeout(function () { moved = false; }, 0);
        }
        c.b.addEventListener('pointerup', end);
        c.b.addEventListener('pointercancel', end);
        return c;
      });
      shuffle(cards).forEach(function (c) { bank.appendChild(c.b); });
      w.body.appendChild(bank);
      w.body.appendChild(bays);
      w.solve = function () { cards.forEach(function (c) { if (c.b.parentNode === bank) { c.b.click(); bins[c.bin].head.click(); } }); };
      w.wrong = function () {
        var c = cards[0], i = c.bin ? 0 : 1;
        c.b.click(); bins[i].head.click(); var a = w.fbText();
        c.b.click(); bins[i].head.click(); return [a, w.fbText()];
      };
      return w;
    }
  };

  /* ---------- a planet: fuel tank, one question at a time, launch ---------- */
  function buildPlanet(p, screen) {
    screen.innerHTML = '';
    screen.style.setProperty('--planet', p.colour);
    screen.appendChild(el('header', 'head', planetSVG(p) + '<div><h1>' + p.name + '</h1><p>' + p.goal + '</p></div>'));
    var play = el('div', 'play');
    var station = el('div', 'station',
      '<div class="onpad">' + ROCKET + '</div>' +
      '<div class="glass"><div class="liquid"></div><i></i><i></i><i></i></div>' +
      '<p class="count"><span class="pname">' + p.name + '</span><b></b><span>Fuel</span></p>');
    var glass = station.querySelector('.glass');
    glass.setAttribute('role', 'progressbar');
    glass.setAttribute('aria-label', 'Fuel');
    var stage = el('div', 'stage');
    play.appendChild(station);
    play.appendChild(stage);
    screen.appendChild(play);

    var list = [];
    p.acts.forEach(function (act) {
      act.items.forEach(function (item) { list.push(BUILD[act.type](act, item)); });
    });
    var launch = el('div', 'launch',
      '<h2>Tank full. Ready for lift off!</h2><div class="space" data-go="ready">' +
      '<div class="stars"></div><div class="target">' + planetSVG(p) + '</div><div class="flag">' + FLAG + '</div>' +
      '<div class="ground"><span class="gantry"></span></div><div class="ship">' + ROCKET + '</div>' +
      '<div class="smoke"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><b class="number" aria-hidden="true"></b></div>');
    var space = launch.querySelector('.space');
    var say = el('p', 'fb hit');
    var timers = [];
    function step(name) {
      space.setAttribute('data-go', name);
      space.querySelector('.number').textContent = /^[123]$/.test(name) ? name : '';
    }
    function land() {
      step('landed');
      landed[p.id] = true;
      drawMap();
      rail.children[screens.indexOf(screen)].classList.add('landed');
      say.textContent = 'You landed on ' + p.name + '!';
      live.textContent = say.textContent;
      again.hidden = false;
    }
    function fly() {
      timers.forEach(clearTimeout);
      liftoff.hidden = again.hidden = true;
      say.textContent = '';
      step('ready');
      void space.offsetWidth;   // restart from the pad on a replay
      play.scrollIntoView();
      // with reduced motion there is no countdown: a lift off still, then the landing still
      var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var plan = still ? [['lift', 0], ['landed', 2000]] :
        [['3', 0], ['2', 800], ['1', 1600], ['lift', 2400], ['fly', 3600], ['landed', 5500]];
      timers = plan.map(function (s) {
        return setTimeout(function () { if (s[0] === 'landed') land(); else step(s[0]); }, s[1]);
      });
    }
    var liftoff = button('go big', 'Launch!', fly);
    var again = el('div', 'tools');
    again.hidden = true;
    again.appendChild(button('tool', 'Watch it again', fly));
    again.appendChild(button('tool', 'Go to the map', function () { show(0); }));
    again.appendChild(button('tool', 'Fuel up again', function () {
      timers.forEach(clearTimeout);
      rail.children[screens.indexOf(screen)].classList.remove('landed');
      buildPlanet(p, screen);
      window.scrollTo(0, 0);
    }));
    launch.appendChild(liftoff); launch.appendChild(say); launch.appendChild(again);

    function filled() { return list.filter(function (w) { return w.el.classList.contains('solved'); }).length; }
    function gauge() {
      var n = filled();
      station.querySelector('.liquid').style.transform = 'translateY(' + (100 - 100 * n / list.length) + '%)';
      station.querySelector('.count b').textContent = n + ' of ' + list.length;
      glass.setAttribute('aria-valuemin', 0);
      glass.setAttribute('aria-valuemax', list.length);
      glass.setAttribute('aria-valuenow', n);
      glass.classList.remove('glug');
      if (n) { void glass.offsetWidth; glass.classList.add('glug'); }
    }
    function open(i) {
      list.forEach(function (w, k) { w.el.hidden = w.el.disabled = k !== i; });
      launch.hidden = i !== -1;
    }
    list.forEach(function (w, i) {
      w.onSolved = function () {
        gauge();
        var rest = -1;
        for (var k = 1; k < list.length; k++) {
          var j = (i + k) % list.length;
          if (!list[j].el.classList.contains('solved')) { rest = j; break; }
        }
        var next = button('go next', rest === -1 ? 'Go to the launch pad' : 'Next', function () {
          open(rest);
          play.scrollIntoView();
        });
        w.after.appendChild(next);
        next.scrollIntoView({ block: 'nearest' });
      };
      // the scan answers questions out of turn: open the question first
      ['solve', 'wrong'].forEach(function (name) {
        var run = w[name];
        w[name] = function () { open(i); return run.call(w); };
      });
      stage.appendChild(w.el);
      widgets.push(w);
    });
    stage.appendChild(launch);
    gauge();
    open(0);
  }

  planets.forEach(function (p) { buildPlanet(p, addScreen(p.tab)); });
  drawMap();
  show(0);
})();
