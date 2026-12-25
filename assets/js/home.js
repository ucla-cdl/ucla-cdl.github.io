// The dark wall: paper spirits doze until the visitor's flame comes near. The list of papers is in the page; this moves it.
{
  const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const dark = $('#dark'), canvas = $('#dark canvas'), hand = $('#hand'), glow = $('#glow'), caption = $('#caption'), still = $('#still');
  // The flame burns just below and right of the pointer, so the hand never covers the spirit you are pointing at.
  const OFF = { x: 16, y: 78 }, papers = [...document.querySelectorAll('#spirits a')], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let W = 0, H = 0, reach = 300, S = [], flame = { x: 0, y: 0 }, aim = { x: 0, y: 0 }, lean = 0, title = { x: 0, y: 1e9 };
  let on = null, room = null, own = false, seen = true, paused = calm.matches, last = 0, T = 0, stop = 0, stopAt = 0;

  // The logo's flame, bent by time and by how fast it is carried.
  const outer = hand.querySelector('.f0'), inner = hand.querySelector('.f1'), D = [outer, inner].map(p => p.getAttribute('d'));
  const bend = (d, t, lean, s) => d.replace(/(\d+) (\d+)/g, (_, X, Y) => {
    const x = +X, y = +Y, h = Math.max(0, (690 - y) / 640);
    return (x + s * h ** 1.5 * (24 * Math.sin(t * 2.1 + y * .009) + 11 * Math.sin(t * 3.9 + y * .021)) + lean * h ** 1.5 * 190).toFixed(1) + ' ' + (y + s * h * 9 * Math.sin(t * 2.7 + x * .012)).toFixed(1);
  });

  const random = s => { let a = s * 1664525 + 1013904223 | 0; return () => { a = Math.imul(a ^ a >>> 15, a | 1); a ^= a + Math.imul(a ^ a >>> 7, a | 61); return ((a ^ a >>> 14) >>> 0) / 4294967296; }; };
  const nearest = (x, y) => S.reduce((v, s, i) => Math.hypot(s.hx - x, s.hy - y) < Math.hypot(S[v].hx - x, S[v].hy - y) ? i : v, 0);
  const under = s => ({ x: s.x + OFF.x, y: s.y + OFF.y });
  const jump = () => { if (paused) { flame = { ...aim }; step(0); } };
  const visit = s => { own = true; aim = under(s); jump(); };

  // Scatter the newest papers, clear of the lab name. Phones have room for nine.
  const lay = () => {
    const b = dark.getBoundingClientRect(), q = $('#title').getBoundingClientRect(), n = $('#nav').getBoundingClientRect(), R = random(11);
    W = b.width; H = b.height; const small = W < 700; reach = small ? 210 : 300;
    const count = Math.min(papers.length, small ? 9 : 32), m = small ? 34 : 64, top = n.bottom - b.top + (small ? 92 : 84), tx = q.right - b.left + 30, ty = q.top - b.top - (small ? 26 : 92), low = small ? ty : H - 64;
    title = { x: tx, y: q.top - b.top }; S = []; on = null; caption.classList.remove('on');
    papers.forEach((a, i) => {
      a.hidden = i >= count; if (a.hidden) return;
      let best = null, far = -1;
      for (let k = 0; k < 60; k++) {
        const x = m + R() * (W - 2 * m), y = top + R() * (low - top);
        if (x < tx && y > ty || !small && x > W - 190 && y > H - 130) continue;
        const d = S.reduce((v, s) => Math.min(v, Math.hypot(s.hx - x, (s.hy - y) * 1.15)), 1e9) * (.72 + R() * .56);
        if (d > far) { far = d; best = { x, y }; }
      }
      if (!best) { a.hidden = true; return; }
      S.push({ a, hx: best.x, hy: best.y, x: best.x, y: best.y, l: 0, seed: R(), r: (small ? 14 : 15) + Math.max(0, a.dataset.year - 2015) * (small ? .35 : .7), lean: 0 });
    });
    // Open on a selected paper, somewhere near the middle.
    stop = nearest(W * .62, H * .42); const first = S.findIndex(s => 'selected' in s.a.dataset);
    if (first >= 0) [S[first].a, S[stop].a] = [S[stop].a, S[first].a];
    for (const s of S) {
      s.a.onfocus = () => { if (s.a.matches(':focus-visible')) visit(s); };
      s.a.onclick = e => { if (on !== s && e.detail) { e.preventDefault(); visit(s); } }; // detail is 0 for a key press, which opens the paper at once;
    }
    if (!own && S.length) { aim = under(S[stop]); flame = paused ? { ...aim } : { x: aim.x - 200, y: aim.y + 160 }; }
    if (paused) step(0);
  };

  const show = s => {
    if (s !== on) {
      on = s; caption.classList.toggle('on', !!s);
      if (s) {
        caption.href = s.a.href; caption.replaceChildren(...[['strong', s.a.textContent], ['span', s.a.dataset.line]].map(([tag, text]) => Object.assign(document.createElement(tag), { textContent: text })));
        s.w = caption.offsetWidth; s.h = caption.offsetHeight;
      }
    }
    if (!on) { room = null; return; }
    let x = clamp(on.x - on.w / 2, 12, W - on.w - 12), y = on.y - on.r * 2.9 - on.h - 6;
    if (y < 64) { x = on.x > W / 2 ? on.x - on.w - on.r * 2 : on.x + on.r * 2; y = Math.max(64, on.y - on.h / 2 - on.r); }
    caption.style.transform = `translate(${x}px,${y}px)`; room = { x: x + on.w / 2, y: y + on.h / 2, w: on.w / 2, h: on.h / 2 };
  };
  // Neighbours shuffle aside so the caption stays readable.
  const aside = s => {
    if (!room || s === on) return [0, 0];
    const dx = s.x - room.x, dy = s.y - s.r * .6 - room.y, ox = room.w + s.r * 1.5 - Math.abs(dx), oy = room.h + s.r * 2.4 - Math.abs(dy);
    if (ox <= 0 || oy <= 0) return [0, 0];
    return W > 700 && ox < oy * 1.6 ? [Math.sign(dx || 1) * (ox + 6), 0] : [0, Math.sign(dy || 1) * (oy + 6)];
  };

  function step(dt) {
    if (!S.length) return;
    T += dt; const k = dt ? 1 - Math.exp(-dt * (own ? 9 : 1.7)) : 1, was = flame.x, ease = n => Math.min(1, dt * n);
    if (!own) { // until someone takes the flame, it calls on one spirit after another
      if (dt && T > stopAt) {
        if (stopAt) { let next = stop, best = 1e9; S.forEach((s, i) => { const d = Math.hypot(s.x - S[stop].x, s.y - S[stop].y) + (s.calls || 0) * 500; if (i !== stop && d > 150 && d < best) { best = d; next = i; } }); stop = next; S[stop].calls = (S[stop].calls || 0) + 1; }
        stopAt = T + 4.6;
      }
      aim = under(S[stop]);
    }
    flame.x += (aim.x - flame.x) * k; flame.y += (aim.y - flame.y) * k;
    if (dt) lean += (clamp((was - flame.x) / dt / 900, -1, 1) - lean) * ease(8);
    const flicker = dt ? 1 + .022 * Math.sin(T * 9) + .018 * Math.sin(T * 23) : 1;
    hand.style.transform = `translate(${flame.x}px,${flame.y}px)`; glow.style.transform = `translate(${flame.x}px,${flame.y}px) scale(${flicker})`;
    hand.style.opacity = flame.x < title.x && flame.y - 10 > title.y ? .28 : 1;
    outer.setAttribute('d', bend(D[0], T, lean, 1)); inner.setAttribute('d', bend(D[1], T + .4, lean * .8, .7));
    const g = fit(canvas), tip = { x: flame.x - OFF.x, y: flame.y - OFF.y }; let near = null, nearD = 104;
    for (const s of S) {
      const d = Math.hypot(s.x - tip.x, s.y - tip.y), light = clamp((reach - d) / 170, 0, 1);
      s.l += (light - s.l) * (dt ? ease(light > s.l ? 5 : .45) : 1); // quick to wake, slow to doze off
      if (dt) {
        const [ax, ay] = aside(s), pull = light * .16, w = (1 - light * .8) * 16, x = s.x;
        s.x += (s.hx + Math.sin(T * .35 + s.seed * 20) * w + (tip.x - s.hx) * pull - s.x) * ease(2.2) + ax * ease(5);
        s.y += (s.hy + Math.cos(T * .29 + s.seed * 31) * w * .8 + (tip.y - s.hy) * pull - s.y) * ease(2.2) + ay * ease(5);
        s.lean += (clamp((x - s.x) / dt / 90, -1, 1) - s.lean) * ease(4);
      }
      s.a.style.transform = `translate(${s.x}px,${s.y}px)`;
      const dd = d - (s === on ? 26 : 0); if (dd < nearD) { nearD = dd; near = s; }
      drawSpirit(g, { ...s, look: { x: flame.x, y: flame.y - 24 }, t: T });
    }
    show(near);
  }
  const tick = ms => { if (!seen || paused) { last = 0; return; } const dt = last ? Math.min(.05, (ms - last) / 1000) : .016; last = ms; step(dt); requestAnimationFrame(tick); };
  const start = () => { last = 0; requestAnimationFrame(tick); };

  const point = e => { const b = dark.getBoundingClientRect(); own = true; aim = { x: e.clientX - b.left + OFF.x, y: e.clientY - b.top + OFF.y }; jump(); };
  dark.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && !e.target.closest('#nav,#still,#caption,#skip')) point(e); });
  dark.addEventListener('pointerdown', e => { if (!e.target.closest('#nav,#still,#caption,#skip,#spirits a')) point(e); });
  const label = () => { still.textContent = paused ? 'Resume motion' : 'Pause motion'; };
  still.addEventListener('click', () => { paused = !paused; label(); if (!paused) start(); });
  new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && !seen) { seen = true; start(); } seen = v; }).observe(dark);
  $('#spirits').hidden = still.hidden = false; label();
  let size = '';
  document.fonts.ready.then(() => { new ResizeObserver(() => { const now = `${dark.clientWidth} ${dark.clientHeight}`; if (now !== size) { size = now; lay(); } }).observe(dark); start(); });
}
