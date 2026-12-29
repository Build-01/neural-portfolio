import { profile, projects } from './content.js';
import './about.js';
const byId = id => document.getElementById(id);
byId('identity-role').textContent = profile.role;
const nameParts = profile.name.split(' ');
byId('hero-title').replaceChildren(document.createTextNode(nameParts.shift()), document.createElement('br'));
const accent = document.createElement('span'); accent.textContent = nameParts.join(' ') + '.'; byId('hero-title').append(accent);
byId('hero-bio').textContent = profile.bio;
byId('footer-name').textContent = profile.name;
byId('year').textContent = new Date().getFullYear();
byId('contact-action').href = profile.email ? 'mailto:' + profile.email : profile.github;
byId('contact-action').textContent = profile.email ? 'Email me ↗' : 'GitHub profile ↗';
const ns = 'http://www.w3.org/2000/svg';
function art(index) {
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 360 135');
  const color = ['#5897ff','#ab9cff','#58bfff'][index % 3];
  for (let row = 0; row < 9; row++) {
    const pts = [];
    for (let x = 0; x <= 360; x += 4) {
      const y = 24 + row * 10 + Math.sin(x * .025 + row * .38 + index) * (12 + row * 1.2) + Math.cos(x * .049 - row * .3) * 5;
      pts.push(x + ',' + y.toFixed(1));
    }
    const line = document.createElementNS(ns, 'polyline');
    line.setAttribute('points', pts.join(' ')); line.setAttribute('fill','none');
    line.setAttribute('stroke',color); line.setAttribute('stroke-opacity', String(.25 + row * .075));
    line.setAttribute('stroke-width','1'); svg.append(line);
  }
  return svg;
}
projects.forEach((project, index) => {
  const card = document.createElement('article'); card.className = 'card';
  const image = document.createElement('div'); image.className = 'card-art'; image.setAttribute('aria-hidden','true'); image.append(art(index));
  const body = document.createElement('div'); body.className = 'card-body';
  const number = document.createElement('div'); number.className = 'card-number'; number.textContent = String(index + 1).padStart(3,'0') + ' / ' + project.type.toUpperCase();
  const title = document.createElement('h3');
  if (project.url) { const link = document.createElement('a'); link.href = project.url; link.textContent = project.title + ' ↗'; title.append(link); }
  else title.textContent = project.title;
  const desc = document.createElement('p'); desc.textContent = project.description;
  const tags = document.createElement('div'); tags.className = 'tags';
  project.tags.forEach(tag => { const el = document.createElement('span'); el.className = 'tag'; el.textContent = tag; tags.append(el); });
  body.append(number,title,desc,tags);
  if (project.demo) {
    const demo = document.createElement('a');
    demo.className = 'demo-link'; demo.href = project.demo; demo.textContent = 'Visit live demo →';
    body.append(demo);
  }
  card.append(image,body); byId('projects').append(card);
});
const navLinks = [...document.querySelectorAll('nav a')];
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
    navLinks.forEach(a => a.classList.toggle('active', a.hash === '#' + entry.target.id));
  }
}, { rootMargin: '-20% 0px -55% 0px' });
document.querySelectorAll('#home,#work,#about').forEach(el => observer.observe(el));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!reducedMotion.matches && !document.documentElement.classList.contains('motion-paused')) {
        const index = [...byId('projects').children].indexOf(entry.target);
        entry.target.animate(
          [{ opacity: .25, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 520, delay: (index % 3) * 75, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }
        );
      }
      reveal.unobserve(entry.target);
    }
  }, { threshold: .12 });
  document.querySelectorAll('.card').forEach(card => reveal.observe(card));
}


import './brain.js';
