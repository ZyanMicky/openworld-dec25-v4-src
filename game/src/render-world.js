// World renderer: sky, cloud sea, floating islands, gears, bridges, route, actors.
import { LANDMARKS, WORLD } from "./world-data.js";
import { NPCS } from "./npcs.js";
import { questTarget, currentRide } from "./engine.js";
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
export function drawSky(c,W,H,g){const night=g.night,gr=c.createLinearGradient(0,0,0,H);
 if(night){gr.addColorStop(0,"#0b1026");gr.addColorStop(.55,"#1d2a52");gr.addColorStop(1,"#3a2a5e");}
 else{gr.addColorStop(0,"#7ec8f7");gr.addColorStop(.5,"#bfe8ff");gr.addColorStop(1,"#ffe8c9");}
 c.fillStyle=gr;c.fillRect(0,0,W,H);
 // sun / moon + stars
 c.fillStyle=night?"#f4f1de":"#fff3b0";c.beginPath();c.arc(W-150,92,night?34:46,0,7);c.fill();
 c.fillStyle=night?"rgba(244,241,222,.25)":"rgba(255,220,120,.35)";c.beginPath();c.arc(W-150,92,72,0,7);c.fill();
 if(night){c.fillStyle="#fff";for(let i=0;i<140;i++){const x=(i*97)%W,y=(i*57)%300;c.globalAlpha=.4+((i*13)%60)/100;c.fillRect(x,y,2,2);}c.globalAlpha=1;}
 // distant floating islands (parallax)
 for(let i=0;i<9;i++){const x=((i*331-g.camera.x*0.12)%(W+320)+(W+320))%(W+320)-160,y=90+(i*67)%230,s=42+(i*29)%70;
  c.fillStyle=night?"#26335e":"#8ecae6";c.beginPath();c.ellipse(x,y,s,s*0.32,0,0,7);c.fill();
  c.fillStyle=night?"#1a2447":"#6a994e";c.beginPath();c.ellipse(x,y-8,s*0.92,s*0.26,0,0,7);c.fill();
  c.fillStyle=night?"#ffd166":"#ffffff";c.fillRect(x-3,y-34,6,26);}
 // sky-whales + birds drifting between islands
 for(let i=0;i<3;i++){const x=((i*521-g.camera.x*0.22+g.tick*0.35)%(W+420)+(W+420))%(W+420)-210,y=150+i*118+Math.sin(g.tick/40+i)*9;
  c.fillStyle=night?"#3b4a7a":"#5b8e7d";c.beginPath();c.ellipse(x,y,74,24,0,0,7);c.fill();
  c.beginPath();c.moveTo(x-70,y);c.lineTo(x-112,y-24);c.lineTo(x-104,y+8);c.lineTo(x-112,y+26);c.closePath();c.fill();
  c.fillStyle="#fff";c.beginPath();c.arc(x+48,y-6,5,0,7);c.fill();
  c.fillStyle=night?"#ffd166":"#e63946";c.fillRect(x-16,y-34,32,12);}
 c.strokeStyle=night?"#aebfff":"#31556e";c.lineWidth=2.4;c.lineCap="round";
 for(let i=0;i<14;i++){const x=((i*149-g.camera.x*0.3+g.tick*0.8)%(W+120)+(W+120))%(W+120)-60,y=86+(i*41)%250,f=Math.sin(g.tick/6+i)*5;
  c.beginPath();c.moveTo(x-11,y+f);c.quadraticCurveTo(x-4,y-5,x,y);c.quadraticCurveTo(x+4,y-5,x+11,y+f);c.stroke();}
 // cloud sea
 c.fillStyle=night?"rgba(30,40,80,.85)":"rgba(255,255,255,.82)";
 for(let i=0;i<26;i++){const x=((i*173-g.camera.x*0.35)%(W+260)+(W+260))%(W+260)-130,y=H-58+(i*23)%64;
  c.beginPath();c.ellipse(x,y,95,26,0,0,7);c.ellipse(x+55,y+8,70,20,0,0,7);c.fill();}}
function gear(c,x,y,r,rot,color){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=color;
 for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.fillRect(r*0.72,-r*0.16,r*0.42,r*0.32);}
 c.beginPath();c.arc(0,0,r*0.82,0,7);c.fill();c.fillStyle="rgba(0,0,0,.28)";
 c.beginPath();c.arc(0,0,r*0.34,0,7);c.fill();c.restore();}
