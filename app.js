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
import './neural-path.js';
import './brain.js';

const cards = document.querySelectorAll('.featured-card,.project-card,.principle,.focus-case,.profile-facts');
const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('in'); reveal.unobserve(entry.target); }
}, { threshold: .08 });
for (const card of cards) {
  card.classList.add('reveal'); reveal.observe(card);
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', e.clientX - r.left + 'px');
    card.style.setProperty('--my', e.clientY - r.top + 'px');
  });
}
