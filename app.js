import { profile, projects } from './content.js';
import './about.js';
import { renderShowcase } from './showcase.js';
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
renderShowcase(projects);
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
