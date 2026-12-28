const $=i=>document.getElementById(i),W='https://www.wowhead.com/forever/item=';
// The bot's public address on Railway. It answers with one guild's characters and events.
const API='https://nd-tier-tracker-production.up.railway.app';
// Names come from other people, so they're always added as text, never as HTML.
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const CLASSES=['Druid','Hunter','Mage','Paladin','Priest','Rogue','Shaman','Warlock','Warrior'];
const get=async path=>{
  const r=await fetch(API+path,{signal:AbortSignal.timeout(15000)});
  if(!r.ok)throw Error(r.status);
  return r.json();
};
// The in-game portrait, or the first letter while Blizzard has no picture yet.
const face=c=>{
  const box=el('span',c?c.name[0]:'\u2605','face');box.setAttribute('aria-hidden','true');
  if(c&&c.portrait&&c.portrait.startsWith('https://')){
    const i=el('img');i.alt='';i.loading='lazy';i.width=i.height=48;i.onerror=()=>i.remove();i.src=c.portrait;box.append(i);
  }
  return box;
};
const about=c=>c.level?`Level ${c.level} ${c.cls}`:c.cls;
const bar=(n,max)=>{const b=el('div',null,'bar'),i=el('i');i.style.width=(max?Math.min(n/max,1)*100:0)+'%';b.append(i);return b};
const day=at=>{const t=el('time',new Date(at*1000).toLocaleDateString([],{month:'short',day:'numeric',year:'numeric'}));t.dateTime=new Date(at*1000).toISOString();return t};
// Each item stays in its own column, so opening one only moves the ones below it.
const columns=(box,items)=>{
  const fill=()=>{
    const n=Math.max(1,Math.min(3,Math.floor((box.clientWidth+32)/352)));
    if(box.children.length===n&&box.shown===items)return;
    box.shown=items;
    const size=Math.ceil(items.length/n);
    box.replaceChildren(...Array.from({length:n},(_,i)=>{const d=el('div');d.append(...items.slice(i*size,(i+1)*size));return d}));
  };
  box.watch?.disconnect();
  box.watch=new ResizeObserver(fill);box.watch.observe(box);fill();
};
