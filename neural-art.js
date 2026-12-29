// An abstract study of branching fibers. The drawing stays still as you explore.
const host = document.getElementById('neural-art');
if (host) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 680 520');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const curve = (p, t) => {
    const u = 1-t;
    return [0,1].map(i => u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i]);
  };
  let markup = `<defs>
    <linearGradient id="fiber-ink" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#31579c" stop-opacity=".18"/><stop offset=".48" stop-color="#6597ff" stop-opacity=".85"/><stop offset="1" stop-color="#87b6ff" stop-opacity=".36"/></linearGradient>
    <radialGradient id="fiber-halo"><stop stop-color="#315ba8" stop-opacity=".22"/><stop offset="1" stop-color="#18366c" stop-opacity="0"/></radialGradient>
    <mask id="fiber-fade"><linearGradient id="fiber-mask"><stop stop-color="black"/><stop offset=".14" stop-color="white"/><stop offset=".88" stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient><rect width="680" height="520" fill="url(#fiber-mask)"/></mask>
  </defs><ellipse cx="360" cy="260" rx="320" ry="230" fill="url(#fiber-halo)"/><g mask="url(#fiber-fade)">`;
  const families = [
    { count: 56, opacity: .66, width: .8, points: t => [[-20, 295+82*t],[175, 30+215*t],[405, 460-260*t],[710, 66+130*t]] },
    { count: 35, opacity: .38, width: .7, points: t => [[-15, 375+60*t],[190, 335+100*t],[410, 30+165*t],[710, 102+92*t]] },
    { count: 24, opacity: .28, width: .65, points: t => [[20, 190+62*t],[205, 115+65*t],[415, 280+95*t],[700, 255+64*t]] }
  ];
  for (const family of families) {
    for (let i=0; i<family.count; i++) {
      const p = family.points(i/(family.count-1));
      const d = `M${p[0]} C${p[1]} ${p[2]} ${p[3]}`;
      markup += `<path d="${d}" fill="none" stroke="url(#fiber-ink)" stroke-width="${family.width}" opacity="${family.opacity}"/>`;
      if (family === families[0] && i % 7 === 3) {
        const [x,y] = curve(p, .42 + (i % 5)*.075);
        markup += `<circle cx="${x}" cy="${y}" r="2.1" fill="#9dbfff" opacity=".9"/><circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#6597ff" stroke-opacity=".28"/>`;
      }
    }
  }
  svg.innerHTML = markup + '</g>';
  host.append(svg);
}
