// A side-view brain built from overlapping ellipsoids, drawn as a living network on canvas.
const byId = id => document.getElementById(id);
const canvas = byId('brain'), ctx = canvas.getContext('2d');
let seed = 417;
function random() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

// x: front(+) to back(-), y: up, z: left/right. [centre, radii, colour, sample count]
const parts = [
  { c: [.08, .2, 0], r: [1.34, .84, .8], hue: 0, n: 3300 },     // cerebrum
  { c: [.3, -.34, 0], r: [.82, .36, .7], hue: 1, n: 850 },      // temporal lobes
  { c: [-.76, -.52, 0], r: [.52, .33, .56], hue: 2, n: 700 },   // cerebellum
  { c: [-.24, -.86, 0], r: [.17, .5, .18], hue: 1, n: 150, tilt: .35 } // stem
];
const inside = (p, part) => {
  let [x, y, z] = [p[0] - part.c[0], p[1] - part.c[1], p[2] - part.c[2]];
  if (part.tilt) x -= y * part.tilt;
  return (x / part.r[0]) ** 2 + (y / part.r[1]) ** 2 + (z / part.r[2]) ** 2 < .93;
};
const nodes = [];
for (const part of parts) {
  for (let tries = 0, made = 0; made < part.n && tries < part.n * 14; tries++) {
    const u = random() * 2 - 1, t = random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    const d = [s * Math.cos(t), u, s * Math.sin(t)];
    let p = d.map((v, i) => part.c[i] + v * part.r[i]);
    if (part.tilt) p[0] += (p[1] - part.c[1]) * part.tilt;
    if (parts.some(other => other !== part && inside(p, other))) continue;
    const [x, y, z] = p;
    // Winding folds: keep points that sit on the ridges, so the gyri read as lines.
    const wave = part.hue === 2
      ? Math.sin(34 * y + 3 * x)
      : Math.sin(9 * x + 2.6 * Math.sin(6 * y + 2 * z)) + Math.sin(10 * y + 2.4 * Math.sin(5 * x - 3 * z));
    const ridge = Math.abs(wave) < (part.hue === 2 ? .5 : .42);
    if (!ridge && random() > .06) continue;
    const gap = part.hue === 0 ? 1 - .09 * Math.exp(-((z / .09) ** 2)) : 1; // central fissure
    const bump = (ridge ? 1.018 : .975) * gap;
    nodes.push({ x: x * bump, y: y * bump, z: z * bump, hue: part.hue, ridge, heat: 0, links: [] });
    made++;
  }
}
const edges = [];
for (let i = 0; i < nodes.length; i++) {
  const a = nodes[i], near = [];
  for (let j = 0; j < nodes.length; j++) {
    if (i === j) continue;
    const b = nodes[j], d = (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2;
    if (d < .022) near.push([d, j]);
  }
  near.sort((p, q) => p[0] - q[0]);
  for (const [, j] of near.slice(0, 3)) if (!nodes[j].links.includes(i)) {
    a.links.push(j); nodes[j].links.push(i); edges.push([i, j]);
  }
}

const colours = ['120,166,255', '176,132,255', '86,214,226'];
function sprite(rgb) {
  const s = document.createElement('canvas'); s.width = s.height = 32;
  const g = s.getContext('2d'), grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(.18, 'rgba(' + rgb + ',.9)');
  grad.addColorStop(1, 'rgba(' + rgb + ',0)');
  g.fillStyle = grad; g.fillRect(0, 0, 32, 32);
  return s;
}
const sprites = colours.map(sprite);
const dust = Array.from({ length: 90 }, () => ({ x: random(), y: random(), s: random() }));

let width = 0, height = 0, paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
let pointerX = 0, pointerY = 0, rotX = 0, rotY = 0, time = 0, last = 0, dirty = true, visible = true;
const signals = [];
function fire(from, hops) {
  const links = nodes[from].links;
  if (!links.length || signals.length > 260) return;
  signals.push({ a: from, b: links[Math.floor(random() * links.length)], t: 0, hops });
}
let projected = [];
const pulseButton = byId('send-pulse');
function sendPulse(x = width / 2, y = height / 2) {
  if (paused || !projected.length) return;
  projected.map((p, i) => [(p.x - x) ** 2 + (p.y - y) ** 2 - p.z * 900, i])
    .sort((a, b) => a[0] - b[0]).slice(0, 36)
    .forEach(([, i]) => { nodes[i].heat = 1; fire(i, 9); fire(i, 7); });
}
pulseButton.addEventListener('click', () => sendPulse());
canvas.addEventListener('click', e => {
  const r = canvas.getBoundingClientRect(); sendPulse(e.clientX - r.left, e.clientY - r.top);
});
canvas.addEventListener('pointermove', e => {
  const r = canvas.getBoundingClientRect();
  pointerX = (e.clientX - r.left) / r.width - .5; pointerY = (e.clientY - r.top) / r.height - .5; dirty = true;
});
canvas.addEventListener('pointerleave', () => { pointerX = 0; pointerY = 0; dirty = true; });
function resize() {
  const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
  width = r.width; height = r.height; canvas.width = width * dpr; canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); dirty = true;
}
new ResizeObserver(resize).observe(canvas); resize();
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; dirty = true; }).observe(canvas);
function updateButton() {
  dirty = true;
  document.documentElement.classList.toggle('motion-paused', paused);
  byId('motion-toggle').textContent = paused ? '▷ Resume motion' : 'Ⅱ Pause motion';
  byId('motion-toggle').setAttribute('aria-pressed', String(paused));
  byId('render-state').textContent = paused ? '● PAUSED' : '● ACTIVE';
  pulseButton.disabled = paused;
  if (paused) { signals.length = 0; nodes.forEach(n => n.heat = 0); }
}
byId('motion-toggle').addEventListener('click', () => { paused = !paused; updateButton(); });
updateButton();

