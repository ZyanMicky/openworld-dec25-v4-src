// Keyboard + mouse input: WASD/arrows move, E talk, R mount, M map, N night, Enter start.
export function bindInput(game,hooks){const map={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",
 ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ShiftLeft:"shift",ShiftRight:"shift"};
 addEventListener("keydown",e=>{if(map[e.code]){game.keys[map[e.code]]=true;e.preventDefault();}
  if(e.code==="Enter"||e.code==="Space")hooks.start();
  if(e.code==="KeyE")hooks.interact();if(e.code==="KeyR")hooks.ride();
  if(e.code==="KeyM")hooks.map();if(e.code==="KeyN")hooks.night();});
 addEventListener("keyup",e=>{if(map[e.code])game.keys[map[e.code]]=false;});
 addEventListener("pointerdown",()=>hooks.start());}
