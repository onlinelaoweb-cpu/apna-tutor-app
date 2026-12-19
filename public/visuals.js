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
    { t: '6. Kahani wala sawaal: 36 \u00f7 4', f: function (c) { groups(c, 36, 4, 9, 3, [['36 pencils, har case mein 4: 9 case', 0], ['36 \u00f7 4 = 9', 1]]); } }
  ];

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

  function open() {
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
    show(0);
  }

  window.showDivisionAnimation = open;

  // Add a "watch the animation" button to the Maths tutor chat.
  if (typeof renderChat === 'function') {
    const original = renderChat;
    renderChat = function () {
      const wrap = original.apply(this, arguments);
      try {
        if (wrap && wrap.insertBefore && typeof state !== 'undefined' && state.activeSubject === 'Mathematics' && !state.callMode) {
          const row = document.createElement('div');
          row.style.cssText = 'margin:0 0 8px;display:flex;justify-content:flex-end';
          row.appendChild(btn('\ud83c\udfac Bhaag (division) animation dekho', open, 'padding:8px 12px;font-size:14px'));
          wrap.insertBefore(row, wrap.firstChild);
        }
      } catch (e) { /* never break the chat because of the animation button */ }
      return wrap;
    };
  }
})();
