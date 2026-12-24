// 14 terrain rides/mounts, each with a real terrain rule enforced by canRideOn().
const R=[["Brass Gear-Horse","meadow",1.7,"Gallops on meadows, balks at reef water"],
["Aurora Skyship","sky",2.6,"Flies anywhere above the cloud sea"],["Emberwing Drake","sky",2.3,"Thermals over caldera and roost"],
["Copper Canyon Glider","canyon",2.0,"Needs canyon updrafts to stay aloft"],["Mistral Balloon","sky",1.5,"Slow, ignores terrain, drifts with wind"],
["Glimmer Reef Skiff","water",1.9,"Sails reef and lake, grounded on sand"],["Sandglass Dune-Sled","sand",2.1,"Fast on dunes, sinks in marsh"],
["Frostgear Ice-Runner","frost",2.0,"Skates frost vault ice, melts near ember"],["Ruby Rail Cart","rail",2.8,"Only on rail lines between junctions"],
["Ironroot War-Boar","forest",1.6,"Smashes thorn and pine undergrowth"],["Dragonfly Skimmer","marsh",1.8,"Hovers marsh and shallows"],
["Stormcoil Kite-Wing","storm",2.4,"Rides storm winds near spires"],["Pearl Harbor Ferry","water",1.7,"Harbor routes between ports"],
["Onyx Circuit Racer","race",3.0,"Blistering on circuit, poor off-road"]];
export const RIDES=R.map((r,i)=>({id:i,name:r[0],terrain:r[1],speed:r[2],rule:r[3],color:["#ffb703","#4cc9f0","#ef476f","#e07a5f","#ffd6a5","#06d6a0","#e9c46a","#caf0f8","#e63946","#6c757d","#95d5b2","#90e0ef","#f1fa8c","#343a40"][i]}));
const COMPAT={sky:["sky","meadow","canyon","storm","frost","sand","water","forest","marsh","race","rail"],
 meadow:["meadow","forest"],canyon:["canyon","sky"],water:["water","marsh"],sand:["sand","meadow"],
 frost:["frost","meadow"],rail:["rail"],forest:["forest","meadow","marsh"],marsh:["marsh","water"],
 storm:["storm","sky","canyon"],race:["race","meadow"]};
export function canRideOn(ride,terrain){return (COMPAT[ride.terrain]||[]).includes(terrain);}
export function terrainAtBiome(biome){return {"sky-meadow":"meadow","brass-city":"meadow","pine-isle":"forest",
 "crystal-reef":"water","sandglass":"sand","frost-vault":"frost","ember-caldera":"canyon","mist-marsh":"marsh"}[biome]||"meadow";}
