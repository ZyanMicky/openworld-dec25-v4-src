// HUD: title banner, compass, vitals, quest card, minimap, big map, menu.
import { LANDMARKS, WORLD, nearestLandmark, biomeAt } from "./world-data.js";
import { QUESTS } from "./quests.js";
import { currentQuest, questTarget, currentRide } from "./engine.js";
import { rr, wrap } from "./render-world.js";
function bar(c,x,y,w,v,max,color,label){c.fillStyle="rgba(9,14,34,.82)";rr(c,x,y,w,17,8);c.fill();
 c.fillStyle=color;rr(c,x+2,y+2,(w-4)*Math.max(0,Math.min(1,v/max)),13,6);c.fill();
 c.fillStyle="#fff";c.font="bold 11px system-ui";c.textAlign="left";c.fillText(`${label} ${Math.round(v)}/${max}`,x+8,y+13);}
export function drawHud(c,W,H,g){if(g.mapOpen){drawBigMap(c,W,H,g);return;}const p=g.player,q=currentQuest(g),t=questTarget(g);
 // top banner
 c.fillStyle="rgba(9,14,34,.86)";rr(c,18,14,470,58,16);c.fill();c.strokeStyle="#ffb703";c.lineWidth=2;rr(c,18,14,470,58,16);c.stroke();
 c.textAlign="left";c.fillStyle="#ffe66d";c.font="bold 21px system-ui";c.fillText("⚙ AERION CLOCKWORK SKY-KINGDOM",34,42);
 c.fillStyle="#dbeafe";c.font="14px system-ui";
 c.fillText(`42 landmarks • 28 quests • 14 rides • 216 collectibles • 48 NPCs`,34,63);
 // compass
 c.fillStyle="rgba(9,14,34,.82)";rr(c,W/2-150,14,300,38,19);c.fill();
 c.font="bold 16px system-ui";c.textAlign="center";
 ["NW","N","NE","E","SE","S","SW","W"].forEach((d,i)=>{c.fillStyle=d==="N"?"#ffd60a":"#dbeafe";
  c.fillText(d,W/2-122+i*35,39);});
 c.fillStyle="#ffd60a";c.beginPath();c.moveTo(W/2,54);c.lineTo(W/2-8,42);c.lineTo(W/2+8,42);c.closePath();c.fill();
 // vitals
 bar(c,18,86,230,p.hp,100,"#ef476f","❤ HP");bar(c,18,109,230,p.stamina,100,"#80ed99","⚡ STAMINA");
 bar(c,18,132,230,p.mana,100,"#4cc9f0","✦ MANA");
 c.fillStyle="rgba(9,14,34,.82)";rr(c,18,155,230,30,10);c.fill();c.fillStyle="#ffe66d";
 c.font="bold 14px system-ui";c.textAlign="left";c.fillText(`${p.gold} gold    Lv ${p.level}    XP ${p.xp}`,30,175);
 // quest card
 c.fillStyle="rgba(255,248,220,.96)";rr(c,18,196,318,132,16);c.fill();c.strokeStyle="#ffb703";c.lineWidth=3;rr(c,18,196,318,132,16);c.stroke();
 c.fillStyle="#7f4f00";c.font="bold 13px system-ui";c.fillText(`MAIN QUEST ${g.questIndex+1}/28 • ${g.questDone} DONE`,34,220);
 c.fillStyle="#14213d";c.font="bold 20px system-ui";wrap(c,q.title,34,246,286,23);
 c.font="14px system-ui";wrap(c,q.objective,34,292,286,18);
 const dist=Math.round(Math.hypot(t.x-p.x,t.y-p.y));
 c.fillStyle="#b45309";c.font="bold 14px system-ui";c.fillText(`➤ ${t.name} • ${dist}m • reward ${q.reward}g`,34,318);
 // location + ride chip
 const near=nearestLandmark(p.x,p.y);
 c.fillStyle="rgba(9,14,34,.84)";rr(c,18,H-58,690,42,13);c.fill();c.fillStyle="#fff";c.font="bold 13px system-ui";
 c.fillText(`At ${near.landmark.name} (${biomeAt(p.x,p.y)}) | Ride: ${currentRide(g).name} | WASD/E/R/M/N`,32,H-32);
 if(g.toast){c.fillStyle="rgba(20,83,45,.92)";rr(c,W/2-320,62,640,34,17);c.fill();
  c.fillStyle="#dcfce7";c.font="bold 15px system-ui";c.textAlign="center";c.fillText(g.toast,W/2,84);}
 drawMinimap(c,W,H,g);
 if(g.mapOpen){drawBigMap(c,W,H,g);return;}
 if(!g.started)drawMenu(c,W,H,g);}
