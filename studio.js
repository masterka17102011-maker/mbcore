'use strict';
const byId=id=>document.getElementById(id);
let category='all';
const filters=[...document.querySelectorAll('.filter')],projects=[...document.querySelectorAll('.project')];
function filter(){const q=byId('search').value.toLocaleLowerCase('pl').trim();let visible=0;for(const p of projects){p.hidden=!(category==='all'||p.dataset.category===category)||!p.textContent.toLocaleLowerCase('pl').includes(q);if(!p.hidden)visible++;}byId('empty').hidden=visible!==0;}
for(const b of filters)b.addEventListener('click',()=>{category=b.dataset.category;for(const f of filters){const active=f===b;f.classList.toggle('active',active);f.setAttribute('aria-pressed',String(active));}filter();});
byId('search').addEventListener('input',filter);
const detail={life:['MB CORE LifeSteal','System serc, zdrowia, Złotych Serc oraz rankingów. Wersja z katalogu archiwalnego: 1.5.0 BETA.'],market:['MB CORE Rynek & Sklep','Aukcje graczy, sklep i ekonomia serwera. Wersja z katalogu archiwalnego: 1.6.2 BETA.'],slot:['MB Fake Slot','Zarządzanie wirtualnymi wpisami graczy. Wersja z katalogu archiwalnego: 1.0.1.']};
for(const b of document.querySelectorAll('.detail'))b.addEventListener('click',()=>{const d=detail[b.dataset.project];if(!d)return;byId('detailTitle').textContent=d[0];byId('detailText').textContent=d[1];byId('details').showModal();});byId('closeDialog').addEventListener('click',()=>byId('details').close());
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function gradient(){const t=byId('gradientText').value,a=byId('colorA').value,b=byId('colorB').value;const first=rgb(a),last=rgb(b),chars=Array.from(t);const box=byId('preview');box.replaceChildren();for(const [i,c] of chars.entries()){const f=i/Math.max(1,chars.length-1);const span=document.createElement('span');span.textContent=c;const color=first.map((v,j)=>Math.round(v+(last[j]-v)*f));span.style.color='rgb('+color.join(',')+')';box.append(span);}const safe=t.replace(/\\/g,'\\\\').replace(/</g,'\\<');byId('gradientResult').value='<gradient:'+a+':'+b+'>'+safe+'</gradient>';}
function format(){const c=byId('formatColor').value;byId('formatResult').value='&'+c+(byId('bold').checked?'&l':'')+(byId('italic').checked?'&o':'')+byId('formatText').value+'&r';}
for(const id of ['gradientText','colorA','colorB'])byId(id).addEventListener('input',gradient);
for(const id of ['formatText','formatColor','bold','italic'])byId(id).addEventListener('input',format);
let timer;function toast(t){byId('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>byId('toast').textContent='',2500);}
for(const b of document.querySelectorAll('.copy'))b.addEventListener('click',async()=>{const field=byId(b.dataset.copy);try{await navigator.clipboard.writeText(field.value);toast('Skopiowano kod.');}catch{field.focus();field.select();toast('Zaznaczono kod. Użyj Ctrl+C.');}});
gradient();format();