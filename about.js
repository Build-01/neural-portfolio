import { profile } from './content.js';
const get = id => document.getElementById(id);
const story = [
  {
    title: 'Software that solves real problems',
    body: "I'm Ruth Ben-Osagie, a software developer and Computer Science student at Pan-Atlantic University. I started exploring technology in 2018 and have continued to build through coursework and collaborative projects. I enjoy taking an idea from its first requirements to an interface people can actually use."
  },
  {
    title: 'From interfaces to systems',
    body: "My work spans web applications and desktop software. On PAU biziz, I led the front-end work for a campus business discovery platform. Other team projects have introduced me to API-driven applications, data storage and desktop workflows, including HealthBud and the ROOSE hotel reservation system."
  },
  {
    title: 'A collaborative mindset',
    body: "I value clear communication, practical trade-offs and code that teammates can understand. Building under a deadline has taught me to identify the essential user journey, integrate work across the team and leave room for testing. I'm continuing to deepen my software engineering foundations through hands-on projects."
  }
];
const storyEl = get('about-story');
for (const item of story) {
  const heading = document.createElement('h3'); heading.textContent = item.title;
  const body = document.createElement('p'); body.textContent = item.body;
  storyEl.append(heading, body);
}
const facts = [
  ['Education', 'Computer Science', 'Pan-Atlantic University'],
  ['Journey', '2018', 'Started exploring technology'],
  ['Technical work', 'Web & desktop', 'React, TypeScript, FastAPI, C#, SQLite']
];
const aside = get('profile-facts');
const title = document.createElement('h3'); title.textContent = 'At a glance'; aside.append(title);
for (const [label, value, detail] of facts) {
  const row = document.createElement('div'); row.className = 'fact-row';
  const key = document.createElement('span'); key.className = 'fact-label'; key.textContent = label;
  const strong = document.createElement('strong'); strong.textContent = value;
  const description = document.createElement('span'); description.className = 'fact-detail'; description.textContent = detail;
  row.append(key,strong,description); aside.append(row);
}
const linked = document.createElement('a'); linked.href = profile.linkedin; linked.className = 'about-link'; linked.textContent = 'View LinkedIn profile ↗'; aside.append(linked);
const focus = get('focus-case');
focus.innerHTML = '<div class="case-heading"><span class="eyebrow">PROJECT IN FOCUS</span><h3>PAU biziz</h3><span class="case-time">6-hour team build</span></div><div class="case-details"><p>Student businesses needed a dedicated place to share offers and help peers find them. Our team built a searchable campus feed with business profiles and direct WhatsApp contact.</p><p>I led the front-end work, helping turn the product idea into a usable discovery experience within the hackathon deadline.</p><div class="case-links"><a href="https://github.com/boluwatifeadewusi5/PAU-Biziz-Team-Almeta-">Project source ↗</a><a href="https://pau-biziz.vercel.app/">Live demo ↗</a></div></div>';
const principles = [
  ['01', 'Understand the user', 'Identify the core journey and the constraints before choosing an implementation.'],
  ['02', 'Build for the team', 'Keep interfaces and code clear so collaborators can integrate, review and extend the work.'],
  ['03', 'Iterate with evidence', 'Test the important flows, use feedback to find gaps and improve the next version.']
];
for (const [number, heading, detail] of principles) {
  const card = document.createElement('article'); card.className = 'principle';
  const n = document.createElement('span'); n.className = 'fact-label'; n.textContent = number + ' /';
  const h = document.createElement('h4'); h.textContent = heading;
  const p = document.createElement('p'); p.textContent = detail;
  card.append(n,h,p); get('principles').append(card);
}
get('linkedin-contact').href = profile.linkedin;