function island(c,x,y,r,color,night,seed){ // floating island: cliff cone + grass top
 const grd=c.createLinearGradient(x,y,x,y+r*1.5);grd.addColorStop(0,night?"#4a3b5e":"#9c6644");grd.addColorStop(1,night?"#241a38":"#5f4127");
 c.fillStyle=grd;c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y);c.lineTo(x+r*0.18,y+r*1.45);c.lineTo(x-r*0.1,y+r*1.6);c.lineTo(x-r*0.55,y+r*0.7);c.closePath();c.fill();
 c.fillStyle="rgba(255,255,255,.16)";c.beginPath();c.moveTo(x-r*0.5,y+6);c.lineTo(x-r*0.1,y+r*1.35);c.lineTo(x-r*0.42,y+r*0.55);c.closePath();c.fill();
 const top=c.createRadialGradient(x-r*0.3,y-r*0.25,10,x,y,r);top.addColorStop(0,night?"#2e6b4f":"#a7e08b");top.addColorStop(1,night?"#17402e":"#4e9a51");
 c.fillStyle=top;c.beginPath();c.ellipse(x,y,r,r*0.42,0,0,7);c.fill();
 c.strokeStyle=color;c.lineWidth=4;c.beginPath();c.ellipse(x,y,r,r*0.42,0,0,7);c.stroke();
 // waterfall spilling off the island rim into the cloud sea
 if(seed%2===0){c.fillStyle="rgba(120,220,255,.55)";c.fillRect(x+r*0.55,y+r*0.22,15,r*1.05);
  c.fillStyle="rgba(255,255,255,.65)";c.fillRect(x+r*0.55+4,y+r*0.22,4,r*1.05);}
 // stone path + flowers + lamps
 c.strokeStyle=night?"rgba(255,209,102,.5)":"rgba(222,184,135,.9)";c.lineWidth=13;c.lineCap="round";
 c.beginPath();c.moveTo(x-r*0.8,y+r*0.18);c.quadraticCurveTo(x,y-r*0.12,x+r*0.82,y+r*0.14);c.stroke();
 for(let i=0;i<26;i++){const a=seed*3+i*2.7,fx=x+Math.cos(a)*r*(0.25+(i%5)*0.13),fy=y+Math.sin(a)*r*0.3;
  c.fillStyle=["#ff8fab","#ffe66d","#ffffff","#c77dff"][i%4];c.beginPath();c.arc(fx,fy,3.4,0,7);c.fill();}
 for(let i=-2;i<=2;i++){const lx=x+i*r*0.36,ly=y+r*0.2;c.fillStyle="#3a2a5e";c.fillRect(lx-2,ly-24,4,24);
  c.fillStyle="#ffe66d";c.beginPath();c.arc(lx,ly-29,6,0,7);c.fill();
  if(night){c.fillStyle="rgba(255,230,109,.22)";c.beginPath();c.arc(lx,ly-29,24,0,7);c.fill();}}
 // trees + houses seeded
 for(let i=0;i<7;i++){const a=seed+i*2.4,tx=x+Math.cos(a)*r*0.68,ty=y+Math.sin(a)*r*0.26;
  c.fillStyle="#5f4127";c.fillRect(tx-2,ty-8,4,10);c.fillStyle=night?"#1d5c3f":"#2d8a4e";
  c.beginPath();c.arc(tx,ty-16,11+(i%3)*3,0,7);c.fill();}
 for(let i=0;i<3;i++){const hx=x-r*0.45+i*r*0.42,hy=y-r*0.08+((seed+i)%3)*9;
  c.fillStyle=night?"#3b2f55":"#fff1d6";c.fillRect(hx-13,hy-14,26,20);
  c.fillStyle=["#e63946","#4361ee","#ffb703"][(seed+i)%3];c.beginPath();c.moveTo(hx-17,hy-14);c.lineTo(hx,hy-30);c.lineTo(hx+17,hy-14);c.closePath();c.fill();
  c.fillStyle="#ffe66d";c.fillRect(hx-4,hy-8,8,8);}}
