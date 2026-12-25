// The paper's own spirit, awake and watching the pointer.
{
  const den = document.querySelector('#den'), canvas = den.querySelector('canvas'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const seed = [...den.dataset.key].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 997, 7) / 997;
  let look = { x: 0, y: 1e4 }, t = 1, last = 0;
  const paint = () => {
    const b = canvas.getBoundingClientRect(), small = b.width < 640;
    drawSpirit(fit(canvas), { x: small ? b.width / 2 : b.width - 150, y: small ? b.height - 62 : b.height * .64, r: small ? 38 : 50, l: 1, look: { x: look.x - b.left, y: look.y - b.top }, seed, t });
  };
  const tick = ms => { t += last ? Math.min(.05, (ms - last) / 1000) : 0; last = ms; paint(); if (!calm.matches) requestAnimationFrame(tick); };
  addEventListener('pointermove', e => { look = { x: e.clientX, y: e.clientY }; });
  new ResizeObserver(paint).observe(den); requestAnimationFrame(tick);
}
