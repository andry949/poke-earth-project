import {CREATURES} from '../data/creatures.js';
const KEY='pokemon-earth-palmi-save-v1';
export function loadState(){try{const raw=localStorage.getItem(KEY);if(raw)return JSON.parse(raw)}catch{}return {started:false,trainer:'Allenatore',party:[],seen:[],caught:[],x:22,y:18,steps:0,zone:'Centro di Palmi'};}
export function saveState(s){localStorage.setItem(KEY,JSON.stringify(s));}
export function startWith(s,id){const c=CREATURES.find(x=>x.id===id);if(!c)return s;return {...s,started:true,party:[{...c,level:5,hp:20}],caught:[id],seen:[id]};}
