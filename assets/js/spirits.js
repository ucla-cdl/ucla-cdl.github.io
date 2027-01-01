// One paper spirit: a small flame, asleep until light reaches it. x, y is the middle of its body, r the body radius,
// l how awake it is (0 to 1), look the point it watches, lean how far its tip trails.
function drawSpirit(g, { x, y, r, l, look, lean = 0, seed = 0, t = 0 }) {
  const a = .13 + .87 * l, side = seed * 13 % 1 < .5 ? -1 : 1, tall = .88 + .3 * (seed * 7 % 1);
  // Points are given in body radii, v upward. The higher the point, the more it sways and trails.
  const at = (u, v) => { const h = Math.max(0, v) / 2.4; return [x + r * (side * u + h ** 1.6 * (lean * 1.7 + (.1 + .16 * l) * Math.sin(t * 2.2 + seed * 9 - v * 1.1))), y - r * v * (v > 0 ? tall + .05 * Math.sin(t * 3.1 + seed * 5) : 1)]; };
  const FLAME_PATH = [[-1, .05], [-1, -1.3, 1, -1.3, 1, .05], [1, .5, .98, .85, .74, 1.42], [.7, 1.12, .56, .98, .36, 1.16], [.52, 1.7, .22, 2.02, -.12, 2.5], [-.02, 1.96, -.4, 1.66, -.68, 1.14], [-.9, .74, -1, .45, -1, .05]];
  const body = (k, drop) => {
    const q = (u, v) => at(u * k, v * k - drop); g.beginPath(); g.moveTo(...q(...FLAME_PATH[0]));
    for (const c of FLAME_PATH.slice(1)) g.bezierCurveTo(...q(c[0], c[1]), ...q(c[2], c[3]), ...q(c[4], c[5])); g.fill();
  };
  if (l > .02) {
    const h = g.createRadialGradient(x, y, 0, x, y, r * 4.4);
    h.addColorStop(0, `rgba(109,171,227,${.42 * l})`); h.addColorStop(1, 'rgba(109,171,227,0)');
    g.fillStyle = h; g.fillRect(x - r * 4.4, y - r * 4.4, r * 8.8, r * 8.8);
  }
  g.fillStyle = `rgba(123,184,238,${a})`; body(1, 0);
  if (l > .4 && seed * 17 % 1 > .4) { const [X, Y] = at(-.62, 1.95 + .12 * Math.sin(t * 2 + seed * 4)); g.beginPath(); g.ellipse(X, Y, r * .1, r * .2, side * .5, 0, 7); g.fill(); }
  g.fillStyle = `rgba(217,238,255,${a * .92})`; body(.72, .2);
  // Eyes: closed arcs asleep, open and watching once awake.
  const dx = look.x - x, dy = look.y - y, d = Math.hypot(dx, dy) || 1, ex = dx / d * r * .17, ey = dy / d * r * .14;
  const blink = l > .5 && (t + seed * 6) % 4.6 < .13 ? .1 : 1, open = Math.max(0, (l - .25) / .75) * blink;
  for (const s of [-1, 1]) {
    const X = x + s * r * .34, Y = y + r * .2;
    if (open > .12) { g.fillStyle = `rgba(4,32,47,${a})`; g.beginPath(); g.ellipse(X + ex, Y + ey, r * .125, r * .21 * open, 0, 0, 7); g.fill(); }
    else { g.strokeStyle = `rgba(4,32,47,${.35 + .6 * a})`; g.lineWidth = Math.max(1, r * .09); g.lineCap = 'round'; g.beginPath(); g.arc(X, Y - r * .06, r * .15, .35, Math.PI - .35); g.stroke(); }
  }
}
const fit = c => { const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return g; };
