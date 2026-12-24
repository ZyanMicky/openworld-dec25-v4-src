// Game state and simulation: movement, quests, mounts, collectibles, day cycle.
import { LANDMARKS, WORLD, biomeAt, nearestLandmark } from "./world-data.js";
import { QUESTS, questAt } from "./quests.js";
import { RIDES, canRideOn, terrainAtBiome } from "./rides.js";
import { NPCS } from "./npcs.js";
import { COLLECTIBLES } from "./collectibles.js";
export function createGame(){return{started:false,mapOpen:false,night:false,time:0.32,tick:0,
 player:{x:2600,y:1780,vx:0,vy:0,dir:1,hp:92,stamina:78,mana:64,level:7,xp:1240,gold:386},
 questIndex:2,questDone:2,rideIndex:1,mounted:true,collectibles:COLLECTIBLES.map(c=>({...c})),
 collected:37,discovered:9,toast:"",speech:null,keys:{},camera:{x:2600,y:1650}};}
export function currentQuest(g){return questAt(g.questIndex);}
export function questTarget(g){return LANDMARKS[currentQuest(g).target];}
export function currentRide(g){return RIDES[g.rideIndex];}
export function stepGame(g,dt){g.tick++;g.time=(g.time+dt/240)%1;
 const p=g.player,speed=(g.mounted?currentRide(g).speed*150:170)*(g.keys.shift?1.45:1);
 let dx=(g.keys.right?1:0)-(g.keys.left?1:0),dy=(g.keys.down?1:0)-(g.keys.up?1:0);
 const m=Math.hypot(dx,dy)||1;p.vx=dx/m*speed*(dx||dy?1:0);p.vy=dy/m*speed*(dx||dy?1:0);
 if(dx)p.dir=Math.sign(dx);
 p.x=Math.max(80,Math.min(WORLD.w-80,p.x+p.vx*dt));p.y=Math.max(80,Math.min(WORLD.h-80,p.y+p.vy*dt));
 g.camera.x+=(p.x-g.camera.x)*0.08;g.camera.y+=(p.y-g.camera.y)*0.08;
 for(const c of g.collectibles)if(!c.taken&&Math.hypot(c.x-p.x,c.y-p.y)<42){c.taken=true;g.collected++;p.gold+=c.value;
  g.toast=`+${c.value} gold — ${c.kind} collected (${g.collected}/216)`;}
 const near=nearestLandmark(p.x,p.y);
 if(near.dist<150&&!near.landmark.discovered){near.landmark.discovered=true;g.discovered++;
  g.toast=`Discovered ${near.landmark.name} (${g.discovered}/42 landmarks)`;}
 const t=questTarget(g);
 if(Math.hypot(t.x-p.x,t.y-p.y)<130&&g.questIndex<QUESTS.length-1){g.questDone++;p.gold+=currentQuest(g).reward;
  p.xp+=currentQuest(g).xp;g.toast=`Quest complete: ${currentQuest(g).title}`;g.questIndex++;}
 return g;}
export function interact(g){const p=g.player;let best=null,d=1e9;
 for(const n of NPCS){const q=Math.hypot(n.x-p.x,n.y-p.y);if(q<d){d=q;best=n;}}
 if(best&&d<420){g.speech={npc:best,text:best.line};g.toast=`Talking to ${best.name}`;return best;}return null;}
export function cycleRide(g){g.rideIndex=(g.rideIndex+1)%RIDES.length;const r=currentRide(g);
 const terrain=terrainAtBiome(biomeAt(g.player.x,g.player.y));
 g.mounted=canRideOn(r,terrain);g.toast=g.mounted?`Mounted ${r.name} — ${r.rule}`:`${r.name} cannot cross ${terrain}: ${r.rule}`;return r;}
export function toggleMap(g){g.mapOpen=!g.mapOpen;return g.mapOpen;}
export function toggleNight(g){g.night=!g.night;g.time=g.night?0.86:0.32;return g.night;}
