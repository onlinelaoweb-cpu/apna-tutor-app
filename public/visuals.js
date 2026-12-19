// Visuals: silent animated slides that explain Division (bhaag), shown from the Maths tutor chat.
// Loaded after index.html's main script and extras.js. Wraps renderChat() to add one button.
// No AI, no network, no voice - works offline.

(function () {
  const SLIDES = [
    { t: '1. Barabar baantna', f: function (c) { groups(c, 12, 4, 3, 3, [['12 toffee, 3 plates: 4-4 mili', 0], ['12 \u00f7 3 = 4', 1]], true); } },
    { t: '2. Dher banana', f: function (c) { groups(c, 12, 3, 4, 4, [['3-3 ke 4 dher bane', 0], ['12 \u00f7 3 = 4', 1]]); } },
    { t: '3. Guna aur bhaag saath-saath', f: function (c) { groups(c, 12, 6, 2, 2, [['6 \u00d7 2 = 12', 0], ['12 \u00f7 2 = 6', 1]]); } },
    { t: '4. Bachi hui cheez (remainder)', f: function (c) { groups(c, 16, 5, 3, 3, [['3 dher bane, 1 bachi (laal)', 0], ['16 \u00f7 5 = 3, remainder 1', 1]]); } },
    { t: '5. Bada number todo: 96 \u00f7 2', f: function (c) { lines(c, [['96 = 90 + 6', 0], ['90 \u00f7 2 = 45', 0], ['6 \u00f7 2 = 3', 0], ['45 + 3 = 48', 1]]); } },
    { t: '6. Kahani wala sawaal: 36 \u00f7 4', f: function (c) { groups(c, 36, 4, 9, 3, [['36 pencils, har case mein 4: 9 case', 0], ['36 \u00f7 4 = 9', 1]]); } },
    { t: 'Olympiad Box A: 2 ) 96', f: function (c) { longDiv(c, 96, 2, 'Box A: 96 ko 2 se bhaag karna hai'); } },
    { t: 'Olympiad Box B: 3 ) 48', f: function (c) { longDiv(c, 48, 3, 'Box B: Box A ka jawab 48 ko 3 se bhaag karo'); } },
    { t: 'Olympiad Box C: 5 ) 16', f: function (c) { longDiv(c, 16, 5, 'Box C: Box B ka jawab 16 ko 5 se bhaag karo', true); } }
  ];
  const BOX_START = 6;

  let timers = [], idx = 0, stage = null, title = null, indicator = null;

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function appear(node, ms) {
    node.style.opacity = '0';
    node.style.transform = 'scale(.7)';
    node.style.transition = 'opacity .4s, transform .4s';
    later(function () { node.style.opacity = '1'; node.style.transform = 'scale(1)'; }, ms);
  }
  function line(c, txt, ms, big) {
    const p = document.createElement('p');
    p.textContent = txt;
    p.style.cssText = 'margin:0;text-align:center;font-weight:700;color:' + (big ? '#E0793C' : '#222') + ';font-size:' + (big ? '26' : '18') + 'px';
    c.appendChild(p);
    appear(p, ms);
  }
  function dot(color) {
    const d = document.createElement('div');
    d.style.cssText = 'width:16px;height:16px;border-radius:50%;border:1px solid #854F0B;background:' + color;
    return d;
  }
  // total items placed into `count` boxes of `size`; the rest (if any) shown in red as the remainder.
  function groups(c, total, size, count, cols, caps) {
    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(' + cols + ',auto);gap:8px;justify-content:center';
    c.appendChild(grid);
    let n = 0;
    const left = total - size * count;
    for (let i = 0; i < count; i++) {
      const box = document.createElement('div');
      box.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px;padding:6px;border:2px dashed #3B6EA5;border-radius:10px;justify-content:center;min-width:34px;max-width:' + (size > 4 ? 104 : 60) + 'px';
      grid.appendChild(box);
      for (let j = 0; j < size; j++) {
        const d = dot('#EF9F27');
        box.appendChild(d);
        appear(d, 200 + n * 55);
        n++;
      }
    }
    if (left > 0) {
      const rem = document.createElement('div');
      rem.style.cssText = 'display:flex;gap:4px;padding:6px;border:2px dashed #E24B4A;border-radius:10px';
      c.appendChild(rem);
      for (let k = 0; k < left; k++) {
        const d = dot('#E24B4A');
        rem.appendChild(d);
        appear(d, 200 + n * 55);
        n++;
      }
    }
    const t0 = 300 + n * 55;
    caps.forEach(function (cp, i) { line(c, cp[0], t0 + i * 800, cp[1]); });
  }
  function lines(c, arr) {
    arr.forEach(function (a, i) { line(c, a[0], 300 + i * 900, a[1]); });
  }


  // Step-by-step long division in the school box format (divisor outside, dividend under the bar).
  function longDiv(c, dividend, divisor, intro, askRemainder) {
    const digits = String(dividend).split('').map(Number), n = digits.length;
    // work out the steps
    let s0 = 0, cur = digits[0];
    while (cur < divisor && s0 < n - 1) { s0++; cur = cur * 10 + digits[s0]; }
    const steps = [];
    let i = s0, rem = 0;
    for (;;) {
      const q = Math.floor(cur / divisor), prod = q * divisor;
      rem = cur - prod;
      steps.push({ i: i, cur: cur, q: q, prod: prod, rem: rem });
      if (i === n - 1) break;
      i++;
      cur = rem * 10 + digits[i];
    }
    const quotient = steps.map(function (x) { return x.q; }).join('');

    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:46px repeat(' + n + ',36px);grid-auto-rows:40px;justify-content:center;font-family:monospace;font-size:28px;font-weight:700';
    c.appendChild(grid);
    const cap = document.createElement('p');
    cap.style.cssText = 'margin:0;min-height:48px;text-align:center;font-size:17px;font-weight:700;color:#222';
    c.appendChild(cap);
    const res = document.createElement('p');
    res.style.cssText = 'margin:0;text-align:center;font-size:24px;font-weight:700;color:#E0793C;min-height:34px';
    c.appendChild(res);

    function cell(txt, row, col, color, extra) {
      const d = document.createElement('div');
      d.textContent = txt;
      d.style.cssText = 'grid-row:' + row + ';grid-column:' + col + ';text-align:center;line-height:40px;color:' + (color || '#222') + ';' + (extra || '');
      grid.appendChild(d);
      return d;
    }
    // static frame: divisor and dividend with the bar
    const divCell = cell(String(divisor), 2, 1, '#222', 'border-right:3px solid #222');
    const dCells = digits.map(function (d, k) { return cell(String(d), 2, k + 2, '#222', 'border-top:3px solid #222'); });
    function mark(from, to, on) { for (let k = from; k <= to; k++) dCells[k].style.background = on ? '#FFE9A8' : ''; }
    // write a number right-aligned so that its last digit sits in dividend column `endIdx`
    function writeNum(num, row, endIdx, color, delay, withLine, prefix) {
      const str = String(num);
      for (let k = 0; k < str.length; k++) {
        const col = endIdx - (str.length - 1 - k) + 2;
        const d = cell(str[k], row, col, color, withLine ? 'border-top:2px solid #444' : '');
        appear(d, delay);
      }
      if (prefix) {
        const col = endIdx - str.length + 2;
        appear(cell(prefix, row, Math.max(col, 1), color), delay);
      }
    }

    const acts = [];
    acts.push(function () {
      cap.textContent = intro;
      mark(0, s0, true);
    });
    let row = 3;
    steps.forEach(function (st, k) {
      const startIdx = st.i - String(st.cur).length + 1;
      const prodRow = row, remRow = row + 1;
      acts.push(function () {
        if (k === 0 && s0 > 0) cap.textContent = digits.slice(0, s0).join('') + ' chhota hai ' + divisor + ' se, isliye ' + st.cur + ' lo. ' + st.cur + ' mein ' + divisor + ' kitni baar? ' + divisor + ' \u00d7 ' + st.q + ' = ' + st.prod + ', to ' + st.q;
        else cap.textContent = st.cur + ' mein ' + divisor + ' kitni baar? ' + divisor + ' \u00d7 ' + st.q + ' = ' + st.prod + ', to ' + st.q;
        const qc = cell(String(st.q), 1, st.i + 2, '#E0793C');
        appear(qc, 0);
      });
      acts.push(function () {
        cap.textContent = st.q + ' \u00d7 ' + divisor + ' = ' + st.prod + ' neeche likho aur ghatao';
        writeNum(st.prod, prodRow, st.i, '#3B6EA5', 0, false, '\u2212');
      });
      acts.push(function () {
        cap.textContent = st.cur + ' \u2212 ' + st.prod + ' = ' + st.rem + (st.rem === 0 ? ' (kuch nahi bacha)' : ' bacha');
        // the line and remainder under the product
        const ps = String(st.prod), rs = String(st.rem);
        for (let q2 = 0; q2 < ps.length; q2++) {
          const idxCol = st.i - (ps.length - 1 - q2);
          const ch = (ps.length - 1 - q2) < rs.length ? rs[rs.length - 1 - (ps.length - 1 - q2)] : '';
          appear(cell(ch, remRow, idxCol + 2, '#2E7D32', 'border-top:2px solid #444'), 0);
        }
        if (rs.length > ps.length) writeNum(st.rem, remRow, st.i, '#2E7D32', 0, false);
      });
      if (k < steps.length - 1) {
        acts.push(function () {
          const nx = steps[k + 1];
          cap.textContent = 'Agla ank ' + digits[st.i + 1] + ' neeche utaaro: ' + nx.cur;
          mark(st.i + 1, st.i + 1, true);
          appear(cell(String(digits[st.i + 1]), remRow, st.i + 3, '#222', 'background:#FFE9A8'), 0);
        });
      }
      row += 2;
    });
    acts.push(function () {
      mark(0, n - 1, false);
      const last = steps[steps.length - 1];
      cap.textContent = last.rem === 0
        ? 'Kuch nahi bacha, to remainder 0. Jawab (quotient) ' + quotient
        : 'Quotient ' + quotient + ', aur ' + last.rem + ' bacha. Wahi remainder hai!';
      res.textContent = dividend + ' \u00f7 ' + divisor + ' = ' + quotient + (last.rem ? ', remainder ' + last.rem : '');
      appear(res, 0);
      if (askRemainder && last.rem) { res.textContent += '  \u2192  Box C ka remainder = ' + last.rem; }
    });
    acts.forEach(function (fn, k) { later(fn, 500 + k * 1900); });
  }

  function show(n) {
    idx = n;
    timers.forEach(clearTimeout);
    timers = [];
    stage.innerHTML = '';
    title.textContent = SLIDES[n].t;
    indicator.textContent = (n + 1) + ' / ' + SLIDES.length;
    SLIDES[n].f(stage);
  }

  function close() {
    timers.forEach(clearTimeout);
    timers = [];
    const o = document.getElementById('visuals-overlay');
    if (o) o.remove();
  }

  function btn(label, onclick, extra) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'padding:10px 16px;border-radius:10px;border:1px solid #ccc;background:#fff;font-size:15px;font-weight:600;cursor:pointer;' + (extra || '');
    b.addEventListener('click', onclick);
    return b;
  }

  function open(startIndex) {
    if (document.getElementById('visuals-overlay')) return;
    const o = document.createElement('div');
    o.id = 'visuals-overlay';
    o.setAttribute('role', 'dialog');
    o.setAttribute('aria-label', 'Division animation');
    o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9999;display:flex;align-items:center;justify-content:center;padding:12px';
    const card = document.createElement('div');
    card.style.cssText = 'background:#fff;border-radius:16px;max-width:460px;width:100%;max-height:94vh;overflow:auto;padding:16px;color:#222;font-family:inherit';
    const head = document.createElement('div');
    head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px';
    title = document.createElement('div');
    title.style.cssText = 'font-size:18px;font-weight:700';
    head.appendChild(title);
    head.appendChild(btn('\u2715', close, 'padding:6px 12px'));
    stage = document.createElement('div');
    stage.style.cssText = 'min-height:290px;background:#f6f4ef;border-radius:12px;padding:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px';
    const nav = document.createElement('div');
    nav.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-top:12px';
    indicator = document.createElement('span');
    indicator.style.cssText = 'font-size:14px;color:#666';
    nav.appendChild(btn('\u2190 Peeche', function () { show(idx > 0 ? idx - 1 : SLIDES.length - 1); }));
    nav.appendChild(indicator);
    nav.appendChild(btn('Aage \u2192', function () { show(idx < SLIDES.length - 1 ? idx + 1 : 0); }, 'background:#E0793C;color:#fff;border-color:#E0793C'));
    card.appendChild(head);
    card.appendChild(stage);
    card.appendChild(nav);
    o.appendChild(card);
    o.addEventListener('click', function (e) { if (e.target === o) close(); });
    document.body.appendChild(o);
    show(typeof startIndex === 'number' ? startIndex : 0);
  }

  window.showDivisionAnimation = function (i) { open(i); };
  window.showOlympiadBoxes = function () { open(BOX_START); };

  // Add a "watch the animation" button to the Maths tutor chat.
  if (typeof renderChat === 'function') {
    const original = renderChat;
    renderChat = function () {
      const wrap = original.apply(this, arguments);
      try {
        if (wrap && wrap.insertBefore && typeof state !== 'undefined' && state.activeSubject === 'Mathematics' && !state.callMode) {
          const row = document.createElement('div');
          row.style.cssText = 'margin:0 0 8px;display:flex;justify-content:flex-end';
          row.style.cssText += ';gap:8px;flex-wrap:wrap';
          row.appendChild(btn('\ud83d\udcdd Olympiad box sawaal', function () { open(BOX_START); }, 'padding:8px 12px;font-size:14px'));
          row.appendChild(btn('\ud83c\udfac Bhaag (division) animation dekho', function () { open(0); }, 'padding:8px 12px;font-size:14px'));
          wrap.insertBefore(row, wrap.firstChild);
        }
      } catch (e) { /* never break the chat because of the animation button */ }
      return wrap;
    };
  }
})();