function landmarkArt(c,l,x,y,g){const n=g.night,t=g.tick/60;
 if(l.kind==="tower"||l.kind==="beacon"||l.kind==="light"){c.fillStyle=n?"#2b2d5c":"#e9ecef";c.fillRect(x-14,y-96,28,96);
  c.fillStyle=l.color;c.beginPath();c.moveTo(x-20,y-96);c.lineTo(x,y-132);c.lineTo(x+20,y-96);c.closePath();c.fill();
  c.fillStyle="#ffe66d";c.beginPath();c.arc(x,y-108,8,0,7);c.fill();
  if(n){c.fillStyle="rgba(255,230,109,.18)";c.beginPath();c.moveTo(x,y-108);c.lineTo(x+190,y-60);c.lineTo(x+190,y-150);c.closePath();c.fill();}}
 else if(l.kind==="falls"){c.fillStyle="rgba(72,202,228,.85)";c.fillRect(x-26,y-70,52,150);
  c.fillStyle="rgba(255,255,255,.75)";for(let i=0;i<5;i++)c.fillRect(x-22+i*10,y-60+((t*40+i*23)%120),4,26);
  c.fillStyle="rgba(255,255,255,.5)";c.beginPath();c.ellipse(x,y+86,58,15,0,0,7);c.fill();}
 else if(l.kind==="capital"||l.kind==="fort"||l.kind==="hall"){c.fillStyle=n?"#33275e":"#f8f3e3";c.fillRect(x-58,y-72,116,72);
  for(let i=-1;i<=1;i++){c.fillStyle=n?"#2b2d5c":"#e9ecef";c.fillRect(x+i*44-13,y-116,26,116);
   c.fillStyle=l.color;c.beginPath();c.moveTo(x+i*44-18,y-116);c.lineTo(x+i*44,y-150);c.lineTo(x+i*44+18,y-116);c.closePath();c.fill();}
  gear(c,x,y-58,26,t*0.5,"#ffb703");c.fillStyle="#ffe66d";for(let i=0;i<6;i++)c.fillRect(x-46+i*17,y-46,9,13);}
 else if(l.kind==="port"){c.fillStyle="#8d6e63";c.fillRect(x-80,y+6,160,10);
  for(let i=-1;i<=1;i+=2){const sx=x+i*52,sy=y-38+Math.sin(t+i)*4;c.fillStyle=i<0?"#e63946":"#4361ee";
   c.beginPath();c.ellipse(sx,sy,40,17,0,0,7);c.fill();c.fillStyle="#6d4c41";c.fillRect(sx-17,sy+12,34,13);
   c.fillStyle="#fff";c.fillRect(sx-2,sy-34,4,24);c.beginPath();c.moveTo(sx+2,sy-34);c.lineTo(sx+24,sy-10);c.lineTo(sx+2,sy-10);c.closePath();c.fill();}}
 else if(l.kind==="forge"||l.kind==="mill"){c.fillStyle=n?"#3a2a4e":"#ced4da";c.fillRect(x-42,y-58,84,58);
  c.fillStyle="#6c757d";c.fillRect(x+22,y-104,17,52);c.fillStyle="rgba(255,255,255,.65)";
  for(let i=0;i<4;i++){c.beginPath();c.arc(x+30+Math.sin(t+i)*7,y-112-i*17,10+i*4,0,7);c.fill();}
  gear(c,x-12,y-30,24,-t*0.8,"#ff8c42");c.fillStyle="#ff9770";c.fillRect(x-34,y-18,22,18);}
 else{gear(c,x,y-44,30,t*0.35,l.color);c.fillStyle=l.color;c.beginPath();c.arc(x,y-44,9,0,7);c.fill();
  c.fillStyle=n?"#2b2d5c":"#ffffff";c.fillRect(x-30,y-16,60,16);}}
