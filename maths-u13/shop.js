/* ============================================================
   Wafi's Shop: shared behaviour (Maths Unit 13, money, Bahraini dinars)
   The Bead Market's engine (Unit 2) copied so the pathway stands alone, with
   the bead pictures and drag cards taken out and the shop added: a money
   tray, typed amounts in BD x.xxx, a catalogue and Wafi's room.
   Plan: Maths/Unit 13 - Money/README.md, section "Wafi's Shop".

   NO network. NO storage of any kind: the points and the things bought live
   in memory and a reload starts fresh. Nothing is transmitted, ever.
   ============================================================ */
(function () {
  'use strict';


  /* ---------- Inline SVG sprite (no emoji as icons) ---------- */
  var SPRITE = [
    '<svg style="display:none" aria-hidden="true">',
    // a coin
    '<symbol id="i-coin" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/></symbol>',
    // a basket
    '<symbol id="i-basket" viewBox="0 0 24 24"><path d="M3 10h18l-2 10H5Z"/><path d="m8 10 4-6 4 6M9 14v3M15 14v3"/></symbol>',
    // a house (Wafi's room)
    '<symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10M10 20v-6h4v6"/></symbol>',
    // a shop awning
    '<symbol id="i-shop" viewBox="0 0 24 24"><path d="M3 4h18l1 5H2Z"/><path d="M4 9v11h16V9M9 20v-6h6v6"/></symbol>',
    // a price tag
    '<symbol id="i-tag" viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8Z"/><circle cx="7.5" cy="8.5" r="1.5"/></symbol>',
    // the stall door
    '<symbol id="i-door" viewBox="0 0 24 24"><path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17"/><path d="M3 21h18M15 12h.01"/></symbol>',
    // pair of cards (match)
    '<symbol id="i-pair" viewBox="0 0 24 24"><rect x="3" y="5" width="9" height="13" rx="1.5"/><rect x="12" y="6" width="9" height="13" rx="1.5"/></symbol>',
    // four squares (four ways)
    '<symbol id="i-four" viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><path d="M13 13l8 8M21 13l-8 8"/><rect x="13" y="13" width="8" height="8" rx="1"/></symbol>',
    // a recipe book (points)
    '<symbol id="i-book" viewBox="0 0 24 24"><path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4V4Z"/><path d="M8 8h6M8 12h6"/></symbol>',
    // magnifier
    '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></symbol>',
    // speech
    '<symbol id="i-talk" viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3v-5.5A8 8 0 0 1 13 4a8 8 0 0 1 8 8Z"/><path d="M9 11h8M9 15h5"/></symbol>',
    // scroll / word list
    '<symbol id="i-scroll" viewBox="0 0 24 24"><path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M8 8h8M8 12h8M8 16h5"/></symbol>',
    // speaker
    '<symbol id="i-say" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M17 9a4 4 0 0 1 0 6"/></symbol>',
    '<symbol id="i-tick" viewBox="0 0 24 24"><path d="m4 13 5 5L20 6"/></symbol>',
    '<symbol id="i-cross" viewBox="0 0 24 24"><path d="M6 6 18 18M18 6 6 18"/></symbol>',
    '<symbol id="i-medal" viewBox="0 0 24 24"><circle cx="12" cy="15" r="6"/><path d="m8 3 2 6M16 3l-2 6M9 3h6"/></symbol>',
    '<symbol id="i-clipboard" viewBox="0 0 24 24"><path d="M9 4h6v3H9zM7 5H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2"/><path d="M8 12h8M8 16h5"/></symbol>',
    '<symbol id="i-board" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="1"/><path d="M12 16v4M8 20h8"/></symbol>',
    '<symbol id="i-swap" viewBox="0 0 24 24"><path d="M4 8h14l-4-4M20 16H6l4 4"/></symbol>',
    '</svg>'
  ].join('');

  function injectSprite() {
    if (document.getElementById('shop-sprite')) return;
    var d = document.createElement('div');
    d.id = 'shop-sprite';
    d.innerHTML = SPRITE;
    document.body.insertBefore(d, document.body.firstChild);
  }

  function icon(name, extraClass) {
    return '<svg class="icon' + (extraClass ? ' ' + extraClass : '') +
      '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>';
  }

  function live(text) {
    var el = document.getElementById('live');
    if (el) el.textContent = text;
  }

  /* ---------- Recorded voices ----------
     Project rule: all audio is ElevenLabs, Alice for instructions and Daniel
     for the characters and stories, recorded at speed 0.9 for EAL readers.
     The device speech engine is never used: it picks whatever voice the
     tablet has, which on the teacher's Mac was a Spanish one.

     Each line's file name comes from a hash of the voice and the words, so
     changing a sentence on a page asks for a new recording rather than
     playing the old one. Every line a speaker can play is listed in
     window.__spoken; the browser scan checks each file exists, and
     a recording script records the missing ones. */
  function hash(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  function tidy(text) { return String(text).replace(/\s+/g, ' ').trim(); }

  var spoken = window.__spoken = [];
  function clip(text, voice) {
    voice = voice === 'daniel' ? 'daniel' : 'alice';
    text = tidy(text);
    var file = 'audio/' + voice.charAt(0) + '-' + hash(voice + '|' + text) + '.mp3';
    if (!spoken.some(function (s) { return s.file === file; })) {
      spoken.push({ text: text, voice: voice, file: file });
    }
    return file;
  }

  var playing = null;
  function play(file) {
    if (playing) { playing.pause(); playing = null; }
    var a = new Audio(file);
    playing = a;
    a.addEventListener('error', function () {
      live('The recording for this line is missing. Ask your teacher.');
    });
    var p = a.play();
    if (p && p.catch) p.catch(function () {});
  }

  /* No recordings yet (teacher, October 2026): the speakers appear once a
     page sets data-audio on <body> and the clips are recorded. Until
     then nothing is listed in __spoken, so the scan asks for no clips. */
  var AUDIO = document.body.hasAttribute('data-audio');

  /** A speaker button. Children still building reading fluency should never
      meet an instruction they cannot get at. */
  function readAloudButton(text, voice) {
    if (!AUDIO) return document.createComment('speaker');
    var file = clip(text, voice);
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'say' + (voice === 'daniel' ? ' daniel' : '');
    b.innerHTML = icon('say');
    b.setAttribute('aria-label', 'Read this to me');
    b.addEventListener('click', function () { play(file); });
    return b;
  }

  /* ---------- Points to show the teacher ----------
     Earned for solving, never lost for trying. Hints are free. Anonymous
     integers in memory only (README: no storage); a reload starts fresh. */
  var POINTS_SOLVED = 10;
  var POINTS_FIRST_TRY = 5;

  var lessonId = (document.body.getAttribute('data-lesson') || 'shop');
  var purse = { points: 0, solved: 0, firstTry: 0, items: [] };
  function loadPurse() {}
  function savePurse() {}

  /** A short code derived from the tally, so a child cannot just claim more. */
  function checkCode() {
    var seed = purse.points * 31 + purse.solved * 7 + purse.firstTry * 3 + lessonId.length;
    var letters = 'BCDFGHJKLMNPQRSTVWXZ';
    return letters[seed % 20] + letters[(seed >> 4) % 20] +
           String((seed % 97) + 10).padStart(2, '0');
  }

  function award(task, tries) {
    var earned = POINTS_SOLVED + (tries === 1 ? POINTS_FIRST_TRY : 0);
    purse.points += earned;
    purse.solved += 1;
    if (tries === 1) purse.firstTry += 1;
    purse.items.push({ task: task, tries: tries, earned: earned });
    savePurse();
    paintPurse(earned);
    return earned;
  }

  function paintPurse(justEarned) {
    var el = document.getElementById('purseCount');
    if (!el) return;
    el.textContent = purse.points;
    var badge = document.getElementById('purseBadge');
    if (badge && justEarned) {
      badge.classList.remove('pop');
      void badge.offsetWidth;
      badge.classList.add('pop');
      badge.setAttribute('aria-label', purse.points + ' points. You just earned ' + justEarned + '.');
      live('You earned ' + justEarned + ' points. Total ' + purse.points + '.');
    }
  }

  function resetPurse() {
    purse = { points: 0, solved: 0, firstTry: 0, items: [] };
    savePurse();
    paintPurse(0);
    renderMyWork();
  }

  /* ---------- Session log: in memory only ---------- */
  var log = [];

  /** Anything that reports "correct in N" earns points. */
  function record(entry) {
    log.push(entry);
    var m = /^correct in (\d+)/.exec(entry.result || '');
    if (m) award(entry.task, parseInt(m[1], 10));
  }

  /* Widgets that are not a typed box or a single choice (tap-all-that-apply,
     sorting) list themselves here with a
     solve() the browser scan calls, so every one of them is proved
     answerable in a real browser. */
  var widgets = window.__widgets = [];

  /* ---------- Never give the answer ----------
     A hint teaches the method. If one names its own answer, and the
     question does not already show it, a generic line goes out instead.
     tools/unit-pipeline/check_no_reveal.js fails on any hint that does. */
  var FALLBACK = 'Not quite. Read the hint above the box again and try once more.';
  function givesAway(text, cfg) {
    if (cfg.answer === undefined || !text) return false;
    var a = String(cfg.answer);
    var n = /\//.test(a)
      ? new RegExp('(^|[^0-9])' + a.replace('/', '\\s*/\\s*') + '(?![0-9])')
      : new RegExp('(^|[^0-9])' + a + '(?![0-9])');
    return n.test(text) && !n.test(cfg.prompt || '');
  }

  /* ---------- Shared bits of a question box ---------- */
  var askCount = 0;
  function shell(host, cfg, extraClass) {
    var id = 'ask' + (++askCount);
    var box = document.createElement('div');
    box.className = 'ask' + (extraClass ? ' ' + extraClass : '');
    var q = document.createElement('label');
    q.className = 'ask-q';
    q.setAttribute('for', id);
    q.textContent = cfg.prompt;
    box.appendChild(q);
    if (cfg.show) {                       // a drawing or bar above the answer
      var pic = document.createElement('div');
      pic.className = 'ask-pic';
      pic.innerHTML = cfg.show;
      box.appendChild(pic);
    }
    var row = document.createElement('div');
    row.className = 'ask-row';
    box.appendChild(row);
    var fb = document.createElement('p');
    fb.className = 'ask-fb';
    fb.id = id + '-fb';
    fb.setAttribute('role', 'status');
    box.appendChild(fb);
    host.appendChild(box);
    return { id: id, box: box, row: row, fb: fb, q: q };
  }
  function speaker(row, cfg) {
    row.appendChild(readAloudButton(cfg.say || cfg.prompt, cfg.voice));
  }
  function wrongSay(fb, cfg, tries) {
    fb.className = 'ask-fb bad';
    var nudge = cfg.nudge || 'Not quite. Have another look.';
    var said = (tries >= 2 && cfg.hint) ? cfg.hint : nudge;
    fb.textContent = givesAway(said, cfg) ? FALLBACK : said;
  }
  function rightSay(fb, cfg, tries, extra) {
    fb.className = 'ask-fb good';
    fb.textContent = (extra || cfg.praise || 'Correct.') +
      (tries === 1 ? ' First try.' : ' You got there in ' + tries + '.');
  }
  function checkButton(label) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn teal';
    b.textContent = label || 'Check';
    return b;
  }

  /* ---------- ask: a whole number, or money written BD x.xxx ----------
     cfg.money: the box takes an amount in house notation. The child types the
     dinars, a point and three fils digits; "BD" is printed in front of the box.
     cfg.answer is then the string '3.250'. cfg.unit prints a word after the box
     ('fils'). */
  var MONEY = /^(\d+)\.(\d{3})$/;
  function ask(host, cfg) {
    var s = shell(host, cfg);
    var tries = 0, solved = false;

    if (cfg.money) {
      var bd = document.createElement('span');
      bd.className = 'unit';
      bd.textContent = 'BD';
      s.row.appendChild(bd);
    }
    var inp = document.createElement('input');
    inp.type = cfg.money ? 'text' : 'number';
    inp.inputMode = cfg.money ? 'decimal' : 'numeric';
    inp.autocomplete = 'off';
    inp.spellcheck = false;
    inp.id = s.id;
    inp.placeholder = cfg.money ? '0.000' : '?';
    if (cfg.money) inp.className = 'money';
    inp.setAttribute('aria-describedby', s.id + '-fb');
    s.row.appendChild(inp);
    if (cfg.unit) {
      var u = document.createElement('span');
      u.className = 'unit';
      u.textContent = cfg.unit;
      s.row.appendChild(u);
    }
    var btn = checkButton();
    s.row.appendChild(btn);
    speaker(s.row, cfg);

    function accept(v) {
      if (typeof cfg.accept === 'function') return cfg.accept(v);
      if (cfg.money) {
        var a = MONEY.exec(v), b = MONEY.exec(String(cfg.answer));
        return !!a && !!b && +a[1] === +b[1] && a[2] === b[2];
      }
      return v === cfg.answer;
    }
    function submit() {
      if (solved) return;
      var v = cfg.money ? inp.value.replace(/^\s*BD/i, '').replace(/\s+/g, '')
                        : parseInt(inp.value, 10);
      if (cfg.money ? !v : isNaN(v)) {
        s.fb.className = 'ask-fb';
        s.fb.textContent = cfg.money ? 'Type the amount first, then press Check.' : 'Type a number first, then press Check.';
        return;
      }
      tries++;
      if (accept(v)) {
        solved = true;
        rightSay(s.fb, cfg, tries);
        inp.disabled = true; btn.disabled = true;
        s.box.classList.add('solved');
        record({ task: cfg.task || cfg.prompt, result: 'correct in ' + tries });
        if (cfg.onSolved) cfg.onSolved(v, tries);
      } else {
        wrongSay(s.fb, cfg, tries);
        // Writing it is the skill: a missing point or two fils digits gets its own nudge.
        if (cfg.money && tries < 2 && !MONEY.test(v)) {
          s.fb.textContent = 'Write the dinars, then a point, then three digits for the fils.';
        }
        record({ task: cfg.task || cfg.prompt, result: 'tried ' + v });
      }
    }
    btn.addEventListener('click', submit);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    return { el: s.box, isSolved: function () { return solved; } };
  }

  
  /* ---------- choose: one right option ---------- */
  function choose(host, cfg) {
    var s = shell(host, cfg);
    var tries = 0, solved = false;
    var group = document.createElement('div');
    group.className = 'choices' + (cfg.cards ? ' cards' : '');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', cfg.prompt);
    s.box.insertBefore(group, s.row);    // directly in .ask: the scan looks for .ask > .choices
    speaker(s.row, cfg);

    cfg.options.forEach(function (opt, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'choice';
      if (cfg.cards) b.innerHTML = opt; else b.textContent = opt;
      if (cfg.labels) b.setAttribute('aria-label', cfg.labels[i]);
      b.addEventListener('click', function () {
        if (solved) return;
        tries++;
        if (i === cfg.answer) {
          solved = true;
          b.classList.add('right');
          rightSay(s.fb, cfg, tries);
          s.box.classList.add('solved');
          Array.prototype.forEach.call(group.children, function (x) { x.disabled = x !== b; });
          record({ task: cfg.task || cfg.prompt, result: 'correct in ' + tries });
          if (cfg.onSolved) cfg.onSolved(i, tries);
        } else {
          b.classList.add('wrong');
          b.disabled = true;
          wrongSay(s.fb, cfg, tries);
          record({ task: cfg.task || cfg.prompt, result: 'tried option ' + (i + 1) });
        }
      });
      group.appendChild(b);
    });
    return { el: s.box, isSolved: function () { return solved; } };
  }

  /* ---------- picks: tap every one that fits ---------- */
  function picks(host, cfg) {
    var s = shell(host, cfg, 'picks-ask');
    var tries = 0, solved = false;
    var grid = document.createElement('div');
    grid.className = 'picks';
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', cfg.prompt);
    s.box.insertBefore(grid, s.row);
    cfg.items.forEach(function (html, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pick';
      b.innerHTML = html;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        if (solved) return;
        b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      });
      grid.appendChild(b);
    });
    var btn = checkButton();
    s.row.appendChild(btn);
    speaker(s.row, cfg);

    function chosen() {
      var out = [];
      Array.prototype.forEach.call(grid.children, function (b, i) {
        if (b.getAttribute('aria-pressed') === 'true') out.push(i);
      });
      return out;
    }
    btn.addEventListener('click', function () {
      if (solved) return;
      var c = chosen();
      if (!c.length) { s.fb.className = 'ask-fb'; s.fb.textContent = 'Tap the ones you choose, then press Check.'; return; }
      tries++;
      var right = cfg.correct.slice().sort().join() === c.slice().sort().join();
      if (right) {
        solved = true;
        rightSay(s.fb, cfg, tries);
        s.box.classList.add('solved');
        btn.disabled = true;
        Array.prototype.forEach.call(grid.children, function (b) { b.disabled = true; });
        record({ task: cfg.task || cfg.prompt, result: 'correct in ' + tries });
        if (cfg.onSolved) cfg.onSolved(c, tries);
      } else {
        var extra = c.filter(function (i) { return cfg.correct.indexOf(i) === -1; }).length;
        var missing = cfg.correct.filter(function (i) { return c.indexOf(i) === -1; }).length;
        s.fb.className = 'ask-fb bad';
        s.fb.textContent = tries >= 2 && cfg.hint ? cfg.hint
          : extra ? 'At least one you chose does not fit. Check each one again.'
                  : 'There are more to find. Look at each one again.';
        record({ task: cfg.task || cfg.prompt, result: 'chose ' + c.length + (missing ? ', missed some' : '') });
      }
    });
    widgets.push({ el: s.box, solve: function () {
      Array.prototype.forEach.call(grid.children, function (b, i) {
        b.setAttribute('aria-pressed', String(cfg.correct.indexOf(i) !== -1));
      });
      btn.click();
    } });
    return { el: s.box, isSolved: function () { return solved; } };
  }


  /* ---------- Money in house notation: BD 3.250 ---------- */
  function bd(f) { return 'BD ' + Math.floor(f / 1000) + '.' + ('00' + (f % 1000)).slice(-3); }
  /** What the child types after the printed "BD": '3.250'. */
  function bdAnswer(f) { return bd(f).slice(3); }
  function inWords(f) {
    var d = Math.floor(f / 1000), fl = f % 1000, out = [];
    if (d) out.push(d + (d === 1 ? ' dinar' : ' dinars'));
    if (fl || !d) out.push(fl + ' fils');
    return out.join(' and ');
  }
  function after(n, fn) { return function () { if (--n === 0) fn(); }; }

  /* ---------- tray: tap notes and coins in to make an amount ----------
     cfg.target in fils. Any mix that makes it is right (Collins: there's more
     than one way to pay). No running total: counting the tray is the skill.
     Tap a piece in the tray to take it out again. Nothing to drag. */
  function tray(host, cfg) {
    var s = shell(host, cfg, 'tray-ask');
    var tries = 0, solved = false, held = [];
    var bank = document.createElement('div');
    bank.className = 'bank';
    bank.setAttribute('role', 'group');
    bank.setAttribute('aria-label', 'Money to pay with');
    var box = document.createElement('div');
    box.className = 'tray';
    box.setAttribute('aria-label', 'Your tray');
    s.box.insertBefore(bank, s.row);
    s.box.insertBefore(box, s.row);
    (cfg.values || ShopArt.VALUES).forEach(function (v) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'money-btn' + (v >= 500 ? ' is-note' : '');
      b.innerHTML = ShopArt.money(v);
      b.setAttribute('aria-label', 'Put a ' + ShopArt.moneyName(v) + ' in the tray');
      b.dataset.v = v;
      b.addEventListener('click', function () {
        if (solved) return;
        held.push(v);
        held.sort(function (x, y) { return y - x; });
        s.fb.className = 'ask-fb'; s.fb.textContent = '';
        paint(v);
      });
      bank.appendChild(b);
    });
    function paint(added) {
      box.innerHTML = held.length ? '' : '<span class="tray-empty">Tap the money you need. It goes here.</span>';
      var fresh = held.indexOf(added);
      held.forEach(function (v, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'money-btn in' + (v >= 500 ? ' is-note' : '') + (i === fresh ? ' arrive' : '');
        b.innerHTML = ShopArt.money(v);
        b.setAttribute('aria-label', 'Take the ' + ShopArt.moneyName(v) + ' out of the tray');
        b.disabled = solved;
        b.addEventListener('click', function () {
          if (solved) return;
          held.splice(i, 1);
          paint();
        });
        box.appendChild(b);
      });
    }
    paint();
    var btn = checkButton();
    var clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'btn ghost';
    clear.textContent = 'Empty the tray';
    clear.addEventListener('click', function () { if (!solved) { held = []; paint(); } });
    s.row.appendChild(btn);
    s.row.appendChild(clear);
    btn.addEventListener('click', function () {
      if (solved) return;
      if (!held.length) { s.fb.className = 'ask-fb'; s.fb.textContent = 'Put some money in the tray first, then press Check.'; return; }
      tries++;
      var sum = held.reduce(function (a, v) { return a + v; }, 0);
      if (sum === cfg.target) {
        solved = true;
        rightSay(s.fb, cfg, tries);
        s.box.classList.add('solved');
        btn.disabled = clear.disabled = true;
        Array.prototype.forEach.call(s.box.querySelectorAll('.money-btn'), function (b) { b.disabled = true; });
        record({ task: cfg.task || cfg.prompt, result: 'correct in ' + tries });
        if (cfg.onSolved) cfg.onSolved(held.slice(), tries);
      } else {
        s.fb.className = 'ask-fb bad';
        var way = sum > cfg.target ? 'That is too much. ' : 'Not enough yet. ';
        s.fb.textContent = way + (tries >= 2 && cfg.hint ? cfg.hint
          : sum > cfg.target ? 'Tap a piece in the tray to take it out.' : (cfg.nudge || 'What else do you need?'));
        record({ task: cfg.task || cfg.prompt, result: 'tried ' + bd(sum) });
      }
    });
    widgets.push({
      el: s.box,
      // Two wrong moves, with the page's own buttons: a 5 fils coin is never a price.
      wrong: function () {
        var said = [];
        clear.click();
        bank.querySelector('[data-v="5"]').click();
        btn.click(); said.push(s.fb.textContent);
        btn.click(); said.push(s.fb.textContent);
        return said;
      },
      // Pay it the greedy way, tapping the bank like a child would.
      solve: function () {
        clear.click();
        var left = cfg.target;
        Array.prototype.forEach.call(bank.children, function (b) {
          while (+b.dataset.v <= left) { b.click(); left -= +b.dataset.v; }
        });
        btn.click();
      }
    });
    return { el: s.box, isSolved: function () { return solved; } };
  }

  /* ---------- The shop floor ----------
     cfg.items    [{id, price, ...}] from the page's data block
     cfg.pick     how many things go in one purchase (the basket takes 2)
     cfg.tag      function (item) -> the price tag's words (default BD x.xxx)
     cfg.sticker  function (item) -> a sticker on the tag, or ''
     cfg.task     function (host, items, done): the maths for one purchase;
                  call done() once every part is solved
     cfg.orders   [function (host, done)]: Wafi's orders, taken in turn
     cfg.buys     as a station: after this many purchases the shelf closes
     cfg.onDone   ... and this is called, once
     Wafi's first order waits at the counter from the start. Each later one
     arrives after cfg.every purchases, and once the child has bought
     cfg.every things past an unfinished order, the shelf waits for it. So a
     child can shop freely, but no skill on the order list gets skipped. */
  /* ---------- Wafi's room: one for the whole page ----------
     The shelf and the station prizes both fill it. owned: { slot: itemId }. */
  var owned = {};
  function paintRoom(pose) {
    document.querySelectorAll('[data-room]').forEach(function (el) {
      el.innerHTML = ShopArt.room(owned, { pose: pose });
    });
    var got = document.getElementById('bought');
    if (got) {
      var names = Object.keys(owned).map(function (k) { return ShopArt.ITEMS[owned[k]].name; });
      got.textContent = names.length ? 'Wafi has his ' + names.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.' : 'Nothing bought yet. Go to the counter!';
    }
  }
  function cheer() {
    paintRoom('cheer');
    setTimeout(function () { paintRoom(); }, 900);
  }

  function store(cfg) {
    var bought = 0, sinceOrder = 0, orderNo = 0, basket = [], pending = false;
    var every = cfg.every || 2, pick = cfg.pick || 1;
    var shelf = document.getElementById('shelf');
    var counter = document.getElementById('counter');
    var orderHost = document.getElementById('order');
    var lock = document.getElementById('shelfLock');
    var buttons = [];

    cfg.items.forEach(function (it) {
      var art = ShopArt.ITEMS[it.id];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'item';
      var tag = cfg.tag ? cfg.tag(it) : bd(it.price);
      var sticker = cfg.sticker ? cfg.sticker(it) : '';
      b.innerHTML = '<span class="item-pic">' + ShopArt.itemPic(it.id) + '</span>' +
        '<span class="item-name">' + art.name + '</span>' +
        '<span class="price">' + tag + '</span>' +
        (sticker ? '<span class="sticker">' + sticker + '</span>' : '');
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', 'Buy the ' + art.name + ', ' + tag + (sticker ? ', ' + sticker : ''));
      b.addEventListener('click', function () { choose(it); });
      buttons.push({ it: it, b: b });
      shelf.appendChild(b);
    });

    function locked(on) {
      buttons.forEach(function (x) { x.b.disabled = on; });
      if (lock) lock.hidden = !on;
    }

    function choose(it) {
      if (pick > 1) {
        if (basket.indexOf(it) !== -1) return;
        basket.push(it);
        if (basket.length > pick) basket.shift();
      } else basket = [it];
      buttons.forEach(function (x) { x.b.setAttribute('aria-pressed', String(basket.indexOf(x.it) !== -1)); });
      counter.innerHTML = '';
      if (basket.length < pick) {
        counter.innerHTML = '<p class="counter-wait">In the basket: ' + ShopArt.ITEMS[it.id].name +
          '. Now tap one more thing.</p>';
        return;
      }
      var picked = basket.slice();
      cfg.task(counter, picked, function () { buy(picked); });
      counter.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }

    function buy(picked) {
      picked.forEach(function (it) { owned[ShopArt.ITEMS[it.id].slot] = it.id; });
      basket = [];
      buttons.forEach(function (x) { x.b.setAttribute('aria-pressed', 'false'); });
      bought++; sinceOrder++;
      cheer();
      var names = picked.map(function (it) { return ShopArt.ITEMS[it.id].name; }).join(' and the ');
      var p = document.createElement('p');
      p.className = 'counter-done';
      p.textContent = 'Paid! Wafi has the ' + names + '. Look at him at the top of the page.';
      counter.appendChild(p);
      live(p.textContent);
      if (cfg.buys && bought >= cfg.buys) {
        locked(true);
        if (lock) lock.textContent = 'All done at this station.';
        if (cfg.onDone) cfg.onDone();
        return;
      }
      if (!pending && sinceOrder >= every) nextOrder();
      if (pending && sinceOrder >= every) {
        locked(true);
        p.textContent += ' Now help Wafi with his order.';
        orderHost.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function nextOrder() {
      if (!cfg.orders || !cfg.orders.length) return;
      pending = true; sinceOrder = 0;
      var o = cfg.orders[orderNo++ % cfg.orders.length];
      orderHost.innerHTML = '';
      var card = document.createElement('div');
      card.className = 'order arrive';
      card.innerHTML = '<div class="order-head"><span class="order-face">' + ShopArt.wafiHead() + '</span>' +
        '<h3>Wafi\'s order</h3></div>';
      var body = document.createElement('div');
      card.appendChild(body);
      orderHost.appendChild(card);
      o(body, function () {
        pending = false;
        locked(false);
        var p = document.createElement('p');
        p.className = 'counter-done';
        p.textContent = 'Thank you! Wafi\'s order is done. Keep shopping.';
        body.appendChild(p);
        live(p.textContent);
        cheer();
      });
    }

    locked(false);
    paintRoom();
    nextOrder();
  }


  /* ---------- table: the Money table's bench ----------
     A bank of notes and coins, a table split into Dinars and Fils, and the
     moves of table.js: tap a piece on the table to take it away or break it,
     and a Swap button turns up when a set makes a bigger piece. It never shows
     its total: the page asks for it. No ids inside, so a page can hold two.
     cfg.start: the pieces it starts with. cfg.bank: false hides the bank.
     cfg.take: false hides Take it away (a table only for counting or swapping).
     cfg.boxes: [[...], [...]] adds Box 1 and Box 2 for halving and doubling.
       Pieces move between the table and the boxes by dragging (the teacher
       asked for it, Dec 2026) or by tap then "Put in box 1 / 2", so a drag
       that fails on a tablet never leaves a child stuck.
     cfg.onChange(mat, taken) after every move. */
  function table(host, cfg) {
    cfg = cfg || {};
    var T = window.Table, boxed = !!cfg.boxes;
    var mat = [], box = [[], []], sel = null, taken = 0;
    function sorted(m) { return m.sort(function (x, y) { return y - x; }); }
    var el = document.createElement('div');
    el.className = 'tb' + (boxed ? ' boxed' : '');
    el.innerHTML =
      (cfg.bank === false ? '' : '<p class="tb-label">Tap money to put it on the table</p>' +
        '<div class="bank tb-bank" role="group" aria-label="Money to put on the table"></div>') +
      '<div class="tb-mat tb-drop" data-to="t" role="group" aria-label="The table">' +
      '<div class="tb-zone dinars"><p class="tb-label">Dinars</p><div class="tb-pile"></div></div>' +
      '<div class="tb-zone fils"><p class="tb-label">Fils <span class="tb-hint">less than BD 1</span></p><div class="tb-pile"></div></div></div>' +
      (boxed ? '<div class="tb-boxes">' + [0, 1].map(function (k) {
        return '<div class="tb-box tb-drop" data-to="' + k + '" role="group" aria-label="Box ' + (k + 1) + '">' +
          '<p class="tb-label">Box ' + (k + 1) + '</p><div class="tb-pile"></div></div>';
      }).join('') + '</div>' : '') +
      '<div class="tb-pick" hidden><span class="tb-pick-name"></span>' +
      '<button type="button" class="btn gold tb-break">Break it</button>' +
      '<button type="button" class="btn ghost tb-take">Take it away</button>' +
      (boxed ? '<button type="button" class="btn sea tb-to" data-to="0">Put in box 1</button>' +
        '<button type="button" class="btn sea tb-to" data-to="1">Put in box 2</button>' +
        '<button type="button" class="btn ghost tb-back">Back to the table</button>' : '') +
      '</div><div class="tb-swaps"></div><p class="ask-fb tb-fb" role="status"></p>';
    host.appendChild(el);
    function q(c) { return el.querySelector(c); }
    function list(w) { return w === 't' ? mat : box[w]; }
    function piece(v, label) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'money-btn' + (v >= 500 ? ' is-note' : '');
      b.innerHTML = ShopArt.money(v);
      b.setAttribute('aria-label', label);
      b.dataset.v = v;
      return b;
    }
    function say(text) { q('.tb-fb').className = 'ask-fb tb-fb' + (text ? ' bad' : ''); q('.tb-fb').textContent = text || ''; }
    function changed() {
      sel = null; say('');
      paint();
      if (cfg.onChange) cfg.onChange(mat.slice(), taken);
    }
    function move(from, i, to) {
      if (from === to) { paint(); return; }
      var v = list(from).splice(i, 1)[0];
      sorted(list(to)).push(v);
      sorted(list(to));
      changed();
    }
    if (cfg.bank !== false) (cfg.bank || ShopArt.VALUES).forEach(function (v) {
      var b = piece(v, 'Put a ' + ShopArt.moneyName(v) + ' on the table');
      b.addEventListener('click', function () {
        if (mat.length >= T.MAX_PIECES) { say('The table is full. Swap some coins first.'); return; }
        mat = sorted(mat.concat([v]));
        changed();
      });
      q('.tb-bank').appendChild(b);
    });
    // Drag a piece to the table or a box. A short press stays a tap.
    function draggable(b, w, i) {
      var id = null, x0 = 0, y0 = 0, on = false;
      b.addEventListener('pointerdown', function (e) { id = e.pointerId; x0 = e.clientX; y0 = e.clientY; on = false; });
      b.addEventListener('pointermove', function (e) {
        if (e.pointerId !== id) return;
        var dx = e.clientX - x0, dy = e.clientY - y0;
        if (!on && Math.abs(dx) + Math.abs(dy) > 10) { on = true; b.setPointerCapture(id); b.classList.add('dragging'); }
        if (on) b.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      });
      b.addEventListener('pointerup', function (e) {
        if (e.pointerId !== id) return;
        id = null;
        if (!on) return;
        on = false;
        b.style.visibility = 'hidden';
        var under = document.elementFromPoint(e.clientX, e.clientY);
        b.style.visibility = '';
        var drop = under && under.closest('.tb-drop');
        if (drop && el.contains(drop)) move(w, i, drop.dataset.to === 't' ? 't' : +drop.dataset.to);
        else paint();
      });
      b.addEventListener('pointercancel', function () { id = null; on = false; paint(); });
    }
    function paint() {
      var piles = el.querySelectorAll('.tb-mat .tb-pile');
      piles[0].innerHTML = piles[1].innerHTML = '';
      var draw = function (w, v, i, into) {
        var b = piece(v, 'Pick the ' + ShopArt.moneyName(v) + (w === 't' ? ' on the table' : ' in box ' + (w + 1)));
        if (sel && sel.w === w && sel.i === i) b.classList.add('sel');
        b.addEventListener('click', function () { sel = sel && sel.w === w && sel.i === i ? null : { w: w, i: i }; paint(); });
        if (boxed) draggable(b, w, i);
        into.appendChild(b);
      };
      mat.forEach(function (v, i) { draw('t', v, i, piles[v >= 1000 ? 0 : 1]); });
      if (!mat.length) piles[1].innerHTML = '<span class="tray-empty">The table is empty.</span>';
      if (boxed) [0, 1].forEach(function (k) {
        var pile = el.querySelectorAll('.tb-box .tb-pile')[k];
        pile.innerHTML = '';
        box[k].forEach(function (v, i) { draw(k, v, i, pile); });
      });
      q('.tb-pick').hidden = !sel;
      if (sel) {
        var v = list(sel.w)[sel.i], onTable = sel.w === 't';
        q('.tb-pick-name').textContent = 'The ' + ShopArt.moneyName(v) + ':';
        q('.tb-break').hidden = !onTable || !(v in T.BREAK);
        q('.tb-take').hidden = !onTable || cfg.take === false;
        Array.prototype.forEach.call(el.querySelectorAll('.tb-to'), function (b) { b.hidden = !onTable; });
        if (boxed) q('.tb-back').hidden = onTable;
      }
      var sw = q('.tb-swaps');
      sw.innerHTML = '';
      T.swaps(mat).forEach(function (v) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn teal';
        b.innerHTML = icon('swap') + ' Swap for a ' + ShopArt.moneyName(v);
        b.addEventListener('click', function () { mat = T.swapUp(mat, v); changed(); });
        sw.appendChild(b);
      });
    }
    q('.tb-break').addEventListener('click', function () {
      var m = T.breakPiece(mat, sel.i);
      if (!m) { say('The table is full. Swap some coins first.'); return; }
      mat = m;
      changed();
    });
    q('.tb-take').addEventListener('click', function () {
      taken += mat[sel.i];
      mat.splice(sel.i, 1);
      changed();
    });
    Array.prototype.forEach.call(el.querySelectorAll('.tb-to'), function (b) {
      b.addEventListener('click', function () { move('t', sel.i, +b.dataset.to); });
    });
    if (boxed) q('.tb-back').addEventListener('click', function () { move(sel.w, sel.i, 't'); });
    function set(m, bx) {
      taken = 0;
      mat = sorted(m.slice());
      box = boxed ? [sorted((bx || cfg.boxes)[0].slice()), sorted((bx || cfg.boxes)[1].slice())] : [[], []];
      changed();
    }
    set(cfg.start || []);
    return { el: el, mat: function () { return mat.slice(); }, taken: function () { return taken; },
      boxes: function () { return [box[0].slice(), box[1].slice()]; },
      set: set, reset: function () { set(cfg.start || []); } };
  }

  /* ---------- Stations: one counter as a walk through several activities ----------
     rounds(n, fn) turns fn(host, i, next) into a station's run(host, done):
     round i+1 appears only when round i calls next().
     stations({ host, list }) shows a strip of stations and one panel each.
     A station opens when the one before it is done; done ones can be looked
     at again but give nothing twice. Each finished station gives Wafi its
     prize for his room, and the last one ends in "Room complete!". */
  function once(fn) { var used = false; return function () { if (!used) { used = true; fn(); } }; }
  function toView(el) {
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  function rounds(n, fn) {
    return function (host, done) {
      var i = 0;
      (function one() {
        var box = document.createElement('div');
        box.className = 'st-round';
        box.innerHTML = '<p class="st-round-n">Round ' + (i + 1) + ' of ' + n + '</p>';
        host.appendChild(box);
        if (i > 0) toView(box);
        fn(box, i, once(function () { if (++i < n) one(); else done(); }));
      })();
    };
  }

  function stations(cfg) {
    // cfg.word names the steps ('bay' on the Money table); counters say 'station'.
    var word = cfg.word || 'station', Word = word.charAt(0).toUpperCase() + word.slice(1);
    var host = typeof cfg.host === 'string' ? document.getElementById(cfg.host) : cfg.host;
    var list = cfg.list, reached = 0, current = 0, done = [], panels = [];
    var strip = document.createElement('nav');
    strip.className = 'st-strip';
    strip.setAttribute('aria-label', Word + 's');
    var wrap = document.createElement('div');
    host.appendChild(strip);
    host.appendChild(wrap);

    var tabs = list.map(function (st, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'st-tab';
      b.addEventListener('click', function () { if (k <= reached) show(k); });
      strip.appendChild(b);
      return b;
    });
    function paintTabs() {
      tabs.forEach(function (b, k) {
        var locked = k > reached;
        b.disabled = locked;
        if (locked) b.setAttribute('data-locked', ''); else b.removeAttribute('data-locked');
        b.classList.toggle('done', !!done[k]);
        if (k === current) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
        b.innerHTML = '<b>' + (done[k] ? icon('tick') : k + 1) + '</b><span>' + list[k].title + '</span>';
        b.setAttribute('aria-label', Word + ' ' + (k + 1) + ': ' + list[k].title +
          (done[k] ? ', done' : locked ? ', locked' : ''));
      });
    }
    function show(k, quiet) {
      current = k;
      panels.forEach(function (p, j) { if (p) p.hidden = j !== k; });
      paintTabs();
      if (!quiet) toView(strip);
    }
    function open(k) {
      var st = list[k];
      var panel = document.createElement('section');
      panel.className = 'st-panel';
      panel.hidden = true;
      panel.setAttribute('aria-label', Word + ' ' + (k + 1) + ': ' + st.title);
      panel.innerHTML = '<h3>' + st.title + '</h3><p class="st-intro">' + st.intro + '</p>';
      var body = document.createElement('div');
      panel.appendChild(body);
      wrap.appendChild(panel);
      panels[k] = panel;
      st.run(body, once(function () { finish(k, panel); }));
    }
    function finish(k, panel) {
      done[k] = true;
      var prize = ShopArt.ITEMS[list[k].prize];
      owned[prize.slot] = list[k].prize;
      cheer();
      var p = document.createElement('p');
      p.className = 'counter-done';
      p.textContent = Word + ' done! Wafi has a new ' + prize.name + ' for his room. Look at the top of the page.';
      panel.appendChild(p);
      live(p.textContent);
      var row = document.createElement('div');
      row.className = 'btnrow';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      if (k + 1 < list.length) {
        reached = Math.max(reached, k + 1);
        if (!panels[k + 1]) open(k + 1);
        b.textContent = 'On to ' + word + ' ' + (k + 2);
        b.addEventListener('click', function () { show(k + 1); });
      } else {
        b.textContent = 'See Wafi\'s room';
        b.addEventListener('click', function () { show(list.length); });
        finale();
      }
      row.appendChild(b);
      panel.appendChild(row);
      paintTabs();
    }
    function finale() {
      var f = document.createElement('section');
      f.className = 'st-panel finale';
      f.hidden = true;
      f.innerHTML = '<h3>Room complete!</h3><p>Wafi\'s room is full. Thank you for helping him!</p>' +
        '<div class="stage big" data-room></div>' +
        '<p class="finale-points">You have <b>' + purse.points + '</b> points. Go to Wafi\'s room to see your receipt.</p>';
      wrap.appendChild(f);
      panels[list.length] = f;
      paintRoom('cheer');
      setTimeout(function () { paintRoom(); }, 900);
    }

    paintRoom();
    open(0);
    show(0, true);
  }

  /* ---------- Walk to another counter ---------- */
  var COUNTERS = [
    ['L1-pay-exactly.html', 'Pay exactly'], ['L2-the-basket.html', 'Basket'],
    ['L3-change.html', 'Change'], ['L4-problems.html', 'Problems'],
    ['money-table.html', 'Money table']
  ];
  function buildCounters(current) {
    var nav = document.getElementById('counters');
    if (!nav) return;
    nav.innerHTML = COUNTERS.map(function (c, i) {
      return '<a href="' + c[0] + '"' + (i + 1 === current ? ' aria-current="page"' : '') +
        '>' + (i < 4 ? '<b>' + (i + 1) + '</b> ' : '') + c[1] + '</a>';
    }).join('');
  }

  /* ---------- Teacher summary ----------
     The Bake-off tags every task with its Progress Check question, so the
     summary can say which question type a child is still missing. */
  function renderSummary(el) {
    if (!el) return;
    var body = el.querySelector('[data-summary-body]');
    if (!log.length) {
      body.innerHTML = '<p class="none">Nothing tried yet this session.</p>';
    } else {
      var pc = {}, counts = {};
      log.forEach(function (e) {
        var k = e.task + '||' + e.result;
        counts[k] = (counts[k] || 0) + 1;
        var q = /^PC (Q\d+)/.exec(e.task);
        if (q) {
          pc[q[1]] = pc[q[1]] || { first: 0, later: 0, tasks: {} };
          var m = /^correct in (\d+)/.exec(e.result);
          if (m) { if (m[1] === '1') pc[q[1]].first++; else pc[q[1]].later++; }
        }
      });
      var html = '';
      var qs = Object.keys(pc).sort(function (a, b) { return a.slice(1) - b.slice(1); });
      if (qs.length) {
        html += '<table class="pc"><tr><th>Progress Check</th><th>First try</th><th>After a hint</th></tr>' +
          qs.map(function (q) {
            return '<tr><td>' + q + '</td><td>' + pc[q].first + '</td><td>' + pc[q].later + '</td></tr>';
          }).join('') + '</table>';
      }
      html += '<ul>' + Object.keys(counts).map(function (k) {
        var p = k.split('||');
        return '<li><b>' + p[0] + '</b>: ' + p[1] + (counts[k] > 1 ? ' (×' + counts[k] + ')' : '') + '</li>';
      }).join('') + '</ul>';
      body.innerHTML = html;
    }
    el.classList.add('show');
    el.setAttribute('tabindex', '-1');
    el.focus();
  }

  /* ---------- Screen navigation ---------- */
  function buildNav(steps, opts) {
    var rail = document.getElementById('rail');
    if (rail) steps.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = icon(s.icon) + '<span>' + s.label + '</span>';
      b.setAttribute('aria-label', 'Step ' + (i + 1) + ' of ' + steps.length + ': ' + s.label);
      b.addEventListener('click', function () { go(i); });
      rail.appendChild(b);
    });

    function go(n) {
      document.querySelectorAll('.screen').forEach(function (el) {
        el.classList.toggle('on', +el.dataset.s === n);
      });
      if (rail) Array.prototype.forEach.call(rail.children, function (b, i) {
        if (i === n) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });
      var head = document.querySelector('.screen.on h2');
      if (head) { head.setAttribute('tabindex', '-1'); head.focus({ preventScroll: true }); }
      if (steps[n]) live(steps[n].label + '. ' + (head ? head.textContent : ''));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (opts && opts.onEnter) opts.onEnter(n);
    }
    window.go = go;
    go(0);
    return go;
  }

  /* ---------- Toolbar: points, board mode, summary, new pupil ---------- */
  function buildToolbar() {
    var bar = document.getElementById('toolbar');
    if (!bar) return;

    var badge = document.createElement('div');
    badge.className = 'purse';
    badge.id = 'purseBadge';
    badge.setAttribute('role', 'status');
    badge.setAttribute('aria-label', purse.points + ' points');
    badge.innerHTML = icon('book', 'icon-lg') +
      '<span class="purse-n" id="purseCount">' + purse.points + '</span>' +
      '<span class="purse-l">points</span>';
    bar.appendChild(badge);

    var boardBtn = document.createElement('button');
    boardBtn.type = 'button';
    boardBtn.className = 'tool';
    boardBtn.setAttribute('aria-pressed', 'false');
    boardBtn.innerHTML = icon('board') + '<span>Board mode</span>';
    boardBtn.addEventListener('click', function () {
      var on = document.documentElement.hasAttribute('data-board');
      if (on) document.documentElement.removeAttribute('data-board');
      else document.documentElement.setAttribute('data-board', '');
      boardBtn.setAttribute('aria-pressed', String(!on));
    });
    bar.appendChild(boardBtn);

    var sumEl = document.getElementById('summary');
    if (sumEl) {
      var sumBtn = document.createElement('button');
      sumBtn.type = 'button';
      sumBtn.className = 'tool';
      sumBtn.innerHTML = icon('clipboard') + '<span>Session summary</span>';
      sumBtn.addEventListener('click', function () { renderSummary(sumEl); });
      bar.appendChild(sumBtn);

      var resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'tool';
      resetBtn.innerHTML = icon('swap') + '<span>New pupil</span>';
      resetBtn.setAttribute('aria-label', 'Clear the log for a new pupil');
      resetBtn.addEventListener('click', function () {
        if (window.confirm('Clear the log and start again for a new pupil?')) {
          // A page in stations is used up once walked: reloading starts it fresh (nothing is stored).
          if (document.querySelector('.st-strip')) { location.reload(); return; }
          log.length = 0;
          resetPurse();
          sumEl.classList.remove('show');
        }
      });
      bar.appendChild(resetBtn);
    }
  }

  /* ---------- Key words and read-aloud text ---------- */
  function buildKeyWords() {
    document.querySelectorAll('.kcard').forEach(function (card) {
      var word = card.getAttribute('data-word');
      if (!AUDIO || !word || card.querySelector('.say')) return;
      var b = readAloudButton(word, 'alice');
      b.setAttribute('aria-label', 'Say the word ' + word + ' aloud');
      card.appendChild(b);
    });
  }
  /** A speaker on any element carrying data-read (data-voice="daniel" for characters). */
  function buildReadAloud() {
    if (!AUDIO) return;
    document.querySelectorAll('[data-read]').forEach(function (el) {
      if (el.querySelector(':scope > .say')) return;
      el.appendChild(readAloudButton(el.getAttribute('data-read') || el.textContent,
                                     el.getAttribute('data-voice')));
    });
  }

  /* ---------- The panel the child shows the teacher ---------- */
  function renderMyWork() {
    var host = document.getElementById('mywork');
    if (!host) return;
    if (!purse.solved) {
      host.innerHTML = '<h3>My shop receipt</h3><div class="big">0</div>' +
        '<div>points so far. Buy something for Wafi to fill your receipt.</div>';
      return;
    }
    var rows = purse.items.map(function (it) {
      return '<li>' + it.task + ': <b>' + it.earned + '</b>' +
        (it.tries === 1 ? ' (first try)' : ' (' + it.tries + ' tries)') + '</li>';
    }).join('');
    host.innerHTML = '<h3>My shop receipt</h3>' +
      '<div class="big">' + purse.points + '</div>' +
      '<div>points · ' + purse.solved + ' question' + (purse.solved === 1 ? '' : 's') +
        ' solved · ' + purse.firstTry + ' on the first try</div>' +
      '<div class="code">Check code <b>' + checkCode() + '</b></div>' +
      '<details class="breakdown"><summary>Show my teacher what I did</summary><ul>' + rows + '</ul></details>' +
      '<p class="purse-note">Show this screen to your teacher at the end of the lesson.</p>';
  }

  function buildStamp() {
    var btn = document.getElementById('stampBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      document.getElementById('stamp').classList.add('on');
      live('Rank stamped. Well done.');
    });
  }

  function init(steps, opts) {
    injectSprite();
    loadPurse();
    buildNav(steps, opts);
    buildToolbar();
    buildCounters(opts && opts.counter);
    buildKeyWords();
    buildReadAloud();
    renderMyWork();
  }

  window.Shop = {
    init: init, icon: icon,
    // The Money table is a tool, not a counter: icons and the walk, no purse or steps.
    initTable: function () { injectSprite(); buildCounters(5); }, record: record, live: live,
    ask: ask, choose: choose, picks: picks, tray: tray, store: store, table: table,
    stations: stations, rounds: rounds,
    bd: bd, bdAnswer: bdAnswer, inWords: inWords, after: after,
    myWork: function () { return { solved: purse.solved, points: purse.points, firstTry: purse.firstTry }; },
    renderMyWork: renderMyWork, award: award,
    readAloud: buildReadAloud, sayButton: readAloudButton,
    reveal: function (el) { for (var n = el; n; n = n.parentElement) if (n.hidden) n.hidden = false; }
  };
})();
