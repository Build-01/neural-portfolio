import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from './content.js';
import { renderShowcase } from './showcase.js';
class Element {
  constructor(tag) {
    this.tag=tag; this.children=[]; this.events={}; this.textContent='';
    this.style={setProperty:(key,value)=>{this.style[key]=value;}};
    this.classList={toggle:()=>{},contains:()=>false};
  }
  append(...nodes) { this.children.push(...nodes); }
  setAttribute(name,value) { this[name]=value; }
  replaceChildren(...nodes) { this.children=nodes; }
  addEventListener(type,fn) { this.events[type]=fn; }
  querySelector() { return this.closeButton ||= new Element('button'); }
  showModal() { this.open=true; }
  close() { this.open=false; this.events.close?.(); }
  focus() { this.focused=true; }
}
test('featured project and archive open accessible details', () => {
  const nodes = Object.fromEntries(['project-dialog','dialog-content','dialog-art','featured-project','projects'].map(id=>[id,new Element(id)]));
  globalThis.document={ createElement:tag=>new Element(tag), getElementById:id=>nodes[id] };
  renderShowcase(projects);
  assert.equal(nodes['featured-project'].children.length,1);
  assert.equal(nodes.projects.children.length,projects.length-1);
  const gallery=nodes['featured-project'].children[0];
  const button=gallery.children[1].children[0];
  button.events.click();
  assert.equal(nodes['project-dialog'].open,true);
  assert.ok(nodes['dialog-content'].children.some(node=>node.textContent==='PAU biziz'));
  nodes['project-dialog'].close();
  assert.equal(button.focused,true);
  const next=gallery.children[0].children[1].children[2];
  next.events.click();
  assert.equal(gallery.children[2].children[0].children[0].textContent,projects[0].title);
  const archiveButton=nodes.projects.children[0].children[1].children.at(-1);
  archiveButton.events.click();
  assert.equal(nodes['project-dialog'].open,true);
});
