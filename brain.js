const byId = id => document.getElementById(id);
// A folded, two-hemisphere surface sampled in 3D and projected onto the canvas.
const canvas = byId('brain'), ctx = canvas.getContext('2d');
const points = [], edges = [];
let seed = 417;
function random() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
const rows = 36, cols = 66;
for (let side = -1; side <= 1; side += 2) {
  const start = points.length;
  for (let r = 0; r <= rows; r++) {
    const v = .035 + (Math.PI - .07) * r / rows;
    for (let c = 0; c <= cols; c++) {
      const u = Math.PI * c / cols;
      const fold = .055 * Math.sin(13 * u + 2.4 * Math.sin(5 * v)) * Math.sin(10 * v + 1.8 * Math.cos(4 * u));
      const ridge = 1 + fold + .023 * Math.sin(23 * u - 11 * v);
      // Long axis runs front to back, with a shallow cleft at the midline.
      const x = 1.36 * Math.cos(v) * ridge;
      const y = .91 * Math.sin(v) * Math.cos(u) * ridge;
      const z = side * (.035 + .77 * Math.sin(v) * Math.sin(u) * ridge);
      points.push({x,y,z, glow: random()});
      const n = start + r * (cols + 1) + c;
      if (c > 0) edges.push([n,n-1]);
      if (r > 0) edges.push([n,n-cols-1]);
      if (r > 0 && c > 0 && random() < .22) edges.push([n,n-cols-2]);
    }
  }
}
let width = 0, height = 0, dpr = 1, paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
let pointerX = 0, pointerY = 0, rotX = 0, rotY = 0, time = 0, lastTime = 0;
let dirty = true;
const pulses = [];
const pulseButton = byId('send-pulse');
function sendPulse(x = width / 2, y = height / 2) {
  if (paused) return;
  pulses.push({ x, y, start: time });
  dirty = true;
  if (pulses.length > 4) pulses.shift();
}
pulseButton.addEventListener('click', () => sendPulse());
canvas.addEventListener('click', e => {
  const rect = canvas.getBoundingClientRect();
  sendPulse(e.clientX - rect.left, e.clientY - rect.top);
});
function resize() {
  const rect = canvas.getBoundingClientRect(); width = rect.width; height = rect.height;
  dpr = Math.min(devicePixelRatio || 1, 2); canvas.width = width * dpr; canvas.height = height * dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  dirty = true;
}
new ResizeObserver(resize).observe(canvas); resize();
canvas.addEventListener('pointermove', e => {
  const r = canvas.getBoundingClientRect();
  dirty = true;
  pointerX = ((e.clientX-r.left)/r.width-.5)*.7; pointerY = ((e.clientY-r.top)/r.height-.5)*.5;
});
canvas.addEventListener('pointerleave', () => { pointerX = 0; pointerY = 0; dirty = true; });
function updateButton() {
  dirty = true;
  document.documentElement.classList.toggle('motion-paused', paused);
  byId('motion-toggle').textContent = paused ? '▷ Resume motion' : 'Ⅱ Pause motion';
  byId('motion-toggle').setAttribute('aria-pressed', String(paused));
  byId('render-state').textContent = paused ? '● PAUSED' : '● ACTIVE';
  pulseButton.disabled = paused;
  if (paused) pulses.length = 0;
}
byId('motion-toggle').addEventListener('click', () => { paused = !paused; updateButton(); });
updateButton();
function draw(stamp) {
  if (document.hidden || (paused && !dirty) || (!paused && !dirty && !pulses.length && Math.abs(pointerX-rotX)<.001 && Math.abs(pointerY-rotY)<.001) || (!paused && lastTime && stamp - lastTime < 32)) {
    requestAnimationFrame(draw);
    return;
  }
  dirty = false;
  const dt = lastTime ? Math.min(40,stamp-lastTime) : 16; lastTime = stamp;
  if (!paused) { time += dt * .001; rotX += (pointerX-rotX)*.025; rotY += (pointerY-rotY)*.025; }
  ctx.clearRect(0,0,width,height);
  const scale = Math.min(width/3.35,height/2.65);
  const ay = -.43 + rotX, ax = -.19 + rotY, az = -.12;
  const cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax),cz=Math.cos(az),sz=Math.sin(az);
  const projected = points.map(p => {
    const x=p.x*cy+p.z*sy, z=-p.x*sy+p.z*cy;
    const y=p.y*cx-z*sx, zz=p.y*sx+z*cx;
    const xx=x*cz-y*sz, yy=x*sz+y*cz, perspective=4.8/(4.8-zz);
    return {x:width*.5+xx*scale*perspective,y:height*.51-yy*scale*perspective,z:zz,glow:p.glow};
  });
  // Faint concentric scanner rings behind the surface.
  ctx.lineWidth = 1;
  for (let i=0;i<3;i++) {
    ctx.beginPath(); ctx.ellipse(width*.5,height*.52,scale*(1.42+i*.12),scale*(.73+i*.09),-.12,0,Math.PI*2);
    ctx.strokeStyle='rgba(75,135,255,'+(.10-i*.023)+')'; ctx.stroke();
  }
  ctx.beginPath();
  for (const [a,b] of edges) { const p=projected[a],q=projected[b]; ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y); }
  ctx.strokeStyle='rgba(75,135,255,.23)';ctx.lineWidth=.65;ctx.stroke();
  for (let i = pulses.length - 1; i >= 0; i--) {
    if (time - pulses[i].start > 1.6) pulses.splice(i, 1);
  }
  for (let i=0;i<projected.length;i++) {
    const p=projected[i], depth=Math.max(0,Math.min(1,(p.z+1.2)/2.4));
    let signal=0;
    for (const pulse of pulses) {
      const age = time - pulse.start;
      const distance = Math.hypot(p.x - pulse.x, p.y - pulse.y);
      const front = age * Math.max(width, height) * .75;
      signal = Math.max(signal, Math.exp(-Math.pow((distance-front)/15, 2)) * (1-age/1.6));
    }
    const alpha=.12+depth*.46+signal*.42;
    ctx.fillStyle='rgba(155,197,255,'+Math.min(1,alpha)+')';
    const radius=.55+depth*.65+signal*1.2;
    ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.fill();
    if (signal>.91 && depth>.5) { ctx.fillStyle='rgba(86,145,255,.12)';ctx.beginPath();ctx.arc(p.x,p.y,5,0,Math.PI*2);ctx.fill(); }
  }
  for (const pulse of pulses) {
    const age = time - pulse.start;
    ctx.beginPath();
    ctx.arc(pulse.x, pulse.y, Math.max(1, age * Math.max(width, height) * .75), 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(112,166,255,' + (.32 * (1-age/1.6)) + ')';
    ctx.lineWidth = 1.5; ctx.stroke();
  }
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);