export function drawWorld(c,W,H,g){drawSky(c,W,H,g);const cam=g.camera;
 const sx=x=>x-cam.x+W/2,sy=y=>y-cam.y+H/2;
 // bridges between neighbouring landmarks
 c.strokeStyle=g.night?"rgba(255,209,102,.55)":"rgba(141,110,99,.8)";c.lineWidth=7;c.setLineDash([16,9]);
 for(let i=0;i<LANDMARKS.length-1;i++){const a=LANDMARKS[i],b=LANDMARKS[i+1];
  if(Math.hypot(a.x-b.x,a.y-b.y)<950){c.beginPath();c.moveTo(sx(a.x),sy(a.y));c.lineTo(sx(b.x),sy(b.y));c.stroke();}}
 c.setLineDash([]);
 // golden quest route with waypoint chevrons
 const t=questTarget(g),p=g.player;
 c.strokeStyle="#ffd60a";c.lineWidth=6;c.setLineDash([22,14]);c.lineDashOffset=-g.tick*1.6;
 c.beginPath();c.moveTo(sx(p.x),sy(p.y));
 c.quadraticCurveTo(sx((p.x+t.x)/2),sy(Math.min(p.y,t.y)-190),sx(t.x),sy(t.y));c.stroke();c.setLineDash([]);
 c.fillStyle="#ffd60a";c.beginPath();c.arc(sx(t.x),sy(t.y)-165+Math.sin(g.tick/9)*7,15,0,7);c.fill();
 c.fillStyle="#7f4f00";c.font="bold 19px system-ui";c.textAlign="center";c.fillText("!",sx(t.x),sy(t.y)-158+Math.sin(g.tick/9)*7);
 // islands sorted by y
 const vis=LANDMARKS.filter(l=>Math.abs(sx(l.x))<W/2+340&&Math.abs(sy(l.y))<H/2+360).sort((a,b)=>a.y-b.y);
 for(const l of vis){island(c,sx(l.x),sy(l.y),l.r,l.color,g.night,l.id);landmarkArt(c,l,sx(l.x),sy(l.y),g);}
 // collectibles sparkle
 for(const col of g.collectibles){if(col.taken)continue;const x=sx(col.x),y=sy(col.y);
  if(x<-30||x>W+30||y<-30||y>H+30)continue;const s=7+Math.sin(g.tick/7+col.id)*2.5;
  c.fillStyle=col.color;c.save();c.translate(x,y);c.rotate(g.tick/28+col.id);
  c.fillRect(-s,-2.4,s*2,4.8);c.fillRect(-2.4,-s,4.8,s*2);c.restore();}
 // NPCs
 for(const n of NPCS){const x=sx(n.x),y=sy(n.y);if(x<-60||x>W+60||y<-80||y>H+60)continue;
  drawPerson(c,x,y,n.color,1,g.tick+n.id*7);
  if(Math.hypot(n.x-p.x,n.y-p.y)>560)continue;
  c.font="bold 12px system-ui";c.textAlign="center";c.fillStyle="rgba(10,16,38,.78)";
  const w=c.measureText(n.name).width+14;rr(c,x-w/2,y-66,w,19,9);c.fill();
  c.fillStyle="#fff";c.fillText(n.name,x,y-52);}
 // landmark labels (many, readable)
 c.textAlign="center";
 for(const l of vis){const x=sx(l.x),y=sy(l.y)-l.r*0.42-24;c.font="bold 15px system-ui";
  const w=c.measureText(l.name).width+22;c.fillStyle="rgba(9,14,34,.82)";rr(c,x-w/2,y-19,w,26,13);c.fill();
  c.strokeStyle=l.color;c.lineWidth=2;rr(c,x-w/2,y-19,w,26,13);c.stroke();
  c.fillStyle="#fff";c.fillText(l.name,x,y); }
 drawMount(c,sx(p.x)+118,sy(p.y)-6,g);
 drawPerson(c,sx(p.x),sy(p.y),"#e63946",1.35,g.tick,true);
 c.font="bold 14px system-ui";c.fillStyle="rgba(9,14,34,.85)";rr(c,sx(p.x)-78,sy(p.y)-96,156,24,12);c.fill();c.strokeStyle="#ffd60a";c.lineWidth=2;rr(c,sx(p.x)-78,sy(p.y)-96,156,24,12);c.stroke();
 c.fillStyle="#ffe66d";c.fillText("YOU - Lv 7 Skyrider",sx(p.x),sy(p.y)-80);
 if(g.speech)drawSpeech(c,W,H,g);}
