// 48 named NPCs with roles, homes at landmarks, and spoken lines.
import { LANDMARKS } from "./world-data.js";
const N=[["Queen Seraphine Cogwright","Sky-Queen"],["Master Tinker Bram","Gearwright"],["Captain Liora Vane","Skyship Captain"],
["Farmer Odessa Ring","Wheat Keeper"],["Astronomer Pell","Star Charter"],["Sister Maris Tide","Cascade Priest"],
["Merchant Zafira Brass","Cog Trader"],["Rook Emberlyn","Drake Tamer"],["Warden Ilya Frost","Vault Warden"],
["Smith Solana Pyre","Sunforger"],["Gardener Nocturne","Moonpetal Tender"],["Engineer Volta Storm","Coil Engineer"],
["Liftmaster Corin Copper","Canyon Lift"],["Ranger Sylva Pine","Pine Ranger"],["Choirist Crystal Ana","Crystal Singer"],
["Nomad Sahra Glass","Dune Guide"],["Marshal Ironroot Hale","Bastion Marshal"],["Balloonist Mistral Faye","Balloon Pilot"],
["Diver Glimmer Nia","Pearl Diver"],["Marshlight Tomo","Dragonfly Keeper"],["Clockkeeper Prime Orin","Timekeeper"],
["Conductor Ruby Rill","Rail Conductor"],["Bridgewarden Sapphira","Skybridge Warden"],["Beekeeper Amber June","Apiarist"],
["Voidwalker Nyx","Ruin Sealer"],["Harborlight Pearl","Lighthouse Keeper"],["Maze Gardener Thorn","Hedge Warden"],
["Anvil Saint Ferran","Starforger"],["Miller Chorus Wren","Windmill Miller"],["Echo Hermit Cav","Cave Hermit"],
["Prism Keeper Iris","Falls Keeper"],["Menagerie Keeper Gilda","Beast Keeper"],["Caldera Shaman Asha","Fire Shaman"],
["Lake Singer Lulla","Lullaby Singer"],["Sawyer Gearwood Bramson","Sawmiller"],["Librarian Celeste","Sky Librarian"],
["Racer Onyx Vex","Circuit Champion"],["Orchardist Bloomtide Rose","Orchard Keeper"],["Anchorite Thundera","Storm Anchor"],
["Beacon Dawnbreaker Sol","Dawn Warden"],["Aqueduct Engineer Serpa","Coil Engineer"],["Cliffwatcher Kingfisher Kai","Cliff Scout"],
["Cartographer Atlas-Free Mira","Mapmaker"],["Alchemist Cogsworth Pip","Potion Brewer"],["Bard Windsong Elian","Sky Bard"],
["Healer Verdant Mae","Herb Healer"],["Scout Compass Rue","Route Scout"],["Archivist Tick-Tock Tam","Chronicle Keeper"]];
const LINES=["The gears turn kinder when you help a neighbour.","Follow the golden route — it never lies, only winds.",
"Have you seen the sky-whales over the reef at dawn?","Every island here was lifted by a promise kept.",
"Mind the wind on the skybridge, traveller.","The Crown Gear slows when quests go undone. Hurry!",
"Collect sky-shards; the foundry pays well for them.","A mount that trusts you crosses any terrain it loves."];
export const NPCS=N.map((n,i)=>{const home=LANDMARKS[i%LANDMARKS.length];
 return{id:i,name:n[0],role:n[1],home:home.id,x:home.x+((i*53)%160)-80,y:home.y+((i*71)%140)-70,
  color:["#ffd166","#4cc9f0","#ef476f","#80ed99","#b388ff","#ffb703"][i%6],
  line:`${LINES[i%LINES.length]} — ${n[0]}, ${n[1]} of ${home.name}.`};});
export function npcsAt(landmarkId){return NPCS.filter(n=>n.home===landmarkId);}
