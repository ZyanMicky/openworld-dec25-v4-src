// Aerion world data: 42 labeled clockwork sky-island landmarks on a 5200x3400 map.
export const WORLD = { w: 5200, h: 3400, name: "Aerion Clockwork Sky-Kingdom" };
const L = [
["Crownspire Citadel","capital",2600,1650,"#ffd166","crown"],["Gearheart Foundry","forge",3050,1500,"#ff8c42","gear"],
["Aurora Dockyards","port",2050,1850,"#4cc9f0","ship"],["Verdant Ring Farms","farm",2350,1250,"#80ed99","leaf"],
["Obsidian Observatory","tower",3350,1050,"#b388ff","star"],["Tidefall Cascades","falls",1750,1350,"#48cae4","drop"],
["Brasswind Market","market",2750,1950,"#ffb703","coin"],["Emberwing Roost","roost",3600,1750,"#ef476f","wing"],
["Frostgear Vault","vault",3900,850,"#caf0f8","snow"],["Sunforge Terrace","forge",1500,2050,"#f4a261","sun"],
["Moonpetal Gardens","garden",2150,950,"#ffafcc","flower"],["Stormcoil Spire","tower",4200,1450,"#90e0ef","bolt"],
["Copper Canyon Lift","lift",1250,1650,"#e07a5f","lift"],["Whispering Pines","forest",950,1050,"#40916c","pine"],
["Crystal Choir Hall","hall",3200,2150,"#a2d2ff","gem"],["Sandglass Dunes","desert",4450,2150,"#e9c46a","hour"],
["Ironroot Bastion","fort",1050,2450,"#adb5bd","shield"],["Mistral Balloon Port","port",4650,1150,"#ffd6a5","balloon"],
["Glimmer Reef Shallows","reef",1650,2650,"#06d6a0","coral"],["Dragonfly Marsh","marsh",2450,2550,"#95d5b2","fly"],
["Clocktower Prime","tower",2600,1450,"#ffe66d","clock"],["Ruby Rail Junction","rail",3450,2450,"#e63946","rail"],
["Sapphire Skybridge","bridge",2950,850,"#4361ee","bridge"],["Amber Apiary","farm",1850,750,"#ffb703","bee"],
["Voidglass Ruins","ruin",4550,2850,"#7209b7","void"],["Pearl Harbor Light","port",750,1850,"#f1fa8c","light"],
["Thornwall Hedge Maze","maze",1350,2950,"#2d6a4f","thorn"],["Starforge Anvil","forge",4050,2550,"#ff9770","anvil"],
["Windmill Chorus","farm",2250,2950,"#fefae0","mill"],["Echo Cavern Mouth","cave",850,650,"#6c757d","echo"],
["Prism Falls Gate","falls",3750,650,"#80ffdb","prism"],["Gilded Menagerie","zoo",2950,2750,"#ffd60a","paw"],
["Ashen Caldera Rim","volcano",4750,650,"#d00000","fire"],["Lullaby Lake","lake",1950,2250,"#90e0ef","wave"],
["Gearwood Sawmill","mill",1550,1150,"#bc6c25","saw"],["Celestial Library","hall",3550,1250,"#cdb4db","book"],
["Onyx Racing Circuit","race",4250,1850,"#343a40","flag"],["Bloomtide Orchard","garden",1150,2150,"#ff8fab","bloom"],
["Thunderhead Anchor","anchor",4850,1650,"#4895ef","anchor"],["Dawnbreaker Beacon","beacon",650,1250,"#ffea00","dawn"],
["Serpent Coil Aqueduct","water",2650,650,"#00b4d8","coil"],["Kingfisher Cliffs","cliff",550,2650,"#0096c7","bird"]];
export const LANDMARKS = L.map((a,i)=>({id:i,name:a[0],kind:a[1],x:a[2],y:a[3],color:a[4],icon:a[5],
  r:120+((i*37)%90), discovered:i<9, desc:`${a[0]} — ${a[1]} of Aerion, reachable by bridge, rail, balloon or wing.`}));
export const BIOMES = ["sky-meadow","brass-city","pine-isle","crystal-reef","sandglass","frost-vault","ember-caldera","mist-marsh"];
export function biomeAt(x,y){const i=Math.abs(Math.floor(x/900)+Math.floor(y/800)*3)%BIOMES.length;return BIOMES[i];}
export function nearestLandmark(x,y){let b=LANDMARKS[0],d=1e18;for(const l of LANDMARKS){const q=(l.x-x)**2+(l.y-y)**2;if(q<d){d=q;b=l;}}return{landmark:b,dist:Math.sqrt(d)};}
export function routeDistance(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
