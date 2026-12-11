import {CREATURES} from "../data/creatures.js";
const KEY="pokemon-earth-palmi-save-v1";
function fresh(){return {started:false,trainer:"Allenatore",party:[],seen:[],caught:[],x:22,y:18,steps:0,zone:"Centro di Palmi",money:500,balls:5,potions:3};}
export function loadState(){try{const raw=localStorage.getItem(KEY);if(raw){const old=JSON.parse(raw);return {...fresh(),...old};}}catch(e){console.warn(e);}return fresh();}
export function saveState(s){localStorage.setItem(KEY,JSON.stringify(s));}
export function startWith(s,id){const c=CREATURES.find(x=>x.id===id);if(!c)return s;const hp=c.baseStats.hp;return {...s,started:true,party:[{...c,hp,maxHp:hp,exp:0}],caught:[id],seen:[id]};}
export function resetState(){localStorage.removeItem(KEY);return fresh();}