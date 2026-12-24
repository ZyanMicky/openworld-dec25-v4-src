// 28-task routable quest chain: every step targets a real landmark, in order.
import { LANDMARKS, routeDistance } from "./world-data.js";
const Q=[["Awaken the Crown Gear",0,"Turn the master key beneath Crownspire"],["Report to the Foundry",1,"Carry the gear-heart to Gearheart"],
["Sail the Aurora Docks",2,"Board a skyship at Aurora Dockyards"],["Harvest Ring Wheat",3,"Gather sky-wheat in Verdant Ring"],
["Chart the Obsidian Stars",4,"Align the observatory telescope"],["Bless the Tidefall",5,"Ring the cascade bell"],
["Trade at Brasswind",6,"Sell 3 cogs in Brasswind Market"],["Tame an Emberwing",7,"Earn trust at Emberwing Roost"],
["Crack the Frostgear Vault",8,"Melt the vault seal with sun-salt"],["Stoke Sunforge",9,"Raise Sunforge Terrace heat"],
["Gather Moonpetals",10,"Pick 7 moonpetals at dusk"],["Ground the Stormcoil",11,"Discharge Stormcoil Spire"],
["Ride the Canyon Lift",12,"Descend Copper Canyon Lift"],["Silence the Pines",13,"Find the whispering hollow"],
["Sing the Crystal Choir",14,"Tune the choir crystals"],["Cross Sandglass Dunes",15,"Beat the hourglass storm"],
["Defend Ironroot",16,"Hold Ironroot Bastion gate"],["Launch Mistral Balloons",17,"Release the dawn balloons"],
["Dive Glimmer Reef",18,"Recover the glimmer pearl"],["Guide Dragonflies",19,"Guide the marsh dragonflies by bell"],
["Strike Clocktower Prime",20,"Ring Prime at noon"],["Race the Ruby Rail",21,"Win the junction sprint"],
["Cross Sapphire Skybridge",22,"Walk the skybridge in wind"],["Save the Amber Apiary",23,"Calm the amber bees"],
["Seal Voidglass Ruins",24,"Close the voidglass rift"],["Light Pearl Harbor",25,"Ignite Pearl Harbor Light"],
["Escape Thornwall Maze",26,"Find the maze heart"],["Crown the Sky-Kingdom",0,"Return to Crownspire for coronation"]];
export const QUESTS=Q.map((q,i)=>({id:i,title:q[0],target:q[1],objective:q[2],
  reward:40+i*15, xp:25+i*10, giver:`Quest ${i+1} of ${Q.length}`}));
export function questRoute(fromIndex=0){let total=0,prev=LANDMARKS[QUESTS[fromIndex].target];
  for(let i=fromIndex+1;i<QUESTS.length;i++){const cur=LANDMARKS[QUESTS[i].target];total+=routeDistance(prev,cur);prev=cur;}return total;}
export function questAt(i){return QUESTS[Math.min(i,QUESTS.length-1)];}
