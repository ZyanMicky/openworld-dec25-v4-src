// 216 collectibles: 6 kinds x 36, seeded deterministically around landmarks.
import { LANDMARKS } from "./world-data.js";
export const COLLECTIBLE_KINDS=[["Sky-Shard","#4cc9f0",10],["Cog Token","#ffb703",15],["Moonpetal","#ffafcc",12],
["Star Fragment","#ffe66d",25],["Ember Plume","#ef476f",20],["Pearl Drop","#caf0f8",18]];
export function seededRandom(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
export function buildCollectibles(){const rnd=seededRandom(20261225),out=[];
 for(let k=0;k<COLLECTIBLE_KINDS.length;k++)for(let i=0;i<36;i++){const home=LANDMARKS[(k*7+i)%LANDMARKS.length];
  const a=rnd()*Math.PI*2,d=60+rnd()*260;
  out.push({id:out.length,kind:COLLECTIBLE_KINDS[k][0],color:COLLECTIBLE_KINDS[k][1],value:COLLECTIBLE_KINDS[k][2],
   x:Math.round(home.x+Math.cos(a)*d),y:Math.round(home.y+Math.sin(a)*d*0.7),near:home.name,taken:false});}
 return out;}
export const COLLECTIBLES=buildCollectibles();