export function drawPerson(c,x,y,color,scale=1,tick=0,hero=false){c.save();c.translate(x,y);c.scale(scale,scale);
 const bob=Math.sin(tick/8)*2;c.fillStyle="rgba(0,0,0,.25)";c.beginPath();c.ellipse(0,24,17,6,0,0,7);c.fill();
 c.strokeStyle="#26324f";c.lineWidth=6;c.lineCap="round";
 c.beginPath();c.moveTo(0,6+bob);c.lineTo(-9,23);c.moveTo(0,6+bob);c.lineTo(10,23);c.stroke();
 c.fillStyle=color;rr(c,-12,-18+bob,24,28,9);c.fill();
 c.strokeStyle=color;c.lineWidth=6;c.beginPath();c.moveTo(-11,-8+bob);c.lineTo(-20,6+bob);c.moveTo(11,-8+bob);c.lineTo(20,2+bob);c.stroke();
 c.fillStyle="#ffd6b3";c.beginPath();c.arc(0,-28+bob,12,0,7);c.fill();
 c.fillStyle=hero?"#ffb703":"#3a2a5e";c.beginPath();c.arc(0,-33+bob,12,Math.PI,0);c.fill();
 if(hero){c.fillStyle="#ffd60a";for(let i=-1;i<=1;i++)c.fillRect(i*8-2,-50+bob,4,9);
  c.strokeStyle="#c0c8d8";c.lineWidth=4;c.beginPath();c.moveTo(20,2+bob);c.lineTo(34,-16+bob);c.stroke();}
 c.fillStyle="#222";c.fillRect(-5,-29+bob,3,3);c.fillRect(3,-29+bob,3,3);c.restore();}
function drawMount(c,x,y,g){const r=currentRide(g),t=g.tick/10;c.save();c.translate(x,y+Math.sin(t)*4);
 c.fillStyle="rgba(0,0,0,.22)";c.beginPath();c.ellipse(0,42,62,12,0,0,7);c.fill();
 // airship / drake / gear-horse hybrid silhouette tinted by ride
 c.fillStyle=r.color;c.beginPath();c.ellipse(0,-26,66,27,0,0,7);c.fill();
 c.fillStyle="rgba(255,255,255,.85)";c.beginPath();c.ellipse(-18,-36,34,12,-.25,0,7);c.fill();
 c.fillStyle="#6d4c41";rr(c,-34,2,68,24,8);c.fill();c.strokeStyle="#4e342e";c.lineWidth=3;
 c.beginPath();c.moveTo(-42,-8);c.lineTo(-30,4);c.moveTo(42,-8);c.lineTo(30,4);c.stroke();
 gear(c,44,-24,17,g.tick/22,"#ffb703");gear(c,-48,-20,12,-g.tick/18,"#e07a5f");
 c.fillStyle="#fff";c.beginPath();c.moveTo(-62,-26);c.lineTo(-92,-46);c.lineTo(-86,-12);c.closePath();c.fill();
 c.fillStyle="#e63946";c.fillRect(-92,-46,26,9);
 c.font="bold 13px system-ui";c.textAlign="center";c.fillStyle="rgba(9,14,34,.86)";
 const w=c.measureText(r.name).width+18;rr(c,-w/2,32,w,21,10);c.fill();c.fillStyle="#ffe66d";c.fillText(r.name,0,47);c.restore();}
function drawSpeech(c,W,H,g){const n=g.speech.npc;c.fillStyle="rgba(255,255,255,.96)";
 rr(c,W/2-330,H-168,660,86,18);c.fill();c.strokeStyle="#ffb703";c.lineWidth=4;rr(c,W/2-330,H-168,660,86,18);c.stroke();
 c.beginPath();c.moveTo(W/2-40,H-82);c.lineTo(W/2-12,H-52);c.lineTo(W/2+22,H-82);c.closePath();c.fill();
 c.fillStyle="#14213d";c.textAlign="left";c.font="bold 18px system-ui";c.fillText(`${n.name} — ${n.role}`,W/2-306,H-138);
 c.font="16px system-ui";wrap(c,g.speech.text,W/2-306,H-112,612,21);}
export function wrap(c,text,x,y,maxW,lh){const words=text.split(" ");let line="",yy=y;
 for(const w of words){if(c.measureText(line+w).width>maxW){c.fillText(line,x,yy);line="";yy+=lh;}line+=w+" ";}
 c.fillText(line,x,yy);return yy;}
export { rr, gear };
