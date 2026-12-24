// Aerion entry: canvas loop, staged screenshot scenes (?shot=cover|map|night|ride).
import { createGame, stepGame, interact, cycleRide, toggleMap, toggleNight } from "./engine.js";
import { drawWorld } from "./render-world.js";
import { drawHud } from "./render-hud.js";
import { bindInput } from "./input.js";
import { chime, questFanfare } from "./audio.js";
import { runSelfTests } from "./selftest.js";
const canvas=document.getElementById("game"),ctx=canvas.getContext("2d");
const W=1280,H=720;canvas.width=W;canvas.height=H;
const game=createGame();const params=new URLSearchParams(location.search);
function stage(shot){game.started=true;game.frozen=true;
 if(shot==="cover"){game.player.x=2380;game.player.y=1720;game.camera={x:2420,y:1580};
  game.rideIndex=1;game.mounted=true;game.questIndex=2;interact(game);
  game.toast="Quest updated: Sail the Aurora Docks — follow the golden route!";}
 if(shot==="map"){game.mapOpen=true;game.player.x=2520;game.player.y=1760;game.camera={x:2600,y:1620};}
 if(shot==="night"){game.night=true;game.time=0.86;game.player.x=3120;game.player.y=1620;
  game.camera={x:3250,y:1650};game.rideIndex=2;game.mounted=true;interact(game);
  game.toast="Night falls — beacon, foundry and crystal lights guide the route.";}
 if(shot==="ride"){game.player.x=1600;game.player.y=2600;game.camera={x:1850,y:2560};
  game.rideIndex=5;game.mounted=true;game.questIndex=19;interact(game);
  game.toast="Glimmer Reef Skiff — sails reef & lake, grounded on sand (terrain rule).";}
 if(shot==="menu"){game.started=false;game.camera={x:2600,y:1620};}}
const shot=params.get("shot");if(shot)stage(shot);
if(params.get("selftest")){const r=runSelfTests();document.title=`SELFTEST ${r.passed}/${r.total}`;
 game.toast=`Selftest ${r.passed}/${r.total} PASS`;}
bindInput(game,{start:()=>{if(!game.started){game.started=true;chime(784);}},
 interact:()=>{interact(game);chime(660);},ride:()=>{cycleRide(game);chime(523);},
 map:()=>toggleMap(game),night:()=>toggleNight(game)});
let last=performance.now();
function frame(now){const dt=Math.min(0.05,(now-last)/1000);last=now;
 if(game.started&&!game.mapOpen&&!game.frozen)stepGame(game,dt);else game.tick++;
 drawWorld(ctx,W,H,game);drawHud(ctx,W,H,game);
 document.getElementById("status").textContent=
  `Aerion: quest ${game.questIndex+1}/28, discovered ${game.discovered}/42, collected ${game.collected}/216`;
 requestAnimationFrame(frame);}
requestAnimationFrame(frame);
window.__aerion={game,runSelfTests,questFanfare};
