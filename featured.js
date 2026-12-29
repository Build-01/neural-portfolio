export function mountFeatured(host, project, artwork, open) {
  if (!project) return;
  const create = (tag, cls, text) => {
    const node = document.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const card = create('article', 'featured-card');
  const copy = create('div', 'featured-copy');
  copy.append(create('div','eyebrow','FEATURED PROJECT'), create('h3','',project.title),
    create('p','',project.description));
  const tags = create('div','tags');
  project.tags.forEach(tag => tags.append(create('span','tag',tag)));
  const button = create('button','showcase-button','Explore case study →');
  button.type = 'button';
  button.addEventListener('click', () => open(project, button));
  copy.append(tags,button);
  const art = create('div','featured-art');
  art.setAttribute('aria-hidden','true');
  art.innerHTML = artwork(project.title);
  card.append(copy,art);
  host.append(card);
}
