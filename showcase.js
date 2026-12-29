const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};
const context = {
  'PAU biziz': {
    challenge: 'Campus businesses needed a searchable home for their offers, and students needed an easier way to discover them.',
    approach: 'Our team built a mobile-friendly discovery feed with search, business profiles and direct WhatsApp contact. I led the front-end work during the six-hour hackathon.'
  },
  'HealthBud': {
    challenge: 'Explore how a conversational interface can present health information and urgency guidance in a clear flow.',
    approach: 'The project connects a static web interface to a FastAPI backend and SQLite storage. It provides informational triage support and is not a diagnostic tool.'
  },
  'ROOSE Hotel': {
    challenge: 'Support the day-to-day work of a hotel front desk, including availability, guest records and reservations.',
    approach: 'The Windows application uses C#, .NET and SQLite for room management, booking conflict checks and check-in and check-out workflows.'
  }
};
// Original schematic illustrations. These are not product screenshots.
function artwork(title) {
  const start = '<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">';
  const end = '</svg>';
  const text = (x,y,s,size=12,color='#a9c6ff') => '<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" font-family="Segoe UI,Arial,sans-serif">'+s+'</text>';
  const rect = (x,y,w,h,fill,stroke='none',r=8) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>';
  const line = (x,y,a,b,c='#345890') => '<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" fill="none"/>';
  let art = '<g opacity=".32">';
  for(let x=0;x<560;x+=24) art+=line(x,0,x,320,'#294775');
  for(let y=0;y<320;y+=24) art+=line(0,y,560,y,'#294775');
  art+='</g>';
  if (title === 'PAU biziz') {
    art += rect(77,30,412,264,'#0a1730','#35588c',12);
    art += rect(77,30,412,34,'#12294d','none',10);
    art += text(95,52,'PAU biziz',16,'#e6efff');
    art += rect(94,77,378,27,'#152b4c','#345582',7)+text(106,95,'Search campus businesses',11);
    const colors=['#4a83e8','#706ce0','#268eb2'];
    for(let i=0;i<3;i++){
      const x=94+i*128;
      art+=rect(x,116,118,155,'#112342','#29466e',7)+rect(x+6,122,106,72,colors[i],'none',5);
      art+='<circle cx="'+(x+59)+'" cy="155" r="21" fill="#c0daff" opacity=".35"/>';
      art+=rect(x+12,207,76,5,'#86aaff','none',2)+rect(x+12,219,90,4,'#45618b','none',2)+rect(x+12,238,51,16,'#203e6e','none',4);
    }
  } else if (title === 'HealthBud') {
    art+=rect(82,24,396,270,'#0d1c37','#345580',12)+text(104,51,'HealthBud',17,'#e6efff');
    art+=rect(105,69,250,43,'#193559')+text(119,95,'Describe your symptoms',12);
    art+=rect(192,124,260,41,'#1a3261')+text(207,149,'Conversation',12);
    art+=rect(105,179,345,62,'#102b48','#2d4e78')+text(119,201,'Triage guidance',12);
    art+=rect(119,212,188,5,'#5279ac','none',2)+rect(119,223,257,4,'#35567f','none',2);
    art+=rect(105,254,345,21,'#15294b');
  } else if (title === 'ROOSE Hotel') {
    art+=rect(68,25,424,270,'#101d35','#345580',12)+text(88,52,'ROOSE / Front desk',16,'#e6efff');
    for(let i=0;i<3;i++) art+=rect(88+i*131,68,120,49,'#172d50','#29466e',5)+text(98+i*131,88,['Rooms','Arrivals','Stays'][i],11);
    for(let row=0;row<3;row++) for(let col=0;col<6;col++){
      const x=89+col*64,y=136+row*46;
      art+=rect(x,y,55,36,(row+col)%3===0?'#3267b1':'#1a3459','#36547b',4);
    }
  } else if (title === 'Groo_Med') {
    art+=rect(85,35,390,250,'#0c1a34','#35588c',12);
    const nodes=[[170,155],[255,87],[300,160],[245,230],[395,120],[397,215]];
    for(const [a,b] of [[0,1],[0,2],[0,3],[1,2],[1,4],[2,3],[2,4],[2,5],[3,5],[4,5]])
      art+=line(...nodes[a],...nodes[b],'#476eac');
    for(const [x,y] of nodes) art+='<circle cx="'+x+'" cy="'+y+'" r="10" fill="#5897ff" stroke="#b8d4ff"/>';
  } else if (title === 'COS101') {
    art+=rect(100,34,360,252,'#0c1a34','#35588c',12)+rect(100,34,360,32,'#152c50','none',8);
    art+=text(118,55,'COS101 / Source',13);
    art+=text(140,140,'&lt; / &gt;',40,'#83afff');
    for(let i=0;i<5;i++) art+=rect(140,164+i*17,100+(i*43)%150,5,'#456eac','none',2);
  } else if (title === 'Edutronics') {
    art+=rect(88,33,384,254,'#0c1a34','#35588c',12)+text(108,59,'Edutronics',16,'#e6efff');
    for(let i=0;i<4;i++){
      const x=111+i*84;
      art+=rect(x,91,69,123,'#17315a','#345582',6);
      art+=rect(x+12,105,45,34,['#4d79cb','#586bc3','#3b83a7','#4d79cb'][i],'none',4);
      art+=rect(x+12,154,39,5,'#7c9ed5','none',2)+rect(x+12,167,31,4,'#45618b','none',2);
    }
    art+=rect(111,234,320,8,'#294b80','none',3);
  } else {
    art+=rect(104,40,352,240,'#0c1a34','#35588c',10);
    art+=rect(104,40,352,29,'#152c50','none',8);
    for(let i=0;i<3;i++) art+='<circle cx="'+(120+i*13)+'" cy="55" r="3" fill="#669aff"/>';
    const widths=[118,210,160,236,138,193,92];
    widths.forEach((w,i)=>{art+=rect(128+(i%3)*13,89+i*23,w,5,['#4e80e6','#7999db','#678bc4'][i%3],'none',2);});
  }
  return start+art+end;
}
function illustration(title, className) {
  const art=el('div',className); art.setAttribute('aria-hidden','true'); art.innerHTML=artwork(title); return art;
}
function tagList(project) {
  const tags=el('div','tags');
  project.tags.forEach(tag=>tags.append(el('span','tag',tag)));
  return tags;
}
export function renderShowcase(projects) {
  const dialog=document.getElementById('project-dialog');
  const content=document.getElementById('dialog-content');
  const dialogArt=document.getElementById('dialog-art');
  let trigger;
  function open(project, button) {
    trigger=button; content.replaceChildren(); dialogArt.innerHTML=artwork(project.title);
    content.append(el('div','eyebrow',project.type.toUpperCase()));
    const title=el('h2','',project.title); title.id='dialog-title'; content.append(title);
    content.append(el('p','dialog-description',project.description),tagList(project));
    const details=context[project.title];
    if(details){
      content.append(el('h3','','The challenge'),el('p','',details.challenge));
      content.append(el('h3','','The approach'),el('p','',details.approach));
    }
    const links=el('div','dialog-links');
    if(project.url){const a=el('a','primary','View source ↗');a.href=project.url;links.append(a);}
    if(project.demo){const a=el('a','text-link','Visit live demo ↗');a.href=project.demo;links.append(a);}
    content.append(links); dialog.showModal();
  }
  dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  dialog.addEventListener('close',()=>trigger?.focus());
  const featured=projects.find(p=>p.title==='PAU biziz');
  if(featured){
    const card=el('article','featured-card');
    const copy=el('div','featured-copy');
    copy.append(el('div','eyebrow','FEATURED PROJECT'),el('h3','',featured.title),
      el('p','',featured.description),tagList(featured));
    const button=el('button','showcase-button','Explore case study →');
    button.type='button';button.addEventListener('click',()=>open(featured,button));copy.append(button);
    const art=illustration(featured.title,'featured-art');
    card.append(copy,art);document.getElementById('featured-project').append(card);
  }
  projects.filter(p=>p!==featured).forEach((project,index)=>{
    const card=el('article','card project-card');
    const art=illustration(project.title,'card-art project-art');
    const body=el('div','card-body');
    body.append(el('div','card-number',String(index+1).padStart(3,'0')+' / '+project.type.toUpperCase()),
      el('h3','',project.title),el('p','',project.description),tagList(project));
    const button=el('button','showcase-button','Project details →');button.type='button';
    button.addEventListener('click',()=>open(project,button));body.append(button);
    card.append(art,body);document.getElementById('projects').append(card);
  });
}
