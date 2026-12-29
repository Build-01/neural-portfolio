export function mountGallery(host, projects, artwork, open) {
  if (!projects.length) return;
  const make=(tag,cls,text)=>{
    const n=document.createElement(tag); if(cls)n.className=cls; if(text)n.textContent=text; return n;
  };
  const gallery=make('section','orbit-gallery');
  gallery.setAttribute('aria-label','Project gallery');
  gallery.setAttribute('aria-roledescription','carousel');
  const header=make('div','orbit-header');
  const label=make('div','orbit-label','PROJECT EXPLORER');
  const controls=make('div','orbit-controls');
  const previous=make('button','orbit-control','←'), next=make('button','orbit-control','→');
  previous.type=next.type='button'; previous.setAttribute('aria-label','Previous project'); next.setAttribute('aria-label','Next project');
  const count=make('span','orbit-count'); count.setAttribute('aria-live','polite');
  controls.append(previous,count,next);header.append(label,controls);
  const stage=make('div','orbit-stage');stage.tabIndex=0;
  stage.setAttribute('aria-label','Project cards. Use left and right arrow keys to browse.');
  const cards=projects.map((project,index)=>{
    const card=make('button','orbit-card');card.type='button';
    const image=make('div','orbit-image'); image.setAttribute('aria-hidden','true');image.innerHTML=artwork(project.title);
    const name=make('span','orbit-card-name',project.title);
    card.append(image,name);stage.append(card);return card;
  });
  const footer=make('div','orbit-footer');
  const info=make('div','orbit-info');
  const title=make('h3'),desc=make('p');info.append(title,desc);
  const details=make('button','orbit-details','View project details ↗');details.type='button';
  footer.append(info,details);gallery.append(header,stage,footer);host.append(gallery);
  let active=0,downX=null,dragged=false;
  const update=()=>{
    cards.forEach((card,index)=>{
      let offset=(index-active+projects.length)%projects.length;
      if(offset>Math.floor(projects.length/2))offset-=projects.length;
      const distance=Math.abs(offset);
      card.style.setProperty('--offset',offset);
      card.style.setProperty('--depth',(-distance*105)+'px');
      card.style.setProperty('--turn',(-offset*24)+'deg');
      card.style.setProperty('--drop',(distance*12)+'px');
      card.style.setProperty('--layer',String(10-distance));
      card.classList.toggle('is-current',offset===0);
      card.classList.toggle('is-distant',distance>2);
      card.tabIndex=offset===0?0:-1;
      card.setAttribute('aria-label',offset===0?'View '+projects[index].title+' details':'Select '+projects[index].title);
      card.setAttribute('aria-hidden',distance>2?'true':'false');
    });
    title.textContent=projects[active].title;desc.textContent=projects[active].description;
    count.textContent=String(active+1).padStart(2,'0')+' / '+String(projects.length).padStart(2,'0');
  };
  const move=step=>{active=(active+step+projects.length)%projects.length;update();};
  previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  details.addEventListener('click',()=>open(projects[active],details));
  cards.forEach((card,index)=>card.addEventListener('click',()=>{
    if(dragged){dragged=false;return;}
    if(index===active)open(projects[active],card);
    else{active=index;update();}
  }));
  gallery.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();move(e.key==='ArrowLeft'?-1:1);
      if(document.activeElement?.classList.contains('orbit-card'))cards[active].focus();
    }
  });
  stage.addEventListener('pointerdown',e=>{downX=e.clientX;dragged=false;});
  stage.addEventListener('pointerup',e=>{
    if(downX===null)return;
    const delta=e.clientX-downX;downX=null;
    if(Math.abs(delta)>45){dragged=true;move(delta<0?1:-1);setTimeout(()=>{dragged=false;},250);}
  });
  stage.addEventListener('pointercancel',()=>{downX=null;dragged=false;});
  stage.addEventListener('pointerleave',()=>{downX=null;});
  update();
}
