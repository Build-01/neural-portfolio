const main = document.querySelector('main');
const sections = [...main.querySelectorAll('#home,#work,#about,#contact')];
const ns = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(ns, 'svg');
svg.classList.add('neural-path');
svg.setAttribute('aria-hidden', 'true');
main.prepend(svg);
function shape(tag, attributes) {
  const el = document.createElementNS(ns, tag);
  for (const [key,value] of Object.entries(attributes)) el.setAttribute(key,value);
  svg.append(el);
  return el;
}
let progressLine, nodes = [], positions = [], mainHeight = 0, pending = false;
function layout() {
  const bounds = main.getBoundingClientRect();
  const width = svg.getBoundingClientRect().width;
  if (!width || !bounds.height) return;
  mainHeight = bounds.height;
  svg.setAttribute('viewBox', '0 0 ' + width + ' ' + mainHeight);
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.replaceChildren();
  positions = sections.map((section,i) => {
    const anchor = section.querySelector('.eyebrow') || section;
    const box = anchor.getBoundingClientRect();
    return { x: width * (i % 2 ? .55 : .35), y: box.top - bounds.top + box.height / 2 };
  });
  const points = [{ x: positions[0].x, y: 0 }, ...positions, { x: positions.at(-1).x, y: mainHeight }];
  let d = 'M' + points[0].x + ' ' + points[0].y;
  for (let i=1; i<points.length; i++) {
    const a=points[i-1], b=points[i], mid=(a.y+b.y)/2;
    d += ' C' + a.x + ' ' + mid + ' ' + b.x + ' ' + mid + ' ' + b.x + ' ' + b.y;
  }
  shape('path', { d, class: 'nerve-base' });
  progressLine = shape('path', { d, class: 'nerve-progress', pathLength: 1 });
  nodes = positions.map(({x,y}) => {
    shape('path', { d: 'M'+x+' '+y+' Q'+(width*.72)+' '+(y-4)+' '+(width-1)+' '+y, class:'nerve-branch' });
    return shape('circle', { cx:x, cy:y, r:Math.min(4,width*.12), class:'nerve-node' });
  });
  update();
}
function update() {
  pending = false;
  if (!progressLine || !mainHeight) return;
  const bounds = main.getBoundingClientRect();
  const cursor = Math.max(0, Math.min(mainHeight, -bounds.top + window.innerHeight * .42));
  progressLine.style.strokeDashoffset = String(1 - cursor / mainHeight);
  let active = 0;
  positions.forEach((p,i) => { if (p.y <= cursor) active = i; });
  nodes.forEach((node,i) => node.classList.toggle('is-active',i === active));
}
window.addEventListener('scroll', () => {
  if (!pending) { pending = true; requestAnimationFrame(update); }
}, { passive:true });
new ResizeObserver(layout).observe(main);
window.addEventListener('resize', layout);
layout();