function draw(stamp) {
  requestAnimationFrame(draw);
  if (!visible || document.hidden || (paused && !dirty) || (!dirty && stamp - last < 30)) return;
  const dt = last ? Math.min(.05, (stamp - last) / 1000) : .016; last = stamp; dirty = false;
  if (!paused) { time += dt; rotX += (pointerX - rotX) * .06; rotY += (pointerY - rotY) * .06; }
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, width, height);
  const scale = Math.min(width / 3.15, height / 2.55);
  const ay = -.28 + Math.sin(time * .28) * .42 + rotX * .9, ax = .08 + rotY * .5;
  const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
  projected = nodes.map(p => {
    const x = p.x * cy + p.z * sy, z = -p.x * sy + p.z * cy;
    const y = p.y * cx - z * sx, zz = p.y * sx + z * cx, k = 5 / (5 - zz);
    return { x: width / 2 + x * scale * k, y: height * .47 - y * scale * k, z: zz, d: Math.max(0, Math.min(1, (zz + 1) / 2)) };
  });
  ctx.globalCompositeOperation = 'lighter';
  for (const m of dust) {
    ctx.fillStyle = 'rgba(140,180,255,' + (.08 + .14 * m.s) + ')';
    ctx.fillRect(m.x * width, ((m.y - time * .006 * (m.s + .2)) % 1 + 1) % 1 * height, 1 + m.s, 1 + m.s);
  }
  // Edges are batched by colour and depth to keep draw calls low.
  const layers = Array.from({ length: 9 }, () => new Path2D());
  for (const [a, b] of edges) {
    const p = projected[a], q = projected[b], band = Math.min(2, Math.floor((p.d + q.d) * 1.5));
    const path = layers[nodes[a].hue * 3 + band];
    path.moveTo(p.x, p.y); path.lineTo(q.x, q.y);
  }
  ctx.lineWidth = .7;
  layers.forEach((path, i) => {
    ctx.strokeStyle = 'rgba(' + colours[Math.floor(i / 3)] + ',' + [.07, .2, .5][i % 3] + ')';
    ctx.stroke(path);
  });
  nodes.forEach((n, i) => {
    const p = projected[i], size = (n.ridge ? 2.8 : 1.4) + p.d * (n.ridge ? 4 : 1.8) + n.heat * 10;
    ctx.globalAlpha = Math.min(1, .12 + p.d * p.d * .8 + n.heat);
    ctx.drawImage(sprites[n.hue], p.x - size / 2, p.y - size / 2, size, size);
    n.heat *= paused ? 1 : .9;
  });
  ctx.globalAlpha = 1;
  if (paused) return;
  if (random() < .5) fire(Math.floor(random() * nodes.length), 6);
  for (let i = signals.length - 1; i >= 0; i--) {
    const s = signals[i]; s.t += dt * 7;
    if (s.t >= 1) {
      signals.splice(i, 1); nodes[s.b].heat = Math.max(nodes[s.b].heat, .75);
      if (s.hops > 0) fire(s.b, s.hops - 1);
      continue;
    }
    const p = projected[s.a], q = projected[s.b], x = p.x + (q.x - p.x) * s.t, y = p.y + (q.y - p.y) * s.t;
    ctx.strokeStyle = 'rgba(214,232,255,' + (.25 + p.d * .55) + ')'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(x, y); ctx.stroke();
    ctx.drawImage(sprites[nodes[s.a].hue], x - 5, y - 5, 10, 10);
  }
}
requestAnimationFrame(draw);
