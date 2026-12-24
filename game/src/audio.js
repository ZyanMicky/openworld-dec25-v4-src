// Tiny WebAudio chimes: no assets, no network.
let ctx=null;
export function chime(freq=660){try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
 const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=freq;
 g.gain.setValueAtTime(0.08,ctx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.35);
 o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+0.36);}catch(e){/* audio is optional */}}
export function questFanfare(){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>chime(f),i*110));}