function drawMinimap(c,W,H,g){const x=W-248,y=64,w=230,h=170;c.fillStyle="rgba(9,14,34,.88)";rr(c,x-8,y-30,w+16,h+44,16);c.fill();
 c.strokeStyle="#4cc9f0";c.lineWidth=2;rr(c,x-8,y-30,w+16,h+44,16);c.stroke();
 c.fillStyle="#dbeafe";c.font="bold 13px system-ui";c.textAlign="left";c.fillText("MINIMAP - Aerion (M = big map)",x,y-11);
 const grd=c.createLinearGradient(x,y,x,y+h);grd.addColorStop(0,"#1d4e6b");grd.addColorStop(1,"#14532d");
 c.fillStyle=grd;rr(c,x,y,w,h,10);c.fill();
 for(const l of LANDMARKS){c.fillStyle=l.color;c.beginPath();
  c.arc(x+l.x/WORLD.w*w,y+l.y/WORLD.h*h,l.id===questTarget(g).id?6:3.4,0,7);c.fill();}
 const t=questTarget(g);c.strokeStyle="#ffd60a";c.lineWidth=2.5;c.setLineDash([5,4]);
 c.beginPath();c.moveTo(x+g.player.x/WORLD.w*w,y+g.player.y/WORLD.h*h);
 c.lineTo(x+t.x/WORLD.w*w,y+t.y/WORLD.h*h);c.stroke();c.setLineDash([]);
 c.fillStyle="#fff";c.beginPath();c.arc(x+g.player.x/WORLD.w*w,y+g.player.y/WORLD.h*h,6,0,7);c.fill();
 c.strokeStyle="#e63946";c.lineWidth=3;c.stroke();
 c.fillStyle="#ffe66d";c.font="bold 12px system-ui";c.fillStyle="rgba(9,14,34,.9)";rr(c,x-4,y+h+4,w+8,20,8);c.fill();c.fillStyle="#ffe66d";c.fillText(`Discovered ${g.discovered}/42 - Collected ${g.collected}/216`,x+2,y+h+18);}
