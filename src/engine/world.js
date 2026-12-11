import {PALMI_MAP} from "../maps/palmi.js";
const W=PALMI_MAP.width,H=PALMI_MAP.height,T=16;
const tiles=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>{
 if(y>31)return y>33?2:3;
 if((x>=20&&x<=24)||(y>=16&&y<=18))return 1;
 if((x>=7&&x<=14&&y>=6&&y<=11)||(x>=34&&x<=40&&y>=7&&y<=13)||(x>=5&&x<=11&&y>=20&&y<=24))return 4;
 if(x>=19&&x<=25&&y>=13&&y<=20)return 5;
 if((x>=15&&x<=18&&y>=22&&y<=27)||(x>=28&&x<=34&&y>=23&&y<=28))return 7;
 if((x*13+y*7)%29===0)return 6;
 return 0;
}));
export function tileAt(x,y){return tiles[y]?.[x]??4;}
export function canWalk(x,y){return [0,1,3,5,7].includes(tileAt(x,y));}
export function landmarks(){return PALMI_MAP.landmarks;}
export function drawWorld(ctx,p,frame){
 ctx.clearRect(0,0,768,576);ctx.save();ctx.translate(384-p.x*T,288-p.y*T);
 const colors=["#7dbb69","#b9a16c","#3d9ec2","#e8d39a","#bd8264","#d8c38b","#39804c","#6baf55"];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let px=x*T,py=y*T,v=tiles[y][x];ctx.fillStyle=colors[v];ctx.fillRect(px,py,T,T);
 if(v===0||v===7){ctx.fillStyle=v===7?"#428b43":"#6da95d";for(let n=0;n<3;n++)ctx.fillRect(px+3+n*5,py+5+(n%2)*5,2,3);}
 if(v===1){ctx.fillStyle="#d2bd8e";ctx.fillRect(px,py+2,T,1);ctx.fillRect(px,py+12,T,1);}
 if(v===4){ctx.fillStyle="#80533f";ctx.fillRect(px+1,py+1,14,14);ctx.fillStyle="#e7b56e";ctx.fillRect(px+3,py+3,10,7);ctx.fillStyle="#65402f";ctx.fillRect(px+7,py+10,3,6);}
 if(v===6){ctx.fillStyle="#755039";ctx.fillRect(px+7,py+8,3,8);ctx.fillStyle="#276c42";ctx.fillRect(px+2,py+1,12,10);ctx.fillStyle="#438d4d";ctx.fillRect(px+5,py,7,8);}
 }
 // punti di interesse
 for(const lm of PALMI_MAP.landmarks){ctx.fillStyle="#fff4c4";ctx.fillRect(lm.x*T-5,lm.y*T-13,10,4);}
 // allenatore originale in pixel art
 const x=p.x*T,y=p.y*T;ctx.fillStyle="#263a56";ctx.fillRect(x-5,y-10,10,5);ctx.fillStyle="#e6b38a";ctx.fillRect(x-4,y-6,8,7);ctx.fillStyle="#d84f45";ctx.fillRect(x-6,y+1,12,8);ctx.fillStyle="#263a56";ctx.fillRect(x-5,y+9,4,5);ctx.fillRect(x+1,y+9,4,5);ctx.fillStyle="#fff";ctx.fillRect(x-2,y-3,2,2);ctx.fillRect(x+2,y-3,2,2);ctx.restore();
}