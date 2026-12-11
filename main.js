import {CREATURES} from './data/creatures.js';
import {loadState,saveState,startWith} from './engine/state.js';
import {drawWorld,canWalk,landmarks} from './engine/world.js';
const canvas=document.querySelector('#world'),ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
let state=loadState(),frame=0,dialogueAction=null;
const starter=document.querySelector('#starter'),modal=document.querySelector('#modal'),toast=document.querySelector('#toast');
const options=document.querySelector('#starter-options');
function say(text,action=null){document.querySelector('#dialogue-text').textContent=text;dialogueAction=action;document.querySelector('#dialogue').hidden=false;}
document.querySelector('#dialogue-ok').onclick=()=>{document.querySelector('#dialogue').hidden=true;if(dialogueAction)dialogueAction();dialogueAction=null};
function updateUI(){document.querySelector('#party-count').textContent=state.party.length;document.querySelector('#zone-name').textContent=state.zone;document.querySelector('#trainer-line').textContent=state.started?'La tua avventura a Palmi è iniziata.':'Scegli il tuo compagno!';}
CREATURES.forEach(c=>{const b=document.createElement('button');b.className='starter-choice';b.innerHTML=`<strong>${c.name}</strong><span>${c.type}</span>`;b.onclick=()=>{state=startWith(state,c.id);saveState(state);starter.hidden=true;updateUI();say(`${c.name} è il tuo primo compagno! Esplora Palmi con le frecce o WASD.`)};options.append(b)});
if(state.started)starter.hidden=true;
function move(dx,dy){if(!state.started||!document.querySelector('#dialogue').hidden||!modal.hidden)return;const nx=state.x+dx,ny=state.y+dy;if(canWalk(nx,ny)){state.x=nx;state.y=ny;state.steps++;if(state.steps%12===0&&Math.random()<.25)wildEncounter();const lm=landmarks().find(p=>Math.abs(p.x-nx)+Math.abs(p.y-ny)<=1);if(lm)state.zone=lm.name;updateUI();}}
function wildEncounter(){const c=CREATURES[Math.floor(Math.random()*CREATURES.length)];state.seen=[...new Set([...state.seen,c.id])];say(`Una creatura selvatica è apparsa: ${c.name}! In questa demo gli incontri sono solo esplorativi; il sistema di lotta arriverà nella prossima fase.`);}
function interact(){const lm=landmarks().find(p=>Math.abs(p.x-state.x)+Math.abs(p.y-state.y)<=2);if(lm)say(lm.text);else say('Non c’è nulla da usare qui. Continua a esplorare Palmi.');}
window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowup','w'].includes(k)){e.preventDefault();move(0,-1)}else if(['arrowdown','s'].includes(k)){e.preventDefault();move(0,1)}else if(['arrowleft','a'].includes(k)){e.preventDefault();move(-1,0)}else if(['arrowright','d'].includes(k)){e.preventDefault();move(1,0)}else if(k===' '||k==='enter'){e.preventDefault();interact()}});
document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>{const d=b.dataset.dir;move(d==='left'?-1:d==='right'?1:0,d==='up'?-1:d==='down'?1:0)}));
document.querySelector('#btn-save').onclick=()=>{saveState(state);say('Partita salvata su questo dispositivo.')};
document.querySelector('#btn-party').onclick=()=>openModal(`<h2>La tua squadra</h2>${state.party.length?state.party.map(c=>`<div class="creature-row"><b>${c.name}</b> · ${c.type} · Livello ${c.level}</div>`).join(''):'<p>Non hai ancora scelto una creatura.</p>'}`);
document.querySelector('#btn-pokedex').onclick=()=>openModal(`<h2>Pokédex</h2><p>Creature avvistate: ${state.seen.length}</p>${CREATURES.map(c=>`<div class="creature-row">${state.seen.includes(c.id)?`<b>${c.name}</b> · ${c.type}`:'??? · Non ancora avvistata'}</div>`).join('')}`);
document.querySelector('#btn-map').onclick=()=>openModal('<h2>Mappa di Palmi</h2><p>Demo iniziale: centro abitato, Centro Pokémon, palestra, negozio e direzione della costa. La mappa è ancora schematica e sarà sostituita da una ricostruzione geografica.</p>');
function openModal(html){document.querySelector('#modal-content').innerHTML=html;modal.hidden=false}document.querySelector('#modal-close').onclick=()=>modal.hidden=true;
function loop(){frame++;drawWorld(ctx,state,frame);requestAnimationFrame(loop)}updateUI();loop();