export function drawBigMap(c,W,H,g){c.fillStyle="rgba(5,10,28,.93)";c.fillRect(0,0,W,H);
 c.fillStyle="#ffe66d";c.font="bold 34px system-ui";c.textAlign="center";
 c.fillText("AERION - CLOCKWORK SKY-KINGDOM MAP",W/2,52);
 c.fillStyle="#dbeafe";c.font="16px system-ui";
 c.fillText("42 labeled landmarks • golden route = current quest • white dot = you • M to close",W/2,78);
 const x=70,y=96,w=W-140,h=H-150,grd=c.createLinearGradient(x,y,x+w,y+h);
 grd.addColorStop(0,"#0f3a5c");grd.addColorStop(.5,"#14532d");grd.addColorStop(1,"#4a2a6b");
 c.fillStyle=grd;rr(c,x,y,w,h,20);c.fill();c.strokeStyle="#ffb703";c.lineWidth=3;rr(c,x,y,w,h,20);c.stroke();
 c.strokeStyle="rgba(255,255,255,.16)";c.lineWidth=1;
 for(let i=1;i<8;i++){c.beginPath();c.moveTo(x+w*i/8,y);c.lineTo(x+w*i/8,y+h);c.stroke();
  c.beginPath();c.moveTo(x,y+h*i/8);c.lineTo(x+w,y+h*i/8);c.stroke();}
 const mx=v=>x+v/WORLD.w*w,my=v=>y+v/WORLD.h*h;
 c.strokeStyle="rgba(255,209,102,.5)";c.lineWidth=2;c.setLineDash([7,6]);
 for(let i=0;i<LANDMARKS.length-1;i++){const a=LANDMARKS[i],b=LANDMARKS[i+1];
  if(Math.hypot(a.x-b.x,a.y-b.y)<950){c.beginPath();c.moveTo(mx(a.x),my(a.y));c.lineTo(mx(b.x),my(b.y));c.stroke();}}
 c.setLineDash([]);
 const t=questTarget(g);c.strokeStyle="#ffd60a";c.lineWidth=5;c.setLineDash([16,10]);
 c.beginPath();c.moveTo(mx(g.player.x),my(g.player.y));c.lineTo(mx(t.x),my(t.y));c.stroke();c.setLineDash([]);
 for(const l of LANDMARKS){c.fillStyle=l.color;c.beginPath();c.arc(mx(l.x),my(l.y),7,0,7);c.fill();
  c.strokeStyle="#fff";c.lineWidth=1.6;c.stroke();c.font="bold 10.5px system-ui";c.textAlign="center";
  const tw=c.measureText(l.name).width+10;c.fillStyle="rgba(5,10,28,.82)";
  rr(c,mx(l.x)-tw/2,my(l.y)-24,tw,16,8);c.fill();c.fillStyle="#fff";c.fillText(l.name,mx(l.x),my(l.y)-12);}
 c.fillStyle="#fff";c.beginPath();c.arc(mx(g.player.x),my(g.player.y),9,0,7);c.fill();
 c.strokeStyle="#e63946";c.lineWidth=4;c.stroke();c.fillStyle="#ffe66d";c.font="bold 15px system-ui";
 c.fillText("YOU",mx(g.player.x),my(g.player.y)+26);
 c.fillStyle="#ffd60a";c.font="bold 17px system-ui";
 c.fillText(`➤ Quest ${g.questIndex+1}/28: ${currentQuest(g).title} → ${t.name}`,W/2,H-18);}
function drawMenu(c,W,H,g){c.fillStyle="rgba(5,10,28,.55)";c.fillRect(0,0,W,H);
 c.fillStyle="rgba(9,14,34,.94)";rr(c,W/2-430,H/2-215,860,430,28);c.fill();
 c.strokeStyle="#ffb703";c.lineWidth=4;rr(c,W/2-430,H/2-215,860,430,28);c.stroke();
 c.textAlign="center";c.fillStyle="#ffe66d";c.font="bold 52px system-ui";c.fillText("⚙ AERION ⚙",W/2,H/2-140);
 c.fillStyle="#fff";c.font="bold 27px system-ui";c.fillText("Clockwork Sky-Kingdom",W/2,H/2-100);
 c.fillStyle="#dbeafe";c.font="18px system-ui";
 c.fillText("42 landmarks • 28-quest chain • 14 terrain rides • 216 collectibles • 48 NPCs",W/2,H/2-58);
 c.fillText("Cross floating islands by skyship, drake, balloon, rail and gear-horse.",W/2,H/2-28);
 c.fillStyle="#ffd60a";rr(c,W/2-190,H/2+8,380,64,32);c.fill();
 c.fillStyle="#14213d";c.font="bold 26px system-ui";c.fillText("▶  ENTER AERION",W/2,H/2+50);
 c.fillStyle="#dbeafe";c.font="16px system-ui";
 c.fillText("WASD / arrows move • Shift sprint • E talk • R change mount • M map • N night",W/2,H/2+112);
 c.fillText("Follow the golden route. Complete all 28 quests to crown the Sky-Kingdom.",W/2,H/2+140);}
export { QUESTS };
