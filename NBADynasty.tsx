import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────────
   CONSTANTS & DATA
───────────────────────────────────────────────────────────────────*/
const RARITY_CONFIG = {
  "Diamond": { color:"#00CFFF", glow:"rgba(0,207,255,0.6)",  bg:"linear-gradient(135deg,#001a2e,#003a5c)", rank:6 },
  "Legend":  { color:"#FFD700", glow:"rgba(255,215,0,0.6)",  bg:"linear-gradient(135deg,#1a1200,#3d2d00)", rank:5 },
  "Elite":   { color:"#C77DFF", glow:"rgba(199,125,255,0.5)",bg:"linear-gradient(135deg,#120020,#280040)", rank:4 },
  "Gold":    { color:"#FF8C42", glow:"rgba(255,140,66,0.4)", bg:"linear-gradient(135deg,#1a0a00,#3d1800)", rank:3 },
  "Silver":  { color:"#9DB4C0", glow:"rgba(157,180,192,0.4)",bg:"linear-gradient(135deg,#0d1520,#1a2535)", rank:2 },
  "Bronze":  { color:"#CD7F32", glow:"rgba(205,127,50,0.4)", bg:"linear-gradient(135deg,#1a0e00,#2a1800)", rank:1 },
};

const ABILITIES = {
  "Clutch Gene":      { emoji:"💎", desc:"OVR+5 in 4th quarter", color:"#FFD700" },
  "Pure Shooter":     { emoji:"🎯", desc:"+15% three-point chance", color:"#00CFFF" },
  "Lockdown":         { emoji:"🔒", desc:"Reduces opp scoring 8%", color:"#FF4D4D" },
  "Glass Cleaner":    { emoji:"🪟", desc:"Opp gets fewer possessions", color:"#7B8FA1" },
  "Playmaker":        { emoji:"🎪", desc:"Teammates get OVR+2", color:"#C77DFF" },
  "Posterizer":       { emoji:"👊", desc:"Big dunks trigger coin burst", color:"#FF8C42" },
  "Mid-Range Maestro":{ emoji:"🎻", desc:"+12% mid-range makes", color:"#FFB347" },
  "Interior Beast":   { emoji:"🦍", desc:"+10% scoring near basket", color:"#FF6B6B" },
  "Ball Hawk":        { emoji:"🦅", desc:"+20% steal/block chance", color:"#4ECDC4" },
  "Floor General":    { emoji:"📋", desc:"Team OVR+3 if starting", color:"#95E1D3" },
  "Unstoppable":      { emoji:"⚡", desc:"On fire — OVR+8 when hot", color:"#FF6B00" },
  "GOAT Mode":        { emoji:"🐐", desc:"OVR+10, all stats boosted", color:"#FF00FF" },
};

const PLAYERS = [
  // ── DIAMOND TIER (top of tops)
  { id:1,  name:"Michael Jordan",    era:"90s",   pos:"SG", ovr:99, pts:30.1, reb:6.2,  ast:5.3,  stl:2.3, blk:0.8, team:"Bulls",    cost:8000, rarity:"Diamond",  col1:"#CC0000", col2:"#000000", abilities:["GOAT Mode","Clutch Gene","Ball Hawk"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"bald",build:"athletic"} },
  { id:2,  name:"LeBron James",      era:"2010s", pos:"SF", ovr:98, pts:27.1, reb:7.4,  ast:7.4,  stl:1.6, blk:0.9, team:"Lakers",   cost:7500, rarity:"Legend",  col1:"#552583", col2:"#FDB927", abilities:["Floor General","Clutch Gene","Playmaker"] , sprite:{skin:"brown",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:3,  name:"Kareem Abdul-Jabbar",era:"70s",  pos:"C",  ovr:98, pts:24.6, reb:11.2, ast:3.6,  stl:0.9, blk:2.6, team:"Lakers",   cost:7000, rarity:"Legend",  col1:"#552583", col2:"#FDB927", abilities:["Interior Beast","Glass Cleaner","GOAT Mode"] , sprite:{skin:"brown",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:4,  name:"Magic Johnson",     era:"80s",   pos:"PG", ovr:97, pts:19.5, reb:7.2,  ast:11.2, stl:1.9, blk:0.4, team:"Lakers",   cost:7000, rarity:"Legend",  col1:"#552583", col2:"#FDB927", abilities:["Floor General","Playmaker","Clutch Gene"] , sprite:{skin:"brown",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:5,  name:"Wilt Chamberlain",  era:"60s",   pos:"C",  ovr:99, pts:30.1, reb:22.9, ast:4.4,  stl:0.0, blk:0.0, team:"Lakers",   cost:8000, rarity:"Diamond",  col1:"#552583", col2:"#FDB927", abilities:["GOAT Mode","Interior Beast","Glass Cleaner"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:6,  name:"Bill Russell",      era:"60s",   pos:"C",  ovr:96, pts:15.1, reb:22.5, ast:4.3,  stl:0.0, blk:0.0, team:"Celtics",  cost:6500, rarity:"Elite",  col1:"#007A33", col2:"#FFFFFF", abilities:["Lockdown","Glass Cleaner","Floor General"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:7,  name:"Larry Bird",        era:"80s",   pos:"SF", ovr:96, pts:24.3, reb:10.0, ast:6.3,  stl:1.7, blk:0.8, team:"Celtics",  cost:6500, rarity:"Elite",  col1:"#007A33", col2:"#FFFFFF", abilities:["Clutch Gene","Pure Shooter","Mid-Range Maestro"] , sprite:{skin:"light",hair:"#f0e0b0",hairStyle:"short",build:"tall"} },
  { id:8,  name:"Kobe Bryant",       era:"2000s", pos:"SG", ovr:96, pts:25.0, reb:5.2,  ast:4.7,  stl:1.4, blk:0.5, team:"Lakers",   cost:6500, rarity:"Elite",  col1:"#552583", col2:"#FDB927", abilities:["Clutch Gene","Mid-Range Maestro","Unstoppable"] , sprite:{skin:"brown",hair:"#0a0a0a",hairStyle:"bald",build:"athletic"} },
  { id:9,  name:"Shaquille ONeal",   era:"2000s", pos:"C",  ovr:97, pts:23.7, reb:10.9, ast:2.5,  stl:0.6, blk:2.3, team:"Lakers",   cost:7000, rarity:"Legend",  col1:"#552583", col2:"#FDB927", abilities:["Interior Beast","Posterizer","GOAT Mode"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"bald",build:"tall"} },
  { id:10, name:"Tim Duncan",        era:"2000s", pos:"PF", ovr:96, pts:19.0, reb:10.8, ast:3.0,  stl:0.7, blk:2.2, team:"Spurs",    cost:6500, rarity:"Elite",  col1:"#C4CED4", col2:"#000000", abilities:["Floor General","Interior Beast","Lockdown"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"tall"} },

  // ── LEGEND TIER
  { id:11, name:"Oscar Robertson",   era:"60s",   pos:"PG", ovr:95, pts:25.7, reb:7.5,  ast:9.5,  stl:0.0, blk:0.0, team:"Royals",   cost:5000, rarity:"Elite",   col1:"#002B5C", col2:"#E03A3E", abilities:["Floor General","Playmaker"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:12, name:"Jerry West",        era:"60s",   pos:"SG", ovr:93, pts:27.0, reb:5.8,  ast:6.7,  stl:0.0, blk:0.0, team:"Lakers",   cost:4500, rarity:"Elite",   col1:"#552583", col2:"#FDB927", abilities:["Clutch Gene","Pure Shooter"] , sprite:{skin:"light",hair:"#2a1a0a",hairStyle:"short",build:"athletic"} },
  { id:13, name:"Julius Erving",     era:"70s",   pos:"SF", ovr:93, pts:24.2, reb:8.5,  ast:4.2,  stl:2.1, blk:1.7, team:"76ers",    cost:4500, rarity:"Elite",   col1:"#006BB6", col2:"#ED174C", abilities:["Posterizer","Unstoppable"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"afro",build:"athletic"} },
  { id:14, name:"Hakeem Olajuwon",   era:"90s",   pos:"C",  ovr:96, pts:21.8, reb:11.1, ast:2.5,  stl:1.7, blk:3.1, team:"Rockets",  cost:5500, rarity:"Elite",   col1:"#CE1141", col2:"#C4CED4", abilities:["Ball Hawk","Interior Beast","Lockdown"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:15, name:"Nikola Jokic",      era:"2020s", pos:"C",  ovr:97, pts:26.4, reb:12.4, ast:8.4,  stl:1.4, blk:0.7, team:"Nuggets",  cost:6000, rarity:"Legend",   col1:"#0E2240", col2:"#FEC524", abilities:["Playmaker","Floor General","Interior Beast"] , sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"stocky"} },
  { id:16, name:"Stephen Curry",     era:"2010s", pos:"PG", ovr:96, pts:24.3, reb:4.5,  ast:6.3,  stl:1.6, blk:0.2, team:"Warriors", cost:5500, rarity:"Elite",   col1:"#1D428A", col2:"#FFC72C", abilities:["Pure Shooter","Unstoppable","Clutch Gene"] , sprite:{skin:"medium",hair:"#3a2a0a",hairStyle:"short",build:"slim"} },
  { id:17, name:"Kevin Durant",      era:"2010s", pos:"SF", ovr:96, pts:27.1, reb:7.0,  ast:4.3,  stl:1.1, blk:1.1, team:"Warriors", cost:5500, rarity:"Elite",   col1:"#1D428A", col2:"#FFC72C", abilities:["Mid-Range Maestro","Unstoppable","Pure Shooter"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:18, name:"Giannis A.",        era:"2010s", pos:"PF", ovr:97, pts:27.1, reb:11.1, ast:5.9,  stl:1.2, blk:1.4, team:"Bucks",    cost:6000, rarity:"Legend",   col1:"#00471B", col2:"#EEE1C6", abilities:["Posterizer","Unstoppable","Floor General"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:19, name:"Luka Doncic",       era:"2020s", pos:"PG", ovr:96, pts:28.4, reb:8.6,  ast:8.7,  stl:1.4, blk:0.5, team:"Mavericks",cost:5500, rarity:"Elite",   col1:"#00538C", col2:"#B8C4CA", abilities:["Clutch Gene","Playmaker","Mid-Range Maestro"] , sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"athletic"} },
  { id:20, name:"Karl Malone",       era:"90s",   pos:"PF", ovr:94, pts:25.0, reb:10.1, ast:3.6,  stl:1.4, blk:0.9, team:"Jazz",     cost:4800, rarity:"Elite",   col1:"#002B5C", col2:"#F9A01B", abilities:["Interior Beast","Unstoppable"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"stocky"} },
  { id:21, name:"Charles Barkley",   era:"90s",   pos:"PF", ovr:93, pts:22.1, reb:11.7, ast:3.9,  stl:1.5, blk:0.8, team:"Suns",     cost:4500, rarity:"Elite",   col1:"#1D1160", col2:"#E56020", abilities:["Glass Cleaner","Posterizer"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"stocky"} },
  { id:22, name:"David Robinson",    era:"90s",   pos:"C",  ovr:93, pts:21.1, reb:10.6, ast:2.5,  stl:1.3, blk:3.0, team:"Spurs",    cost:4500, rarity:"Elite",   col1:"#C4CED4", col2:"#000000", abilities:["Lockdown","Interior Beast"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:23, name:"Dirk Nowitzki",     era:"2000s", pos:"PF", ovr:94, pts:20.7, reb:7.5,  ast:2.4,  stl:0.8, blk:0.8, team:"Mavericks",cost:4800, rarity:"Elite",   col1:"#00538C", col2:"#B8C4CA", abilities:["Clutch Gene","Pure Shooter","Mid-Range Maestro"] , sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"tall"} },
  { id:24, name:"Kawhi Leonard",     era:"2010s", pos:"SF", ovr:94, pts:19.9, reb:6.5,  ast:2.8,  stl:1.8, blk:0.7, team:"Spurs",    cost:4800, rarity:"Elite",   col1:"#C4CED4", col2:"#000000", abilities:["Lockdown","Clutch Gene","Ball Hawk"] , sprite:{skin:"medium",hair:"#2a1a0a",hairStyle:"short",build:"athletic"} },
  { id:25, name:"Joel Embiid",       era:"2020s", pos:"C",  ovr:95, pts:27.1, reb:11.7, ast:3.4,  stl:1.0, blk:1.7, team:"76ers",    cost:5000, rarity:"Elite",   col1:"#006BB6", col2:"#ED174C", abilities:["Interior Beast","Clutch Gene","Posterizer"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },

  // ── ALL-STAR TIER
  { id:26, name:"Isiah Thomas",      era:"80s",   pos:"PG", ovr:90, pts:19.2, reb:3.6,  ast:9.3,  stl:1.9, blk:0.2, team:"Pistons",  cost:3000, rarity:"Elite", col1:"#C8102E", col2:"#006BB6", abilities:["Clutch Gene","Playmaker"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:27, name:"John Stockton",     era:"90s",   pos:"PG", ovr:91, pts:13.1, reb:2.7,  ast:10.5, stl:2.2, blk:0.2, team:"Jazz",     cost:3200, rarity:"Elite", col1:"#002B5C", col2:"#F9A01B", abilities:["Ball Hawk","Floor General"] , sprite:{skin:"light",hair:"#f0e8d0",hairStyle:"short",build:"slim"} },
  { id:28, name:"Gary Payton",       era:"90s",   pos:"PG", ovr:89, pts:16.3, reb:4.3,  ast:6.7,  stl:2.1, blk:0.3, team:"Sonics",   cost:2800, rarity:"Gold", col1:"#00653A", col2:"#FFC200", abilities:["Lockdown","Ball Hawk"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"fade",build:"athletic"} },
  { id:29, name:"Allen Iverson",     era:"2000s", pos:"PG", ovr:91, pts:26.7, reb:3.7,  ast:6.2,  stl:2.2, blk:0.3, team:"76ers",    cost:3200, rarity:"Elite", col1:"#006BB6", col2:"#ED174C", abilities:["Unstoppable","Clutch Gene"] , sprite:{skin:"medium",hair:"#0a0a0a",hairStyle:"braids",build:"slim"} },
  { id:30, name:"Chris Paul",        era:"2010s", pos:"PG", ovr:93, pts:18.5, reb:4.5,  ast:9.4,  stl:2.1, blk:0.2, team:"Suns",     cost:3600, rarity:"Elite", col1:"#1D1160", col2:"#E56020", abilities:["Floor General","Playmaker","Ball Hawk"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"slim"} },
  { id:31, name:"Kyrie Irving",      era:"2010s", pos:"PG", ovr:90, pts:23.0, reb:3.8,  ast:5.7,  stl:1.3, blk:0.3, team:"Celtics",  cost:3000, rarity:"Elite", col1:"#007A33", col2:"#FFFFFF", abilities:["Clutch Gene","Mid-Range Maestro"] , sprite:{skin:"brown",hair:"#1a1a1a",hairStyle:"short",build:"slim"} },
  { id:32, name:"Dominique Wilkins", era:"80s",   pos:"SF", ovr:90, pts:24.8, reb:6.7,  ast:2.5,  stl:1.3, blk:0.5, team:"Hawks",    cost:3000, rarity:"Elite", col1:"#C8102E", col2:"#C1D32F", abilities:["Posterizer","Unstoppable"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"afro",build:"athletic"} },
  { id:33, name:"Scottie Pippen",    era:"90s",   pos:"SF", ovr:88, pts:16.1, reb:6.4,  ast:5.2,  stl:2.0, blk:0.8, team:"Bulls",    cost:2600, rarity:"Gold", col1:"#CC0000", col2:"#000000", abilities:["Lockdown","Ball Hawk"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:34, name:"Paul Pierce",       era:"2000s", pos:"SF", ovr:87, pts:19.7, reb:5.6,  ast:3.5,  stl:1.3, blk:0.5, team:"Celtics",  cost:2400, rarity:"Gold", col1:"#007A33", col2:"#FFFFFF", abilities:["Clutch Gene","Mid-Range Maestro"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:35, name:"James Harden",      era:"2010s", pos:"SG", ovr:93, pts:25.0, reb:5.2,  ast:7.4,  stl:1.5, blk:0.6, team:"Rockets",  cost:3600, rarity:"Elite", col1:"#CE1141", col2:"#C4CED4", abilities:["Playmaker","Unstoppable","Clutch Gene"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"fade",build:"athletic"} },
  { id:36, name:"Dwyane Wade",       era:"2000s", pos:"SG", ovr:90, pts:22.0, reb:4.7,  ast:5.4,  stl:1.6, blk:1.1, team:"Heat",     cost:3000, rarity:"Elite", col1:"#98002E", col2:"#F9A01B", abilities:["Clutch Gene","Posterizer"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:37, name:"Tracy McGrady",     era:"2000s", pos:"SG", ovr:91, pts:22.9, reb:5.6,  ast:4.4,  stl:1.4, blk:0.7, team:"Rockets",  cost:3200, rarity:"Elite", col1:"#CE1141", col2:"#C4CED4", abilities:["Unstoppable","Clutch Gene"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:38, name:"Anthony Davis",     era:"2010s", pos:"PF", ovr:94, pts:23.7, reb:10.4, ast:2.3,  stl:1.4, blk:2.4, team:"Lakers",   cost:3800, rarity:"Elite", col1:"#552583", col2:"#FDB927", abilities:["Interior Beast","Lockdown","Ball Hawk"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:39, name:"Kevin Garnett",     era:"2000s", pos:"PF", ovr:93, pts:17.8, reb:10.0, ast:3.7,  stl:1.3, blk:1.4, team:"Celtics",  cost:3600, rarity:"Elite", col1:"#007A33", col2:"#FFFFFF", abilities:["Floor General","Lockdown","Glass Cleaner"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:40, name:"Patrick Ewing",     era:"90s",   pos:"C",  ovr:90, pts:21.0, reb:9.8,  ast:1.9,  stl:1.0, blk:2.4, team:"Knicks",   cost:3000, rarity:"Elite", col1:"#006BB6", col2:"#F58426", abilities:["Interior Beast","Lockdown"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:41, name:"Moses Malone",      era:"80s",   pos:"C",  ovr:92, pts:20.6, reb:12.2, ast:1.4,  stl:0.9, blk:1.3, team:"76ers",    cost:3400, rarity:"Elite", col1:"#006BB6", col2:"#ED174C", abilities:["Glass Cleaner","Interior Beast"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:42, name:"Elgin Baylor",      era:"60s",   pos:"SF", ovr:92, pts:27.4, reb:13.5, ast:4.3,  stl:0.0, blk:0.0, team:"Lakers",   cost:3400, rarity:"Elite", col1:"#552583", col2:"#FDB927", abilities:["Posterizer","Mid-Range Maestro"] , sprite:{skin:"brown",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:43, name:"Pete Maravich",     era:"70s",   pos:"PG", ovr:90, pts:24.2, reb:4.2,  ast:5.4,  stl:1.4, blk:0.2, team:"Jazz",     cost:3000, rarity:"Elite", col1:"#002B5C", col2:"#F9A01B", abilities:["Pure Shooter","Mid-Range Maestro"] , sprite:{skin:"medium",hair:"#3a2010",hairStyle:"short",build:"athletic"} },
  { id:44, name:"Steve Nash",        era:"2000s", pos:"PG", ovr:91, pts:14.3, reb:3.3,  ast:8.5,  stl:0.8, blk:0.1, team:"Suns",     cost:3200, rarity:"Elite", col1:"#1D1160", col2:"#E56020", abilities:["Playmaker","Pure Shooter"] , sprite:{skin:"light",hair:"#8B6914",hairStyle:"short",build:"slim"} },
  { id:45, name:"Bob Pettit",        era:"50s",   pos:"PF", ovr:90, pts:26.4, reb:16.2, ast:3.0,  stl:0.0, blk:0.0, team:"Hawks",    cost:3000, rarity:"Elite", col1:"#C8102E", col2:"#C1D32F", abilities:["Glass Cleaner","Interior Beast"] , sprite:{skin:"light",hair:"#2a1a0a",hairStyle:"short",build:"athletic"} },
  { id:46, name:"Bob Cousy",         era:"50s",   pos:"PG", ovr:89, pts:18.4, reb:5.2,  ast:7.5,  stl:0.0, blk:0.0, team:"Celtics",  cost:2800, rarity:"Gold", col1:"#007A33", col2:"#FFFFFF", abilities:["Playmaker","Floor General"] , sprite:{skin:"light",hair:"#3a2a1a",hairStyle:"short",build:"slim"} },
  { id:47, name:"Shai G-Alexander",  era:"2020s", pos:"SG", ovr:91, pts:25.8, reb:4.5,  ast:5.5,  stl:1.5, blk:0.5, team:"Thunder",  cost:3200, rarity:"Elite", col1:"#007AC1", col2:"#EF3B24", abilities:["Clutch Gene","Mid-Range Maestro"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:48, name:"Victor Wembanyama", era:"2020s", pos:"C",  ovr:93, pts:21.4, reb:10.6, ast:3.9,  stl:1.5, blk:3.6, team:"Spurs",    cost:4000, rarity:"Elite", col1:"#C4CED4", col2:"#000000", abilities:["Ball Hawk","Interior Beast","Lockdown"] , sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"tall"} },
  { id:49, name:"Jayson Tatum",      era:"2020s", pos:"SF", ovr:92, pts:26.9, reb:8.1,  ast:4.9,  stl:1.1, blk:0.7, team:"Celtics",  cost:3400, rarity:"Elite", col1:"#007A33", col2:"#FFFFFF", abilities:["Clutch Gene","Mid-Range Maestro"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:50, name:"Devin Booker",      era:"2020s", pos:"SG", ovr:90, pts:26.6, reb:4.5,  ast:5.4,  stl:0.9, blk:0.3, team:"Suns",     cost:3000, rarity:"Elite", col1:"#1D1160", col2:"#E56020", abilities:["Clutch Gene","Pure Shooter"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },

  // ── STAR TIER
  { id:51, name:"Clyde Drexler",     era:"90s",   pos:"SG", ovr:88, pts:20.4, reb:6.1,  ast:5.6,  stl:2.0, blk:0.7, team:"Blazers",  cost:2600, rarity:"Gold",     col1:"#E03A3E", col2:"#000000", abilities:["Ball Hawk"] , sprite:{skin:"brown",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:52, name:"Jason Kidd",        era:"2000s", pos:"PG", ovr:90, pts:12.6, reb:6.3,  ast:8.7,  stl:1.9, blk:0.3, team:"Nets",     cost:3000, rarity:"Elite",     col1:"#002A60", col2:"#FFFFFF", abilities:["Floor General","Ball Hawk"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:53, name:"Reggie Miller",     era:"90s",   pos:"SG", ovr:85, pts:18.2, reb:3.0,  ast:3.0,  stl:1.2, blk:0.2, team:"Pacers",   cost:2000, rarity:"Gold",     col1:"#002D62", col2:"#FDBB30", abilities:["Pure Shooter"] , sprite:{skin:"light",hair:"#c87030",hairStyle:"short",build:"slim"} },
  { id:54, name:"Dennis Rodman",     era:"90s",   pos:"PF", ovr:87, pts:7.3,  reb:13.1, ast:1.8,  stl:0.7, blk:0.5, team:"Bulls",    cost:2400, rarity:"Gold",     col1:"#CC0000", col2:"#000000", abilities:["Glass Cleaner"] , sprite:{skin:"medium",hair:"#e0c8b0",hairStyle:"short",build:"slim"} },
  { id:55, name:"Ray Allen",         era:"2000s", pos:"SG", ovr:87, pts:18.9, reb:4.1,  ast:3.4,  stl:1.1, blk:0.2, team:"Celtics",  cost:2400, rarity:"Gold",     col1:"#007A33", col2:"#FFFFFF", abilities:["Pure Shooter"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"slim"} },
  { id:56, name:"Paul George",       era:"2010s", pos:"SF", ovr:88, pts:19.2, reb:6.1,  ast:3.7,  stl:1.9, blk:0.5, team:"Pacers",   cost:2600, rarity:"Gold",     col1:"#002D62", col2:"#FDBB30", abilities:["Lockdown","Pure Shooter"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:57, name:"Russell Westbrook", era:"2010s", pos:"PG", ovr:91, pts:23.2, reb:7.8,  ast:8.6,  stl:1.7, blk:0.3, team:"Thunder",  cost:3200, rarity:"Elite",     col1:"#007AC1", col2:"#EF3B24", abilities:["Unstoppable","Posterizer"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"headband",build:"athletic"} },
  { id:58, name:"Carmelo Anthony",   era:"2000s", pos:"SF", ovr:89, pts:22.3, reb:6.2,  ast:2.7,  stl:1.0, blk:0.5, team:"Nuggets",  cost:2800, rarity:"Gold",     col1:"#0E2240", col2:"#FEC524", abilities:["Mid-Range Maestro","Clutch Gene"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:59, name:"Damian Lillard",    era:"2010s", pos:"PG", ovr:90, pts:24.5, reb:4.2,  ast:6.5,  stl:1.0, blk:0.3, team:"Blazers",  cost:3000, rarity:"Elite",     col1:"#E03A3E", col2:"#000000", abilities:["Clutch Gene","Pure Shooter"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:60, name:"Klay Thompson",     era:"2010s", pos:"SG", ovr:87, pts:19.5, reb:3.7,  ast:2.2,  stl:1.1, blk:0.5, team:"Warriors", cost:2400, rarity:"Gold",     col1:"#1D428A", col2:"#FFC72C", abilities:["Pure Shooter"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:61, name:"Grant Hill",        era:"90s",   pos:"SF", ovr:88, pts:21.4, reb:7.9,  ast:6.0,  stl:1.5, blk:0.6, team:"Pistons",  cost:2600, rarity:"Gold",     col1:"#C8102E", col2:"#006BB6", abilities:["Playmaker","Floor General"] , sprite:{skin:"medium",hair:"#3a2a1a",hairStyle:"short",build:"athletic"} },
  { id:62, name:"Vince Carter",      era:"2000s", pos:"SG", ovr:88, pts:20.3, reb:4.8,  ast:3.8,  stl:1.1, blk:0.6, team:"Raptors",  cost:2600, rarity:"Gold",     col1:"#CE1141", col2:"#000000", abilities:["Posterizer","Unstoppable"] , sprite:{skin:"brown",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:63, name:"Kevin McHale",      era:"80s",   pos:"PF", ovr:88, pts:17.9, reb:7.3,  ast:1.7,  stl:0.5, blk:1.7, team:"Celtics",  cost:2600, rarity:"Gold",     col1:"#007A33", col2:"#FFFFFF", abilities:["Interior Beast","Lockdown"] , sprite:{skin:"light",hair:"#2a1a0a",hairStyle:"short",build:"tall"} },
  { id:64, name:"Dikembe Mutombo",   era:"90s",   pos:"C",  ovr:87, pts:9.8,  reb:11.5, ast:1.4,  stl:0.7, blk:3.3, team:"Nuggets",  cost:2400, rarity:"Gold",     col1:"#4FA8E0", col2:"#FFC72C", abilities:["Lockdown","Glass Cleaner"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:65, name:"Pau Gasol",         era:"2000s", pos:"PF", ovr:88, pts:17.9, reb:9.1,  ast:3.4,  stl:0.6, blk:1.6, team:"Lakers",   cost:2600, rarity:"Gold",     col1:"#552583", col2:"#FDB927", abilities:["Interior Beast","Playmaker"] , sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"tall"} },
  { id:66, name:"Draymond Green",    era:"2010s", pos:"PF", ovr:85, pts:8.9,  reb:7.2,  ast:5.7,  stl:1.5, blk:1.0, team:"Warriors", cost:2000, rarity:"Gold",     col1:"#1D428A", col2:"#FFC72C", abilities:["Floor General","Lockdown"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"stocky"} },
  { id:67, name:"Tony Parker",       era:"2010s", pos:"PG", ovr:87, pts:15.5, reb:2.7,  ast:5.7,  stl:0.7, blk:0.1, team:"Spurs",    cost:2400, rarity:"Gold",     col1:"#C4CED4", col2:"#000000", abilities:["Mid-Range Maestro","Clutch Gene"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"slim"} },
  { id:68, name:"Zion Williamson",   era:"2020s", pos:"PF", ovr:90, pts:26.0, reb:7.0,  ast:4.6,  stl:1.1, blk:0.6, team:"Pelicans", cost:3000, rarity:"Elite",     col1:"#0C2340", col2:"#85714D", abilities:["Posterizer","Interior Beast"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"stocky"} },
  { id:69, name:"Ja Morant",         era:"2020s", pos:"PG", ovr:89, pts:25.1, reb:5.6,  ast:8.1,  stl:1.1, blk:0.5, team:"Grizzlies",cost:2800, rarity:"Gold",     col1:"#5D76A9", col2:"#12173F", abilities:["Unstoppable","Posterizer"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:70, name:"Trae Young",        era:"2020s", pos:"PG", ovr:89, pts:26.2, reb:3.9,  ast:10.2, stl:0.9, blk:0.1, team:"Hawks",    cost:2800, rarity:"Gold",     col1:"#C8102E", col2:"#C1D32F", abilities:["Pure Shooter","Playmaker"] , sprite:{skin:"light",hair:"#c0e0f0",hairStyle:"short",build:"slim"} },
  { id:71, name:"Anthony Edwards",   era:"2020s", pos:"SG", ovr:89, pts:25.9, reb:5.4,  ast:5.1,  stl:1.3, blk:0.5, team:"T-Wolves", cost:2800, rarity:"Gold",     col1:"#236192", col2:"#9EA1A2", abilities:["Posterizer","Unstoppable"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"fade",build:"athletic"} },
  { id:72, name:"Jalen Brunson",     era:"2020s", pos:"PG", ovr:87, pts:24.0, reb:3.3,  ast:6.7,  stl:0.9, blk:0.2, team:"Knicks",   cost:2400, rarity:"Gold",     col1:"#006BB6", col2:"#F58426", abilities:["Clutch Gene","Mid-Range Maestro"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"slim"} },
  { id:73, name:"Walt Frazier",      era:"60s",   pos:"PG", ovr:88, pts:18.9, reb:5.9,  ast:6.1,  stl:1.9, blk:0.2, team:"Knicks",   cost:2600, rarity:"Gold",     col1:"#006BB6", col2:"#F58426", abilities:["Lockdown","Ball Hawk"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"afro",build:"athletic"} },
  { id:74, name:"Nate Archibald",    era:"70s",   pos:"PG", ovr:87, pts:18.8, reb:2.8,  ast:7.4,  stl:1.3, blk:0.1, team:"Kings",    cost:2400, rarity:"Gold",     col1:"#7A1A29", col2:"#003DA5", abilities:["Playmaker"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"slim"} },
  { id:75, name:"Rick Barry",        era:"70s",   pos:"SF", ovr:89, pts:23.2, reb:6.7,  ast:4.9,  stl:2.0, blk:0.5, team:"Warriors", cost:2800, rarity:"Gold",     col1:"#FFC72C", col2:"#006BB6", abilities:["Pure Shooter","Ball Hawk"] , sprite:{skin:"light",hair:"#c87030",hairStyle:"short",build:"athletic"} },

  // ── COMMON TIER (deep bench)
  { id:76, name:"Manu Ginobili",     era:"2010s", pos:"SG", ovr:86, pts:13.3, reb:3.5,  ast:3.8,  stl:1.4, blk:0.3, team:"Spurs",    cost:1600, rarity:"Gold",   col1:"#C4CED4", col2:"#000000", abilities:[] , sprite:{skin:"medium",hair:"#2a1a1a",hairStyle:"short",build:"athletic"} },
  { id:77, name:"Chris Bosh",        era:"2010s", pos:"PF", ovr:87, pts:18.6, reb:7.9,  ast:2.0,  stl:0.8, blk:1.0, team:"Heat",     cost:1800, rarity:"Gold",   col1:"#98002E", col2:"#F9A01B", abilities:[] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:78, name:"Blake Griffin",     era:"2010s", pos:"PF", ovr:87, pts:21.6, reb:8.7,  ast:4.5,  stl:0.9, blk:0.5, team:"Clippers", cost:1800, rarity:"Gold",   col1:"#C8102E", col2:"#1D428A", abilities:["Posterizer"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"stocky"} },
  { id:79, name:"LaMarcus Aldridge", era:"2010s", pos:"PF", ovr:87, pts:19.3, reb:8.3,  ast:2.0,  stl:0.7, blk:1.3, team:"Blazers",  cost:1800, rarity:"Gold",   col1:"#E03A3E", col2:"#000000", abilities:[] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"tall"} },
  { id:80, name:"Jimmy Butler",      era:"2010s", pos:"SF", ovr:88, pts:18.0, reb:5.1,  ast:4.1,  stl:1.7, blk:0.5, team:"Heat",     cost:2000, rarity:"Gold",   col1:"#98002E", col2:"#F9A01B", abilities:["Clutch Gene"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:81, name:"Bradley Beal",      era:"2010s", pos:"SG", ovr:87, pts:22.1, reb:4.0,  ast:4.0,  stl:1.3, blk:0.3, team:"Wizards",  cost:1800, rarity:"Gold",   col1:"#002B5C", col2:"#E31837", abilities:[] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:82, name:"Khris Middleton",   era:"2020s", pos:"SF", ovr:85, pts:18.0, reb:5.0,  ast:5.3,  stl:1.1, blk:0.3, team:"Bucks",    cost:1400, rarity:"Gold",   col1:"#00471B", col2:"#EEE1C6", abilities:[] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:83, name:"Bam Adebayo",       era:"2020s", pos:"C",  ovr:87, pts:19.1, reb:10.4, ast:3.3,  stl:1.2, blk:0.9, team:"Heat",     cost:1800, rarity:"Gold",   col1:"#98002E", col2:"#F9A01B", abilities:["Lockdown"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"stocky"} },
  { id:84, name:"DeAaron Fox",       era:"2020s", pos:"PG", ovr:87, pts:23.2, reb:4.3,  ast:5.8,  stl:1.4, blk:0.3, team:"Kings",    cost:1800, rarity:"Gold",   col1:"#5A2D81", col2:"#63727A", abilities:[] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:85, name:"Jaylen Brown",      era:"2020s", pos:"SG", ovr:88, pts:23.0, reb:5.5,  ast:3.5,  stl:1.1, blk:0.4, team:"Celtics",  cost:2000, rarity:"Gold",   col1:"#007A33", col2:"#FFFFFF", abilities:["Unstoppable"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:86, name:"Donovan Mitchell",  era:"2020s", pos:"SG", ovr:89, pts:26.4, reb:4.4,  ast:5.5,  stl:1.4, blk:0.3, team:"Cavaliers",cost:2200, rarity:"Gold",   col1:"#860038", col2:"#FDBB30", abilities:["Clutch Gene"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:87, name:"Karl-Anthony Towns",era:"2020s", pos:"C",  ovr:88, pts:22.3, reb:10.4, ast:4.8,  stl:0.9, blk:0.6, team:"Knicks",   cost:2000, rarity:"Gold",   col1:"#006BB6", col2:"#F58426", abilities:[] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"tall"} },
  { id:88, name:"Rudy Gobert",       era:"2010s", pos:"C",  ovr:86, pts:12.0, reb:12.9, ast:1.4,  stl:0.7, blk:2.3, team:"Jazz",     cost:1600, rarity:"Gold",   col1:"#002B5C", col2:"#F9A01B", abilities:["Lockdown","Glass Cleaner"] , sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"tall"} },
  { id:89, name:"Cade Cunningham",   era:"2020s", pos:"PG", ovr:87, pts:22.7, reb:4.4,  ast:7.5,  stl:1.0, blk:0.5, team:"Pistons",  cost:1800, rarity:"Gold",   col1:"#C8102E", col2:"#006BB6", abilities:[] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:90, name:"Paolo Banchero",    era:"2020s", pos:"PF", ovr:87, pts:22.6, reb:6.9,  ast:5.4,  stl:0.8, blk:0.6, team:"Magic",    cost:1800, rarity:"Gold",   col1:"#0077C0", col2:"#000000", abilities:[] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"tall"} },
  { id:91, name:"Alperen Sengun",    era:"2020s", pos:"C",  ovr:85, pts:21.1, reb:9.5,  ast:5.0,  stl:1.0, blk:0.8, team:"Rockets",  cost:1400, rarity:"Gold",   col1:"#CE1141", col2:"#C4CED4", abilities:[] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"stocky"} },
  { id:92, name:"Tyrese Haliburton", era:"2020s", pos:"PG", ovr:87, pts:20.1, reb:3.9,  ast:10.9, stl:1.5, blk:0.3, team:"Pacers",   cost:1800, rarity:"Gold",   col1:"#002D62", col2:"#FDBB30", abilities:["Playmaker"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"slim"} },
  { id:93, name:"Jaren Jackson Jr.", era:"2020s", pos:"PF", ovr:86, pts:19.3, reb:6.1,  ast:1.6,  stl:0.8, blk:3.0, team:"Grizzlies",cost:1600, rarity:"Gold",   col1:"#5D76A9", col2:"#12173F", abilities:["Ball Hawk"] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:94, name:"Evan Mobley",       era:"2020s", pos:"C",  ovr:86, pts:15.7, reb:9.4,  ast:2.8,  stl:1.3, blk:1.8, team:"Cavaliers",cost:1600, rarity:"Gold",   col1:"#860038", col2:"#FDBB30", abilities:["Lockdown"] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"tall"} },
  { id:95, name:"Franz Wagner",      era:"2020s", pos:"SF", ovr:85, pts:19.7, reb:4.5,  ast:3.5,  stl:0.9, blk:0.5, team:"Magic",    cost:1400, rarity:"Gold",   col1:"#0077C0", col2:"#000000", abilities:[] , sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"athletic"} },
  { id:96, name:"Mikal Bridges",     era:"2020s", pos:"SF", ovr:84, pts:19.6, reb:3.6,  ast:3.2,  stl:1.3, blk:0.4, team:"Knicks",   cost:1200, rarity:"Gold",   col1:"#006BB6", col2:"#F58426", abilities:[] , sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:97, name:"Dolph Schayes",     era:"50s",   pos:"PF", ovr:87, pts:18.5, reb:12.1, ast:3.1,  stl:0.0, blk:0.0, team:"Nationals",cost:1800, rarity:"Gold",   col1:"#F05023", col2:"#002654", abilities:[] , sprite:{skin:"light",hair:"#8B6914",hairStyle:"short",build:"athletic"} },
  { id:98, name:"George Mikan",      era:"50s",   pos:"C",  ovr:91, pts:23.1, reb:13.4, ast:2.8,  stl:0.0, blk:0.0, team:"Lakers",   cost:3200, rarity:"Elite",     col1:"#552583", col2:"#FDB927", abilities:["Interior Beast","Glass Cleaner"] , sprite:{skin:"light",hair:"#8B6914",hairStyle:"short",build:"tall"} },
  { id:99, name:"Elvin Hayes",       era:"70s",   pos:"PF", ovr:86, pts:21.0, reb:12.5, ast:2.0,  stl:1.1, blk:2.0, team:"Bullets",  cost:1600, rarity:"Gold",   col1:"#002B5C", col2:"#E31837", abilities:[] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"afro",build:"tall"} },
  { id:100,name:"Bob McAdoo",        era:"70s",   pos:"PF", ovr:87, pts:22.1, reb:9.4,  ast:2.4,  stl:0.8, blk:1.4, team:"Braves",   cost:1800, rarity:"Gold",   col1:"#00529B", col2:"#D50032", abilities:[] , sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"stocky"} },
  // ── SILVER TIER (70–79 OVR) — solid role players, aging vets, cult heroes
  { id:201, name:"Muggsy Bogues",      era:"90s",   pos:"PG", ovr:72, pts:7.7,  reb:2.6, ast:7.6, stl:1.8, blk:0.0, team:"Hornets",  cost:400,  rarity:"Silver", col1:"#00778B", col2:"#280071", abilities:[], sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"slim"} },
  { id:202, name:"Manute Bol",         era:"80s",   pos:"C",  ovr:70, pts:2.6,  reb:4.2, ast:0.3, stl:0.3, blk:3.3, team:"Warriors",  cost:350,  rarity:"Silver", col1:"#FFC72C", col2:"#006BB6", abilities:["Lockdown"], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:203, name:"Spud Webb",          era:"80s",   pos:"PG", ovr:71, pts:9.9,  reb:2.3, ast:5.0, stl:1.1, blk:0.1, team:"Hawks",     cost:380,  rarity:"Silver", col1:"#C8102E", col2:"#C1D32F", abilities:[], sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"slim"} },
  { id:204, name:"Brian Scalabrine",   era:"2000s", pos:"PF", ovr:65, pts:2.4,  reb:2.7, ast:0.8, stl:0.3, blk:0.3, team:"Celtics",   cost:250,  rarity:"Bronze", col1:"#007A33", col2:"#FFFFFF", abilities:[], sprite:{skin:"light",hair:"#c07030",hairStyle:"short",build:"athletic"} },
  { id:205, name:"Shawn Bradley",      era:"90s",   pos:"C",  ovr:68, pts:8.1,  reb:6.3, ast:0.7, stl:0.5, blk:2.5, team:"Mavericks", cost:300,  rarity:"Silver", col1:"#00538C", col2:"#B8C4CA", abilities:["Lockdown"], sprite:{skin:"light",hair:"#f0e8d0",hairStyle:"short",build:"tall"} },
  { id:206, name:"Darko Milicic",      era:"2000s", pos:"C",  ovr:62, pts:6.0,  reb:4.7, ast:0.6, stl:0.4, blk:1.4, team:"Pistons",   cost:200,  rarity:"Bronze", col1:"#C8102E", col2:"#006BB6", abilities:[], sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"tall"} },
  { id:207, name:"Nick Anderson",      era:"90s",   pos:"SG", ovr:74, pts:14.4, reb:4.6, ast:2.5, stl:1.5, blk:0.4, team:"Magic",     cost:450,  rarity:"Silver", col1:"#0077C0", col2:"#000000", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:208, name:"Sam Cassell",        era:"2000s", pos:"PG", ovr:79, pts:14.9, reb:3.1, ast:6.2, stl:1.1, blk:0.2, team:"Bucks",     cost:600,  rarity:"Silver", col1:"#00471B", col2:"#EEE1C6", abilities:["Clutch Gene"], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"bald",build:"athletic"} },
  { id:209, name:"Antonio Davis",      era:"90s",   pos:"PF", ovr:71, pts:9.5,  reb:7.5, ast:0.9, stl:0.6, blk:1.1, team:"Pacers",    cost:350,  rarity:"Silver", col1:"#002D62", col2:"#FDBB30", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"stocky"} },
  { id:210, name:"Stacey Augmon",      era:"90s",   pos:"SF", ovr:72, pts:9.5,  reb:3.9, ast:2.8, stl:1.9, blk:0.5, team:"Hawks",     cost:380,  rarity:"Silver", col1:"#C8102E", col2:"#C1D32F", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:211, name:"Bo Outlaw",          era:"90s",   pos:"PF", ovr:68, pts:5.4,  reb:5.4, ast:0.8, stl:0.9, blk:1.5, team:"Magic",     cost:280,  rarity:"Silver", col1:"#0077C0", col2:"#000000", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"stocky"} },
  { id:212, name:"Danny Manning",      era:"90s",   pos:"PF", ovr:76, pts:14.0, reb:5.9, ast:2.4, stl:1.0, blk:1.0, team:"Clippers",  cost:500,  rarity:"Silver", col1:"#C8102E", col2:"#1D428A", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:213, name:"Rony Seikaly",       era:"90s",   pos:"C",  ovr:73, pts:14.7, reb:9.5, ast:1.2, stl:0.5, blk:1.3, team:"Heat",      cost:420,  rarity:"Silver", col1:"#98002E", col2:"#F9A01B", abilities:[], sprite:{skin:"medium",hair:"#2a1a1a",hairStyle:"short",build:"tall"} },
  { id:214, name:"Jon Barry",          era:"90s",   pos:"SG", ovr:70, pts:7.9,  reb:2.6, ast:2.9, stl:1.1, blk:0.2, team:"Hawks",     cost:320,  rarity:"Silver", col1:"#C8102E", col2:"#C1D32F", abilities:[], sprite:{skin:"light",hair:"#c87030",hairStyle:"short",build:"slim"} },
  { id:215, name:"Luc Longley",        era:"90s",   pos:"C",  ovr:70, pts:7.2,  reb:5.2, ast:1.7, stl:0.4, blk:0.8, team:"Bulls",     cost:320,  rarity:"Silver", col1:"#CC0000", col2:"#000000", abilities:[], sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"tall"} },
  { id:216, name:"Chris Dudley",       era:"90s",   pos:"C",  ovr:64, pts:3.5,  reb:6.3, ast:0.4, stl:0.3, blk:0.7, team:"Blazers",   cost:220,  rarity:"Bronze", col1:"#E03A3E", col2:"#000000", abilities:[], sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"tall"} },
  { id:217, name:"Cherokee Parks",     era:"90s",   pos:"C",  ovr:62, pts:4.7,  reb:3.5, ast:0.5, stl:0.3, blk:0.5, team:"Mavericks", cost:180,  rarity:"Bronze", col1:"#00538C", col2:"#B8C4CA", abilities:[], sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"tall"} },
  { id:218, name:"Dana Barros",        era:"90s",   pos:"PG", ovr:73, pts:14.8, reb:2.1, ast:5.3, stl:1.1, blk:0.1, team:"76ers",     cost:430,  rarity:"Silver", col1:"#006BB6", col2:"#ED174C", abilities:["Pure Shooter"], sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"slim"} },
  { id:219, name:"Mahmoud Abdul-Rauf", era:"90s",   pos:"PG", ovr:75, pts:14.6, reb:2.1, ast:4.3, stl:1.0, blk:0.1, team:"Nuggets",   cost:470,  rarity:"Silver", col1:"#4FA8E0", col2:"#FFC72C", abilities:["Pure Shooter"], sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"slim"} },
  { id:220, name:"Hot Rod Williams",   era:"80s",   pos:"C",  ovr:72, pts:10.5, reb:6.5, ast:1.2, stl:0.9, blk:1.4, team:"Cavaliers", cost:380,  rarity:"Silver", col1:"#860038", col2:"#FDBB30", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },

  // ── BRONZE TIER (60–69 OVR) — fan favorites, bench guys, cult legends  
  { id:221, name:"Gheorghe Muresan",   era:"90s",   pos:"C",  ovr:67, pts:9.8,  reb:6.9, ast:0.6, stl:0.3, blk:1.5, team:"Bullets",   cost:260,  rarity:"Bronze", col1:"#002B5C", col2:"#E31837", abilities:[], sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"tall"} },
  { id:222, name:"Tree Rollins",       era:"80s",   pos:"C",  ovr:66, pts:5.9,  reb:6.3, ast:0.7, stl:0.5, blk:2.4, team:"Hawks",     cost:240,  rarity:"Bronze", col1:"#C8102E", col2:"#C1D32F", abilities:["Lockdown"], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:223, name:"Pooh Richardson",   era:"90s",   pos:"PG", ovr:68, pts:10.1, reb:3.0, ast:6.5, stl:1.2, blk:0.2, team:"T-Wolves",  cost:280,  rarity:"Bronze", col1:"#236192", col2:"#9EA1A2", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:224, name:"Felton Spencer",     era:"90s",   pos:"C",  ovr:63, pts:5.2,  reb:5.7, ast:0.4, stl:0.3, blk:1.0, team:"T-Wolves",  cost:190,  rarity:"Bronze", col1:"#236192", col2:"#9EA1A2", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"stocky"} },
  { id:225, name:"Vinnie Johnson",     era:"80s",   pos:"SG", ovr:74, pts:12.0, reb:2.8, ast:3.1, stl:0.9, blk:0.3, team:"Pistons",   cost:450,  rarity:"Silver", col1:"#C8102E", col2:"#006BB6", abilities:["Clutch Gene"], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:226, name:"Mark Eaton",         era:"80s",   pos:"C",  ovr:71, pts:3.7,  reb:7.1, ast:0.6, stl:0.3, blk:3.5, team:"Jazz",      cost:360,  rarity:"Silver", col1:"#002B5C", col2:"#F9A01B", abilities:["Lockdown","Glass Cleaner"], sprite:{skin:"light",hair:"#8B6914",hairStyle:"short",build:"tall"} },
  { id:227, name:"Sleepy Floyd",       era:"80s",   pos:"PG", ovr:73, pts:12.9, reb:2.8, ast:6.1, stl:1.2, blk:0.2, team:"Warriors",  cost:420,  rarity:"Silver", col1:"#FFC72C", col2:"#006BB6", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"slim"} },
  { id:228, name:"Larry Nance",        era:"80s",   pos:"PF", ovr:76, pts:14.8, reb:7.5, ast:1.9, stl:0.9, blk:2.0, team:"Cavaliers", cost:500,  rarity:"Silver", col1:"#860038", col2:"#FDBB30", abilities:["Posterizer"], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:229, name:"Michael Cooper",     era:"80s",   pos:"SG", ovr:68, pts:8.9,  reb:3.2, ast:4.5, stl:1.4, blk:0.4, team:"Lakers",    cost:270,  rarity:"Bronze", col1:"#552583", col2:"#FDB927", abilities:["Lockdown"], sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"slim"} },
  { id:230, name:"Danny Ainge",        era:"80s",   pos:"PG", ovr:69, pts:11.5, reb:3.0, ast:4.7, stl:1.5, blk:0.2, team:"Celtics",   cost:290,  rarity:"Bronze", col1:"#007A33", col2:"#FFFFFF", abilities:[], sprite:{skin:"light",hair:"#c07030",hairStyle:"short",build:"slim"} },
  { id:231, name:"Byron Scott",        era:"80s",   pos:"SG", ovr:72, pts:13.4, reb:3.1, ast:2.8, stl:1.2, blk:0.2, team:"Lakers",    cost:380,  rarity:"Silver", col1:"#552583", col2:"#FDB927", abilities:[], sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:232, name:"Bill Laimbeer",      era:"80s",   pos:"C",  ovr:74, pts:12.9, reb:9.7, ast:2.4, stl:0.6, blk:0.6, team:"Pistons",   cost:450,  rarity:"Silver", col1:"#C8102E", col2:"#006BB6", abilities:["Glass Cleaner"], sprite:{skin:"light",hair:"#f0e8d0",hairStyle:"bald",build:"stocky"} },
  { id:233, name:"Xavier McDaniel",    era:"80s",   pos:"SF", ovr:73, pts:17.1, reb:6.6, ast:2.1, stl:1.2, blk:0.5, team:"Sonics",    cost:420,  rarity:"Silver", col1:"#00653A", col2:"#FFC200", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"bald",build:"athletic"} },
  { id:234, name:"John Salley",        era:"80s",   pos:"PF", ovr:67, pts:5.5,  reb:4.6, ast:1.0, stl:0.8, blk:1.6, team:"Pistons",   cost:250,  rarity:"Bronze", col1:"#C8102E", col2:"#006BB6", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"tall"} },
  { id:235, name:"Steve Kerr",         era:"90s",   pos:"PG", ovr:65, pts:6.0,  reb:1.3, ast:2.1, stl:0.6, blk:0.1, team:"Bulls",     cost:230,  rarity:"Bronze", col1:"#CC0000", col2:"#000000", abilities:["Pure Shooter"], sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"slim"} },
  { id:236, name:"John Paxson",        era:"90s",   pos:"PG", ovr:64, pts:7.0,  reb:1.6, ast:3.3, stl:0.7, blk:0.1, team:"Bulls",     cost:210,  rarity:"Bronze", col1:"#CC0000", col2:"#000000", abilities:["Pure Shooter"], sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"slim"} },
  { id:237, name:"AC Green",           era:"90s",   pos:"PF", ovr:71, pts:8.3,  reb:7.9, ast:0.9, stl:0.7, blk:0.5, team:"Lakers",    cost:340,  rarity:"Silver", col1:"#552583", col2:"#FDB927", abilities:["Glass Cleaner"], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:238, name:"Toni Kukoc",         era:"90s",   pos:"SF", ovr:77, pts:13.1, reb:4.9, ast:4.3, stl:1.1, blk:0.4, team:"Bulls",     cost:540,  rarity:"Silver", col1:"#CC0000", col2:"#000000", abilities:["Playmaker"], sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"athletic"} },
  { id:239, name:"Dee Brown",          era:"90s",   pos:"PG", ovr:69, pts:10.3, reb:2.6, ast:3.8, stl:1.0, blk:0.2, team:"Celtics",   cost:280,  rarity:"Bronze", col1:"#007A33", col2:"#FFFFFF", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:240, name:"Cedric Ceballos",    era:"90s",   pos:"SF", ovr:74, pts:14.9, reb:6.4, ast:1.5, stl:0.8, blk:0.4, team:"Suns",      cost:450,  rarity:"Silver", col1:"#1D1160", col2:"#E56020", abilities:[], sprite:{skin:"medium",hair:"#1a1a1a",hairStyle:"short",build:"athletic"} },
  { id:241, name:"P.J. Brown",         era:"2000s", pos:"PF", ovr:66, pts:7.5,  reb:6.5, ast:1.1, stl:0.8, blk:0.8, team:"Heat",      cost:240,  rarity:"Bronze", col1:"#98002E", col2:"#F9A01B", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:242, name:"Raef LaFrentz",      era:"2000s", pos:"PF", ovr:66, pts:9.8,  reb:5.8, ast:1.1, stl:0.6, blk:1.4, team:"Mavericks", cost:240,  rarity:"Bronze", col1:"#00538C", col2:"#B8C4CA", abilities:[], sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"tall"} },
  { id:243, name:"Moochie Norris",     era:"2000s", pos:"PG", ovr:62, pts:5.6,  reb:2.1, ast:3.8, stl:0.8, blk:0.1, team:"Rockets",   cost:180,  rarity:"Bronze", col1:"#CE1141", col2:"#C4CED4", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"slim"} },
  { id:244, name:"Shandon Anderson",   era:"2000s", pos:"SG", ovr:63, pts:8.0,  reb:3.1, ast:1.8, stl:0.8, blk:0.3, team:"Knicks",    cost:200,  rarity:"Bronze", col1:"#006BB6", col2:"#F58426", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:245, name:"Erick Dampier",      era:"2000s", pos:"C",  ovr:67, pts:7.7,  reb:8.2, ast:0.7, stl:0.4, blk:1.1, team:"Mavericks", cost:260,  rarity:"Bronze", col1:"#00538C", col2:"#B8C4CA", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"bald",build:"tall"} },
  { id:246, name:"Nate Robinson",      era:"2000s", pos:"PG", ovr:74, pts:11.4, reb:2.3, ast:3.4, stl:1.0, blk:0.1, team:"Knicks",    cost:440,  rarity:"Silver", col1:"#006BB6", col2:"#F58426", abilities:["Clutch Gene"], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"slim"} },
  { id:247, name:"Flip Murray",        era:"2000s", pos:"SG", ovr:66, pts:11.6, reb:2.6, ast:2.1, stl:0.7, blk:0.2, team:"Sonics",    cost:240,  rarity:"Bronze", col1:"#00653A", col2:"#FFC200", abilities:[], sprite:{skin:"dark",hair:"#0a0a0a",hairStyle:"short",build:"athletic"} },
  { id:248, name:"Primoz Brezec",      era:"2000s", pos:"C",  ovr:63, pts:7.4,  reb:5.4, ast:0.8, stl:0.4, blk:0.9, team:"Bobcats",   cost:190,  rarity:"Bronze", col1:"#00778B", col2:"#280071", abilities:[], sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"tall"} },
  { id:249, name:"Craig Ehlo",         era:"80s",   pos:"SG", ovr:68, pts:8.9,  reb:4.1, ast:3.4, stl:1.1, blk:0.4, team:"Cavaliers", cost:270,  rarity:"Bronze", col1:"#860038", col2:"#FDBB30", abilities:[], sprite:{skin:"light",hair:"#c87030",hairStyle:"short",build:"athletic"} },
  { id:250, name:"Jon Koncak",         era:"80s",   pos:"C",  ovr:61, pts:3.0,  reb:4.3, ast:0.5, stl:0.3, blk:1.2, team:"Hawks",     cost:160,  rarity:"Bronze", col1:"#C8102E", col2:"#C1D32F", abilities:[], sprite:{skin:"light",hair:"#c0a060",hairStyle:"short",build:"tall"} },

];

const BY_ID = Object.fromEntries(PLAYERS.map(p=>[p.id,p]));
const POSITIONS = ["PG","SG","SF","PF","C"];
const ERAS = ["All","50s","60s","70s","80s","90s","2000s","2010s","2020s"];
const POS_FILTERS = ["All","PG","SG","SF","PF","C"];
const RARITY_ORDER = ["Common","Star","Elite","Legend","Diamond"];

// ─── Chemistry Sets ───────────────────────────────────────────────────────────
const CHEM_SETS = [
  { id:"bulls90",   name:"90s Dynasty Bulls",   emoji:"🐂", bonus:10, check:(pl)=>pl.team==="Bulls"&&pl.era==="90s",   min:3 },
  { id:"showtime",  name:"Showtime Lakers",      emoji:"🎬", bonus:9,  check:(pl)=>pl.team==="Lakers"&&pl.era==="80s",  min:3 },
  { id:"celtics60", name:"Celtic Dynasty",       emoji:"☘️", bonus:8,  check:(pl)=>pl.team==="Celtics"&&pl.era==="60s", min:3 },
  { id:"warriors",  name:"Splash Brothers",      emoji:"🌊", bonus:7,  check:(pl)=>pl.team==="Warriors"&&pl.era==="2010s",min:3},
  { id:"spurs",     name:"Spurs System",         emoji:"⚙️", bonus:7,  check:(pl)=>pl.team==="Spurs",                  min:3 },
  { id:"allLegend", name:"All Legends",          emoji:"👑", bonus:12, check:(pl)=>pl.rarity==="Legend"||pl.rarity==="Diamond",min:5},
  { id:"allDiamond",name:"Full Diamond Lineup",  emoji:"💎", bonus:15, check:(pl)=>pl.rarity==="Diamond",              min:5 },
  { id:"era90s",    name:"90s Hardwood Era",     emoji:"🔥", bonus:6,  check:(pl)=>pl.era==="90s",                     min:4 },
  { id:"era80s",    name:"Showtime Era",         emoji:"🕺", bonus:5,  check:(pl)=>pl.era==="80s",                     min:4 },
  { id:"era2010s",  name:"Modern Era",           emoji:"📱", bonus:5,  check:(pl)=>pl.era==="2010s",                   min:4 },
  { id:"era2020s",  name:"Next Gen",             emoji:"🚀", bonus:5,  check:(pl)=>pl.era==="2020s",                   min:4 },
  { id:"knicks",    name:"New York, New York",   emoji:"🗽", bonus:6,  check:(pl)=>pl.team==="Knicks",                 min:3 },
];

function getChemistry(lineup) {
  return CHEM_SETS.filter(s => lineup.filter(p=>s.check(p)).length >= s.min)
    .map(s=>({ ...s, count: lineup.filter(p=>s.check(p)).length }));
}

// ─── Pack Definitions ─────────────────────────────────────────────────────────
const PACK_DEFS = [
  { id:"bronze",  name:"Bronze Pack",    emoji:"🥉", cost:400,  count:5, col1:"#8B5E3C", col2:"#C68642",
    weights:{Diamond:0,Legend:0,Elite:0,Gold:15,Silver:45,Bronze:40}, desc:"5 cards — Bronze, Silver & some Gold" },
  { id:"silver",  name:"Silver Pack",    emoji:"🥈", cost:1200, count:5, col1:"#708090", col2:"#C0C0C0",
    weights:{Diamond:0,Legend:3,Elite:15,Gold:50,Silver:25,Bronze:7}, desc:"Good mix — mostly Gold & Elite" },
  { id:"gold",    name:"Gold Pack",      emoji:"🥇", cost:2500, count:5, col1:"#B8860B", col2:"#FFD700",
    weights:{Diamond:5,Legend:15,Elite:55,Gold:25,Silver:0,Bronze:0}, desc:"Guaranteed Elite or better" },
  { id:"diamond", name:"Diamond Pack",   emoji:"💎", cost:5000, count:5, col1:"#003a5c", col2:"#00CFFF",
    weights:{Diamond:20,Legend:50,Elite:30,Gold:0,Silver:0,Bronze:0}, desc:"High Legend & Diamond chance" },
  { id:"legend",  name:"Legend Pack",    emoji:"👑", cost:8000, count:5, col1:"#2d0050", col2:"#FF00FF",
    weights:{Diamond:40,Legend:55,Elite:5,Gold:0,Silver:0,Bronze:0}, desc:"Premium — mostly Legends & Diamonds" },
  { id:"era90",   name:"90s Legends",    emoji:"🔥", cost:2000, count:5, col1:"#8B0000", col2:"#FF4500",
    weights:{Diamond:5,Legend:15,Elite:40,Gold:30,Silver:10,Bronze:0}, era:"90s", desc:"From the 90s golden era" },
  { id:"era80",   name:"Showtime Pack",  emoji:"🕺", cost:2000, count:5, col1:"#00008B", col2:"#FF00FF",
    weights:{Diamond:5,Legend:15,Elite:40,Gold:30,Silver:10,Bronze:0}, era:"80s", desc:"80s superstars" },
  { id:"era2020s",name:"Next Gen Pack",  emoji:"🚀", cost:2000, count:5, col1:"#001a2e", col2:"#00CFFF",
    weights:{Diamond:5,Legend:12,Elite:40,Gold:35,Silver:8,Bronze:0}, era:"2020s", desc:"Current stars" },
];

// ─── Game simulation ──────────────────────────────────────────────────────────
function calcAbilityBonus(player, situation) {
  let bonus = 0;
  const abs = player.abilities || [];
  if (situation === "q4" && abs.includes("Clutch Gene")) bonus += 5;
  if (situation === "three" && abs.includes("Pure Shooter")) bonus += 3;
  if (situation === "post" && abs.includes("Interior Beast")) bonus += 3;
  if (abs.includes("Unstoppable")) bonus += 2;
  if (abs.includes("GOAT Mode")) bonus += 5;
  return bonus;
}

const PLAY_TYPES = [
  { label:"drains a THREE!", type:"three", pts:3, prob:0.28, emoji:"🎯" },
  { label:"DUNKS on him!", type:"dunk", pts:2, prob:0.22, emoji:"💥" },
  { label:"hits the mid-range", type:"mid", pts:2, prob:0.25, emoji:"🎻" },
  { label:"drives and scores", type:"drive", pts:2, prob:0.20, emoji:"⚡" },
  { label:"drops in the floater", type:"float", pts:2, prob:0.15, emoji:"🫧" },
  { label:"sky hook!", type:"hook", pts:2, prob:0.12, emoji:"🌙" },
  { label:"putback slam!", type:"put", pts:2, prob:0.08, emoji:"🔥" },
];

const STOP_TYPES = [
  { label:"gets BLOCKED!", type:"block", emoji:"🚫" },
  { label:"STEALS IT!", type:"steal", emoji:"🦅" },
  { label:"forces the turnover", type:"turn", emoji:"↩️" },
];

function runGame(myRoster, oppRoster, chemBonus=0, arenaBoost=0) {
  const plays = [];
  let myTotal=0, oppTotal=0;

  for (let q=1; q<=4; q++) {
    let qMy=0, qOpp=0;
    const possCount = 22 + Math.floor(Math.random()*6);
    const isFourth = q===4;

    for (let p=0; p<possCount; p++) {
      // MY possession
      const actor = myRoster[Math.floor(Math.random()*myRoster.length)];
      const playT = PLAY_TYPES[Math.floor(Math.random()*PLAY_TYPES.length)];
      const abilBonus = calcAbilityBonus(actor, isFourth?"q4":playT.type) + arenaBoost;
      const baseChance = (actor.ovr + chemBonus*0.6 + abilBonus) / 160;
      if (Math.random() < baseChance * 0.7) {
        qMy += playT.pts;
        if (Math.random() < 0.2) {
          plays.push({ q, text:`${actor.name} ${playT.label}`, side:"my", player:actor, pts:playT.pts, emoji:playT.emoji, big: actor.ovr>=93 });
        }
      } else {
        const stop = STOP_TYPES[Math.floor(Math.random()*STOP_TYPES.length)];
        if (Math.random() < 0.07) plays.push({ q, text:`${actor.name} ${stop.label}`, side:"stop", player:actor, emoji:stop.emoji });
      }

      // OPP possession
      const oActor = oppRoster[Math.floor(Math.random()*oppRoster.length)];
      const oPlay = PLAY_TYPES[Math.floor(Math.random()*PLAY_TYPES.length)];
      const oChance = (oActor.ovr + (isFourth?calcAbilityBonus(oActor,"q4"):0)) / 165;
      if (Math.random() < oChance * 0.65) {
        qOpp += oPlay.pts;
        if (Math.random() < 0.15) plays.push({ q, text:`${oActor.name} ${oPlay.label}`, side:"opp", player:oActor, pts:oPlay.pts, emoji:oPlay.emoji });
      }
    }
    myTotal+=qMy; oppTotal+=qOpp;
    plays.push({ q, text:`End of Q${q}`, side:"quarter", myScore:myTotal, oppScore:oppTotal });
  }

  // Overtime
  if (myTotal===oppTotal) {
    const otMy=Math.floor(Math.random()*8)+4, otOpp=Math.floor(Math.random()*8)+4;
    myTotal+=otMy; oppTotal+=otOpp;
    plays.push({ q:5, text:"OVERTIME!", side:"quarter", myScore:myTotal, oppScore:oppTotal });
  }

  const win = myTotal > oppTotal;
  const margin = Math.abs(myTotal-oppTotal);
  const reward = win ? 600+Math.floor(Math.random()*400)+(margin>15?300:0) : 180;
  return { myTotal, oppTotal, plays, win, reward, margin };
}

function makeOppTeam(difficulty, playerTeamOvr=70) {
  // Opponent scales with the PLAYER's actual team OVR, not just games played.
  // Early game (OVR ~65-74): face Bronze/Silver teams — winnable
  // Mid game  (OVR ~75-85): face Gold/Elite teams — competitive
  // Late game (OVR ~86+):   face Elite/Legend teams — tough
  // difficulty adds a small additional bump per win streak

  // Base OVR target = player team OVR + small difficulty offset, capped
  const baseTarget = Math.min(playerTeamOvr + difficulty * 2, 98);
  const spread = 8; // opp players within this OVR range of target

  const pool = PLAYERS.filter(p => {
    return p.ovr >= (baseTarget - spread) && p.ovr <= (baseTarget + spread);
  });

  // Fallback: widen spread if pool too small
  const finalPool = pool.length >= 8 ? pool :
    PLAYERS.filter(p => p.ovr >= (baseTarget - 14) && p.ovr <= (baseTarget + 6));

  const used=new Set(); const team=[];
  let tries=0;
  while(team.length<5 && tries<200){
    tries++;
    const p=finalPool[Math.floor(Math.random()*finalPool.length)];
    if(p && !used.has(p.id)){used.add(p.id);team.push(p);}
  }
  return team;
}

const OPP_NAMES = ["Miami Heat","Boston Celtics","Chicago Bulls","LA Lakers","Golden State Warriors",
  "San Antonio Spurs","New York Knicks","Phoenix Suns","Dallas Mavericks","Denver Nuggets",
  "Milwaukee Bucks","Brooklyn Nets","Philadelphia 76ers","Atlanta Hawks","Memphis Grizzlies"];

// ─── Weighted pack pull ───────────────────────────────────────────────────────
function weightedPull(pool, weights) {
  const buckets={Diamond:[],Legend:[],"Elite":[],Star:[],Common:[]};
  pool.forEach(p=>{if(buckets[p.rarity])buckets[p.rarity].push(p);});
  const total=Object.values(weights).reduce((s,v)=>s+v,0);
  let rand=Math.random()*total;
  let chosen="Bronze";
  for(const[r,w] of Object.entries(weights)){rand-=w;if(rand<=0){chosen=r;break;}}
  let bucket=buckets[chosen];
  if(!bucket||bucket.length===0){
    for(const r of["Gold","Silver","Bronze","Elite","Legend","Diamond"]){if(buckets[r]?.length>0){bucket=buckets[r];break;}}
  }
  return bucket[Math.floor(Math.random()*bucket.length)];
}

function openPack(def, ownedIds) {
  const pool = def.era ? PLAYERS.filter(p=>p.era===def.era) : PLAYERS;
  const pulled=[]; const seen=new Set();
  let tries=0;
  while(pulled.length<def.count&&tries<300){
    tries++;
    const p=weightedPull(pool,def.weights);
    if(p&&!seen.has(p.id)){seen.add(p.id);pulled.push({...p,isNew:!ownedIds.has(p.id)});}
  }
  return pulled;
}

// ─── Upgrade tiers ───────────────────────────────────────────────────────────
const UPGRADE_TIERS = [
  {tier:1,label:"Bronze+", ovrBoost:2, color:"#CD7F32", costMult:0.4},
  {tier:2,label:"Silver+", ovrBoost:4, color:"#C0C0C0", costMult:0.9},
  {tier:3,label:"Gold+",   ovrBoost:7, color:"#FFD700", costMult:2.0},
  {tier:4,label:"Diamond+",ovrBoost:10,color:"#00CFFF", costMult:4.0},
  {tier:5,label:"LEGEND+", ovrBoost:14,color:"#FF00FF", costMult:9.0},
];

// ─── Daily Challenges ────────────────────────────────────────────────────────
const ALL_CHALLENGES = [
  {id:"w1",   desc:"Win 1 game",          type:"win",    target:1,  reward:400, rt:"coins"},
  {id:"w3",   desc:"Win 3 games",         type:"win",    target:3,  reward:1000,rt:"coins"},
  {id:"w5",   desc:"Win 5 games",         type:"win",    target:5,  reward:"silver",rt:"pack"},
  {id:"s100", desc:"Score 100+ pts",      type:"score",  target:100,reward:600, rt:"coins"},
  {id:"s120", desc:"Score 120+ pts",      type:"score",  target:120,reward:1200,rt:"coins"},
  {id:"own15",desc:"Own 15 players",      type:"own",    target:15, reward:500, rt:"coins"},
  {id:"own30",desc:"Own 30 players",      type:"own",    target:30, reward:1200,rt:"coins"},
  {id:"p3",   desc:"Open 3 packs",        type:"packs",  target:3,  reward:"bronze",rt:"pack"},
  {id:"ovr90",desc:"Team OVR 90+",        type:"tovr",   target:90, reward:800, rt:"coins"},
  {id:"leg1", desc:"Own a Legend",         type:"legend", target:1,  reward:1500,rt:"coins"},
  {id:"dia1", desc:"Own a Diamond",        type:"diamond",target:1,  reward:3000,rt:"coins"},
];
function getTodayChallenges() {
  const d=new Date(); const seed=d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
  const i=seed%ALL_CHALLENGES.length;
  return [ALL_CHALLENGES[i%ALL_CHALLENGES.length], ALL_CHALLENGES[(i+3)%ALL_CHALLENGES.length], ALL_CHALLENGES[(i+6)%ALL_CHALLENGES.length]];
}
function getTodaySeed(){const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();}

// ─── Achievements ────────────────────────────────────────────────────────────
const ACHIEVEMENTS = [
  {id:"first_w",  name:"First Blood",    desc:"Win your first game",      emoji:"🏆", check:s=>s.wins>=1},
  {id:"wins10",   name:"On a Roll",      desc:"Win 10 games",             emoji:"🔥", check:s=>s.wins>=10},
  {id:"wins50",   name:"Dynasty Builder",desc:"Win 50 games",             emoji:"👑", check:s=>s.wins>=50},
  {id:"legend",   name:"Legend Status",  desc:"Own a Legend player",      emoji:"🌟", check:s=>s.legendCount>=1},
  {id:"diamond",  name:"Diamond Club",   desc:"Own a Diamond player",     emoji:"💎", check:s=>s.diamondCount>=1},
  {id:"full5",    name:"Starting 5",     desc:"Fill lineup to 5",         emoji:"5️⃣", check:s=>s.lineupFull},
  {id:"own50",    name:"Collector",      desc:"Own 50 players",           emoji:"📦", check:s=>s.ownedCount>=50},
  {id:"chem",     name:"Chemistry",      desc:"Activate a chem bonus",    emoji:"⚗️", check:s=>s.chemActive},
  {id:"upgrade",  name:"Power Up",       desc:"Upgrade a player",         emoji:"⬆️", check:s=>s.upgrades>=1},
  {id:"season",   name:"Season Champ",   desc:"Win a full season",        emoji:"🥇", check:s=>s.seasonsWon>=1},
  {id:"champ",    name:"Champion",       desc:"Win the Championship",     emoji:"🏅", check:s=>s.champsWon>=1},
  {id:"daily3",   name:"Daily Grinder",  desc:"Complete 3 daily tasks",   emoji:"📅", check:s=>s.dailyDone>=3},
];

// Static splash stars — pre-computed to avoid Math.random in render
const SPLASH_STARS = [
  {x:5,y:12,big:false,op:0.2,dur:2.1,delay:0},{x:15,y:35,big:true,op:0.35,dur:1.8,delay:0.3},
  {x:28,y:8,big:false,op:0.15,dur:2.5,delay:0.7},{x:42,y:22,big:false,op:0.28,dur:1.6,delay:0.1},
  {x:55,y:45,big:true,op:0.4,dur:2.2,delay:0.9},{x:68,y:18,big:false,op:0.2,dur:1.9,delay:0.4},
  {x:78,y:60,big:false,op:0.18,dur:2.4,delay:1.1},{x:90,y:30,big:true,op:0.32,dur:1.7,delay:0.6},
  {x:12,y:70,big:false,op:0.22,dur:2.0,delay:0.2},{x:35,y:85,big:true,op:0.38,dur:1.5,delay:0.8},
  {x:50,y:75,big:false,op:0.16,dur:2.3,delay:1.3},{x:65,y:90,big:false,op:0.25,dur:1.8,delay:0.5},
  {x:82,y:80,big:true,op:0.3,dur:2.1,delay:1.0},{x:95,y:55,big:false,op:0.2,dur:1.6,delay:0.3},
  {x:8,y:50,big:false,op:0.14,dur:2.6,delay:1.5},{x:22,y:92,big:true,op:0.35,dur:1.9,delay:0.7},
  {x:45,y:5,big:false,op:0.28,dur:2.0,delay:0.2},{x:72,y:40,big:false,op:0.18,dur:1.7,delay:1.2},
  {x:88,y:10,big:true,op:0.4,dur:2.3,delay:0.4},{x:33,y:60,big:false,op:0.22,dur:1.5,delay:0.9},
  {x:60,y:28,big:false,op:0.16,dur:2.4,delay:1.4},{x:18,y:18,big:true,op:0.3,dur:1.8,delay:0.6},
  {x:75,y:72,big:false,op:0.2,dur:2.1,delay:0.1},{x:40,y:48,big:false,op:0.25,dur:1.6,delay:1.0},
  {x:92,y:88,big:true,op:0.35,dur:2.0,delay:0.5},{x:3,y:78,big:false,op:0.18,dur:2.2,delay:0.8},
  {x:58,y:62,big:false,op:0.22,dur:1.9,delay:1.3},{x:26,y:42,big:true,op:0.38,dur:1.7,delay:0.3},
  {x:85,y:25,big:false,op:0.16,dur:2.5,delay:1.1},{x:47,y:95,big:false,op:0.28,dur:1.6,delay:0.7},
];


// ─── Trade Deals ─────────────────────────────────────────────────────────────
const TRADE_DEALS = [
  { id:"t1", give:{ rarity:"Bronze",   count:3 }, get:{ rarity:"Gold" },     label:"3 Commons → 1 Star",     emoji:"⬆️" },
  { id:"t2", give:{ rarity:"Gold",     count:3 }, get:{ rarity:"Elite" }, label:"3 Stars → 1 All-Star",   emoji:"⭐" },
  { id:"t3", give:{ rarity:"Elite", count:3 }, get:{ rarity:"Legend" },   label:"3 All-Stars → 1 Legend", emoji:"👑" },
  { id:"t4", give:{ rarity:"Legend",   count:2 }, get:{ rarity:"Diamond" },  label:"2 Legends → 1 Diamond",  emoji:"💎" },
  { id:"t5", give:{ rarity:"Bronze",   count:5 }, get:"coins", coins:600,    label:"5 Commons → 🪙600",       emoji:"🪙" },
  { id:"t6", give:{ rarity:"Gold",     count:3 }, get:"coins", coins:1800,   label:"3 Stars → 🪙1800",        emoji:"🪙" },
  { id:"t7", give:{ rarity:"Elite", count:2 }, get:"coins", coins:3500,   label:"2 All-Stars → 🪙3500",    emoji:"🪙" },
];

// ─── Tutorial Steps ───────────────────────────────────────────────────────────
const TUTORIAL_STEPS = [
  { title:"Welcome to NBA Dynasty!", emoji:"👋", body:"You are the coach and GM of your own NBA franchise. Collect legends from every era, build chemistry, win games, and build a dynasty.", tip:null },
  { title:"Your Starting Roster",    emoji:"👥", body:"You start with 5 players across positions. Go to My Team to see your lineup. Tap any card to view stats, upgrade, or add to your starting 5.", tip:"Your PG is an All-Star — build around them!", tab:"team" },
  { title:"Open Packs",              emoji:"📦", body:"Go to Packs and spend coins to open card packs. Bronze packs are cheap. Legend packs have the best players. Watch for that NEW! badge.", tip:"You start with enough coins for a Silver Pack!", tab:"store" },
  { title:"Play Games",              emoji:"🏀", body:"Hit the Play tab and tap Find a Game. Watch your team compete on the mini-court in real time. Win to earn coins.", tip:"Winning earns 600-1000 coins. Losses still earn 180.", tab:"game" },
  { title:"Coaching Controls",       emoji:"⏱️", body:"During a game: use speed controls (🐢▶⚡), pause (⏸), call Timeouts, or Sub in fresh players. Quarter breaks give you time to adjust.", tip:"You get 2 Timeouts and 3 Subs per game." },
  { title:"Special Abilities",       emoji:"⚡", body:"Every player has unique abilities. Clutch Gene gives +5 OVR in Q4. Pure Shooter hits more threes. GOAT Mode is the rarest boost — only Diamond players have it.", tip:"Check abilities in a player card modal." },
  { title:"Team Chemistry",          emoji:"⚗️", body:"Stack players from the same era or team for chemistry bonuses. A full 90s Bulls lineup gives +10 OVR. A full Diamond lineup gives +15!", tip:"Chemistry stacks on top of your team OVR." },
  { title:"Upgrade Players",         emoji:"⬆️", body:"Tap any card you own and use Upgrade to boost their OVR. 5 tiers from Bronze+ to LEGEND+. Upgrade your Arena Locker Room to get discounts.", tip:"LEGEND+ gives +14 OVR on top of base." },
  { title:"Trade System",            emoji:"🔄", body:"In the Daily tab, use the Trade Desk to swap duplicate players for better ones or coins. 3 Commons becomes a Star. 3 Stars becomes an All-Star.", tip:"Trading is the fastest way to upgrade without packs.", tab:"daily" },
  { title:"Season Mode",             emoji:"🏆", body:"Start a 10-game season in the Season tab. Win 6+ to reach the Playoffs. Win the Finals to earn a Legend Pack and 8,000 coins!", tip:"Dont start a season until your team OVR is 85+.", tab:"season" },
  { title:"Build Your Arena",        emoji:"🏟️", body:"Arena upgrades give permanent boosts. Scoreboard adds coin bonuses. Crowd boosts your home OVR. Court Design adds visual prestige.", tip:"Start with Scoreboard — it pays for itself fast.", tab:"arena" },
  { title:"You are Ready!",          emoji:"🔥", body:"Open a pack, build your lineup, and win your first game. The dynasty starts now.", tip:null, cta:"Lets Play!" },
];


// ─── Ranked League System ────────────────────────────────────────────────────
const RANKED_LEAGUES = [
  { id:"bronze_l",  name:"Bronze League",   emoji:"🥉", minWins:0,   maxWins:9,   reward:400,  packReward:"bronze",  color:"#CD7F32" },
  { id:"silver_l",  name:"Silver League",   emoji:"🥈", minWins:10,  maxWins:24,  reward:800,  packReward:"silver",  color:"#9DB4C0" },
  { id:"gold_l",    name:"Gold League",     emoji:"🥇", minWins:25,  maxWins:49,  reward:1500, packReward:"gold",    color:"#FF8C42" },
  { id:"elite_l",   name:"Elite League",    emoji:"⭐", minWins:50,  maxWins:99,  reward:3000, packReward:"diamond", color:"#C77DFF" },
  { id:"legend_l",  name:"Legend League",   emoji:"👑", minWins:100, maxWins:199, reward:6000, packReward:"legend",  color:"#FFD700" },
  { id:"diamond_l", name:"Diamond League",  emoji:"💎", minWins:200, maxWins:999, reward:10000,packReward:"legend",  color:"#00CFFF" },
];
function getLeague(wins) {
  return RANKED_LEAGUES.slice().reverse().find(l => wins >= l.minWins) || RANKED_LEAGUES[0];
}
function getNextLeague(wins) {
  return RANKED_LEAGUES.find(l => wins < l.maxWins && wins >= l.minWins) 
    ? RANKED_LEAGUES[RANKED_LEAGUES.findIndex(l=>wins>=l.minWins&&wins<l.maxWins)+1] || null
    : null;
}

// ─── Win Streak Bonuses ───────────────────────────────────────────────────────
const STREAK_BONUSES = [
  { streak:3,  label:"3-Game Streak! 🔥",   coinBonus:300,  packBonus:null },
  { streak:5,  label:"5-Game Streak! 💥",   coinBonus:600,  packBonus:"bronze" },
  { streak:10, label:"10-Game Streak! 🌟",  coinBonus:1500, packBonus:"silver" },
  { streak:15, label:"15-Game Streak! 👑",  coinBonus:3000, packBonus:"gold" },
  { streak:25, label:"25-Game Streak! 💎",  coinBonus:6000, packBonus:"diamond" },
];
function getStreakBonus(streak) {
  return [...STREAK_BONUSES].reverse().find(b => streak === b.streak) || null;
}

// ─── Limited-Time Events ──────────────────────────────────────────────────────
// Seeded by week number so they rotate automatically
const EVENT_POOL = [
  { id:"e1",  name:"90s Throwback",      emoji:"🔥", desc:"Earn 2x coins from wins this weekend", type:"coinBoost",  mult:2.0,  packId:"era90",    duration:"Weekend" },
  { id:"e2",  name:"Showtime Special",   emoji:"🕺", desc:"80s Pack drop rate doubled",           type:"packBoost",  era:"80s", packId:"era80",    duration:"48 Hours" },
  { id:"e3",  name:"Next Gen Spotlight", emoji:"🚀", desc:"2020s stars — elevated pull rates",    type:"packBoost",  era:"2020s",packId:"era2020s", duration:"Weekend" },
  { id:"e4",  name:"Legend Hunt",        emoji:"👑", desc:"Win 5 games for a free Gold Pack",     type:"winChallenge",target:5, packId:"gold",     duration:"48 Hours" },
  { id:"e5",  name:"Diamond Rush",       emoji:"💎", desc:"Open 3 packs, get a free Silver Pack", type:"packChallenge",target:3,packId:"silver",   duration:"Weekend" },
  { id:"e6",  name:"Rivalry Week",       emoji:"⚔️", desc:"Beat your rival for a Gold Pack",      type:"rivalChallenge",packId:"gold",            duration:"72 Hours" },
  { id:"e7",  name:"Slam Dunk Contest",  emoji:"💥", desc:"Score 130+ pts in a game for 2000 coins",type:"scoreChallenge",target:130,coins:2000,  duration:"48 Hours" },
  { id:"e8",  name:"Veteran's Weekend",  emoji:"📺", desc:"Earn 50% more coins with 60s/70s players",type:"eraBoost",eras:["60s","70s"],mult:1.5,  duration:"Weekend" },
  { id:"e9",  name:"Perfect Defense",    emoji:"🔒", desc:"Hold opp under 90 pts for 1500 coins", type:"defenseChallenge",target:90,coins:1500,    duration:"48 Hours" },
  { id:"e10", name:"Dynasty Builder",    emoji:"🏆", desc:"Win a season for a Diamond Pack",       type:"seasonChallenge",packId:"diamond",        duration:"72 Hours" },
];
function getActiveEvents(seed) {
  // 2 events active at a time, rotate by week
  const i = seed % EVENT_POOL.length;
  return [EVENT_POOL[i % EVENT_POOL.length], EVENT_POOL[(i+4) % EVENT_POOL.length]];
}
function getWeekSeed() {
  const d = new Date();
  return Math.floor((d.getFullYear()*52 + Math.floor((d.getMonth()*4.33+d.getDate()/7))));
}

// ─── Weekly Challenges ────────────────────────────────────────────────────────
const WEEKLY_CHALLENGE_POOL = [
  { id:"wc1",  desc:"Win 10 games this week",          type:"wins",   target:10,  reward:2000,   rt:"coins" },
  { id:"wc2",  desc:"Win 20 games this week",          type:"wins",   target:20,  reward:4000,   rt:"coins" },
  { id:"wc3",  desc:"Score 110+ in 3 games",           type:"big_score", target:3,reward:"silver",rt:"pack" },
  { id:"wc4",  desc:"Open 5 packs",                    type:"packs",  target:5,   reward:1500,   rt:"coins" },
  { id:"wc5",  desc:"Win with team OVR 85+",           type:"ovr_win",target:85,  reward:2500,   rt:"coins" },
  { id:"wc6",  desc:"Upgrade 3 players",               type:"upgrades",target:3,  reward:"silver",rt:"pack" },
  { id:"wc7",  desc:"Reach a win streak of 5",         type:"streak", target:5,   reward:"gold",  rt:"pack" },
  { id:"wc8",  desc:"Win 5 games in a row",            type:"streak", target:5,   reward:3000,   rt:"coins" },
  { id:"wc9",  desc:"Complete a full season",          type:"season", target:1,   reward:"gold",  rt:"pack" },
  { id:"wc10", desc:"Own 20 unique players",           type:"own",    target:20,  reward:2000,   rt:"coins" },
  { id:"wc11", desc:"Beat your rival 3 times",         type:"rival",  target:3,   reward:"gold",  rt:"pack" },
  { id:"wc12", desc:"Win 3 games without a sub",       type:"no_sub", target:3,   reward:1800,   rt:"coins" },
];
function getWeeklyChallenges(seed) {
  const i = seed % WEEKLY_CHALLENGE_POOL.length;
  return [
    WEEKLY_CHALLENGE_POOL[i % WEEKLY_CHALLENGE_POOL.length],
    WEEKLY_CHALLENGE_POOL[(i+4) % WEEKLY_CHALLENGE_POOL.length],
    WEEKLY_CHALLENGE_POOL[(i+8) % WEEKLY_CHALLENGE_POOL.length],
  ];
}

// ─── Rival System ────────────────────────────────────────────────────────────
const RIVAL_TEAMS = [
  { name:"The Enforcers",   emoji:"💪", ovr:72, taunt:"Think you can keep up with us?",   col1:"#8B0000", col2:"#FFD700" },
  { name:"Street Kings",    emoji:"👑", ovr:78, taunt:"You call that a team?",             col1:"#1a1a2e", col2:"#C77DFF" },
  { name:"The Dynasty",     emoji:"🏆", ovr:84, taunt:"We built this game.",               col1:"#003a5c", col2:"#00CFFF" },
  { name:"Elite Squad",     emoji:"⭐", ovr:88, taunt:"Almost good enough. Almost.",       col1:"#2d0050", col2:"#FF00FF" },
  { name:"Legend Killers",  emoji:"💀", ovr:92, taunt:"Legends fall. We never do.",        col1:"#0a0a0a", col2:"#FF4D4D" },
  { name:"Untouchables",    emoji:"💎", ovr:96, taunt:"You cant stop what you cant see.",  col1:"#001a2e", col2:"#00CFFF" },
];
function getRival(teamOvr) {
  // Rival is always ~5-8 OVR stronger than you — just out of reach
  const target = teamOvr + 6;
  return RIVAL_TEAMS.reduce((best, r) =>
    Math.abs(r.ovr - target) < Math.abs(best.ovr - target) ? r : best
  );
}

// ─── Draft Mode ───────────────────────────────────────────────────────────────
const DRAFT_BUDGET = 12000; // coins to spend on a draft team
function buildDraftPool() {
  // 15 random players shown, pick 5 within budget
  const shuffled = [...PLAYERS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 15);
}

const SAVE_KEY = "nba-dynasty-v2";
function loadSave(){
  try{const v=localStorage.getItem(SAVE_KEY);return v?JSON.parse(v):null;}
  catch(e){return null;}
}
function writeSave(d){
  try{localStorage.setItem(SAVE_KEY,JSON.stringify(d));}
  catch(e){}
}

function randomStartingFive() {
  // NBA Live Mobile style: start with mostly Bronze/Silver with one Gold
  // OVR range ~63-80. Team feels incomplete — you NEED to open packs.
  // PG: Gold (best player, builds excitement), rest Bronze/Silver
  const tierMap = { PG:"Gold", SG:"Silver", SF:"Silver", PF:"Bronze", C:"Bronze" };
  const result=[]; const used=new Set();
  for(const pos of POSITIONS){
    const target = tierMap[pos];
    let pool = PLAYERS.filter(p=>p.pos===pos && p.rarity===target && !used.has(p.id));
    // Fallback to Silver, then Bronze
    if(!pool.length) pool = PLAYERS.filter(p=>p.pos===pos && p.rarity==="Silver" && !used.has(p.id));
    if(!pool.length) pool = PLAYERS.filter(p=>p.pos===pos && p.rarity==="Bronze" && !used.has(p.id));
    if(!pool.length) pool = PLAYERS.filter(p=>p.pos===pos && !used.has(p.id));
    if(pool.length>0){
      const pick=pool[Math.floor(Math.random()*pool.length)];
      result.push(pick.id); used.add(pick.id);
    }
  }
  return result;
}

// Called once at startup so ownedIds and lineupIds are always in sync
const INITIAL_FIVE = randomStartingFive();


/* ─── Pixel Sprite Renderer ────────────────────────────────────────────────*/
const SKIN_TONES = {
  light:  { base:"#f4d5b0", shadow:"#d4a870", hi:"rgba(255,255,255,0.35)" },
  medium: { base:"#c8864a", shadow:"#a06030", hi:"rgba(255,255,255,0.2)"  },
  tan:    { base:"#e0b080", shadow:"#b88040", hi:"rgba(255,255,255,0.25)" },
  brown:  { base:"#8B5E3C", shadow:"#6a3f20", hi:"rgba(255,255,255,0.18)" },
  dark:   { base:"#4a2a14", shadow:"#2a160a", hi:"rgba(255,255,255,0.15)" },
};

// Pixel grid per position + build (8 cols x 15 rows, letters = color keys)
// S=skin H=hair J=jersey1 K=jersey2 O=shoe W=sock B=ball
const SPRITE_GRIDS = {
  PG: { // dribbling
    slim:    [[0,0,"H","H","H","H",0,0],[0,"H","S","S","S","S",0,0],[0,"S","S","S","S","S",0,0],[0,0,"S","S","S","S",0,0],[0,0,"S","S","S",0,0,0],[0,0,"J","J","J","J",0,0],["S",0,"J","J","J","J","J",0],[0,"J","K","J","J","K","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J",0,0],[0,"J","J",0,0,"J","J",0],[0,"J","J",0,"J","J",0,0],[0,"W","W",0,0,"W","W",0],[0,"O","O",0,0,"O","O",0],[0,"O","O",0,0,"O","O","B"]],
    athletic:[[0,0,"H","H","H","H","H",0],[0,"H","S","S","S","S","H",0],[0,"S","S","S","S","S","S",0],[0,"S","S","S","S","S","S",0],[0,0,"S","S","S","S",0,0],[0,"J","J","J","J","J","J",0],["S","J","J","J","J","J","J","S"],[0,"J","K","J","J","K","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J",0,0,"J","J",0],[0,"J","J",0,"J","J","J",0],[0,"W","W",0,0,"W","W",0],[0,"O","O",0,0,"O","O",0],[0,"O","O",0,0,"O","O","B"]],
    stocky:  [["H","H","H","H","H","H","H","H"],["S","S","S","S","S","S","S","S"],["S","S","S","S","S","S","S","S"],["S","S","S","S","S","S","S","S"],[0,"S","S","S","S","S","S",0],["J","J","J","J","J","J","J","J"],["J","J","J","J","J","J","J","J"],["J","K","J","J","J","J","K","J"],["J","J","J","J","J","J","J","J"],["J","J","J","J","J","J","J","J"],[0,"J","J",0,0,"J","J",0],[0,"J","J",0,"J","J","J",0],["W","W","W",0,0,"W","W","W"],["O","O","O",0,0,"O","O","O"],["O","O","O",0,0,"O","O","B"]],
    tall:    [[0,0,"H","H","H","H",0,0],[0,"H","S","S","S","S","H",0],[0,"S","S","S","S","S","S",0],[0,"S","S","S","S","S","S",0],[0,0,"S","S","S","S",0,0],[0,"J","J","J","J","J","J",0],["S","J","J","J","J","J","J","S"],[0,"J","K","J","J","K","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J",0,"J","J","J",0],[0,"W","W",0,0,"W","W",0],["O","O","O",0,0,"O","O","O"],["O","O","O",0,0,"O","O","B"]],
  },
  SG: { // shooting form
    slim:    [[0,0,"H","H","H","H",0,0],[0,"H","S","S","S","S",0,0],[0,"S","S","S","S","S",0,0],[0,"S","S","S","S","S",0,0],[0,0,"S","S","S","S",0,0],["S",0,"J","J","J","J",0,"S"],["S","J","J","J","J","J","J",0],[0,"J","K","J","J","K","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J",0,0,"J","J",0],["S","J","J",0,0,"J","J",0],[0,"W","W",0,0,"W","W",0],[0,"O","O",0,0,"O","O",0],["O","O","O",0,0,"O","O",0]],
    athletic:[[0,0,"H","H","H","H",0,0],[0,"H","S","S","S","S","H",0],[0,"S","S","S","S","S","S",0],[0,"S","S","S","S","S","S",0],[0,0,"S","S","S","S",0,0],["S",0,"J","J","J","J",0,"S"],["S","J","J","J","J","J","J","S"],[0,"J","K","J","J","K","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J",0,0,"J","J",0],["S","J","J",0,0,"J","J","S"],[0,"W","W",0,0,"W","W",0],[0,"O","O",0,0,"O","O",0],["O","O","O",0,0,"O","O",0]],
    stocky:  [["H","H","H","H","H","H","H","H"],["S","S","S","S","S","S","S","S"],["S","S","S","S","S","S","S","S"],["S","S","S","S","S","S","S","S"],[0,"S","S","S","S","S","S",0],["S","J","J","J","J","J","J","S"],["J","J","J","J","J","J","J","J"],["J","K","J","J","J","J","K","J"],["J","J","J","J","J","J","J","J"],["J","J","J","J","J","J","J","J"],[0,"J","J",0,0,"J","J",0],["S","J","J",0,0,"J","J","S"],["W","W","W",0,0,"W","W","W"],["O","O","O",0,0,"O","O","O"],["O","O","O",0,0,"O","O",0]],
    tall:    [[0,0,"H","H","H","H",0,0],[0,"H","S","S","S","S","H",0],[0,"S","S","S","S","S","S",0],[0,"S","S","S","S","S","S",0],[0,0,"S","S","S","S",0,0],["S",0,"J","J","J","J",0,"S"],["S","J","J","J","J","J","J","S"],[0,"J","K","J","J","K","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],["S","J","J",0,0,"J","J","S"],[0,"W","W",0,0,"W","W",0],["O","O","O",0,0,"O","O","O"],["O","O","O",0,0,"O","O",0]],
  },
  SF: { // driving
    slim:    [[0,0,0,"H","H","H",0,0],[0,0,"H","S","S","S",0,0],[0,0,"S","S","S","S",0,0],[0,0,"S","S","S","S",0,0],[0,0,0,"S","S","S",0,0],[0,"S","J","J","J","J",0,0],["S","J","J","J","J","J","J",0],[0,"J","K","J","J","K","J",0],[0,"J","J","J","J","J","J",0],[0,0,"J","J","J","J","J","S"],[0,0,"J","J",0,"J","J",0],[0,"J","J","J",0,0,"J","J"],[0,"W","W","W",0,0,"W","W"],[0,"O","O","O",0,0,"O","O"],["O","O","O","O",0,0,"O","O"]],
    athletic:[[0,0,0,"H","H","H","H",0],[0,0,"H","S","S","S","H",0],[0,0,"S","S","S","S","S",0],[0,0,"S","S","S","S","S",0],[0,0,0,"S","S","S",0,0],[0,"S","J","J","J","J","J",0],["S","J","J","J","J","J","J",0],[0,"J","K","J","J","K","J",0],[0,"J","J","J","J","J","J",0],[0,0,"J","J","J","J","J","S"],[0,0,"J","J",0,"J","J",0],[0,"J","J","J",0,0,"J","J"],[0,"W","W","W",0,0,"W","W"],[0,"O","O","O",0,0,"O","O"],["O","O","O","O",0,0,"O","O"]],
    stocky:  [[0,0,"H","H","H","H","H",0],[0,"H","S","S","S","S","H",0],[0,"S","S","S","S","S","S",0],[0,"S","S","S","S","S","S",0],[0,0,"S","S","S","S",0,0],["S","J","J","J","J","J","J",0],["J","J","J","J","J","J","J","J"],["J","K","J","J","J","J","K","J"],["J","J","J","J","J","J","J","J"],[0,"J","J","J","J","J","J","S"],["J","J","J","J",0,"J","J",0],["J","J","J","J",0,0,"J","J"],["W","W","W","W",0,0,"W","W"],["O","O","O","O",0,0,"O","O"],["O","O","O","O",0,0,"O","O"]],
    tall:    [[0,0,0,"H","H","H","H",0],[0,0,"H","S","S","S","H",0],[0,0,"S","S","S","S","S",0],[0,0,"S","S","S","S","S",0],[0,0,0,"S","S","S",0,0],[0,"S","J","J","J","J","J",0],["S","J","J","J","J","J","J",0],[0,"J","K","J","J","K","J",0],[0,"J","J","J","J","J","J",0],[0,0,"J","J","J","J","J","S"],[0,0,"J","J","J","J","J",0],[0,"J","J","J",0,0,"J","J"],[0,"W","W","W",0,0,"W","W"],["O","O","O","O",0,0,"O","O"],["O","O","O","O",0,0,"O","O"]],
  },
  PF: { // post up
    slim:    [[0,0,"H","H","H","H",0,0],[0,"H","S","S","S","S","H",0],[0,"S","S","S","S","S","S",0],[0,"S","S","S","S","S","S",0],[0,0,"S","S","S","S",0,0],["S","J","J","J","J","J","J",0],["J","J","J","J","J","J","J","J"],["S","J","K","J","J","K","J","S"],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],["S","J","J",0,0,"J","J",0],[0,"J","J",0,0,"J","J",0],[0,"W","W",0,0,"W","W",0],["O","O","O",0,0,"O","O","O"],["O","O","O",0,0,"O","O","O"]],
    athletic:[[0,0,"H","H","H","H","H",0],[0,"H","S","S","S","S","H",0],[0,"S","S","S","S","S","S",0],[0,"S","S","S","S","S","S",0],[0,0,"S","S","S","S",0,0],["S","J","J","J","J","J","J","S"],["J","J","J","J","J","J","J","J"],["S","J","K","J","J","K","J","S"],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],["S","J","J",0,0,"J","J","S"],[0,"J","J",0,0,"J","J",0],[0,"W","W",0,0,"W","W",0],["O","O","O",0,0,"O","O","O"],["O","O","O",0,0,"O","O","O"]],
    stocky:  [["H","H","H","H","H","H","H","H"],["S","S","S","S","S","S","S","S"],["S","S","S","S","S","S","S","S"],["S","S","S","S","S","S","S","S"],[0,"S","S","S","S","S","S",0],["J","J","J","J","J","J","J","J"],["J","J","J","J","J","J","J","J"],["J","K","J","J","J","J","K","J"],["J","J","J","J","J","J","J","J"],["J","J","J","J","J","J","J","J"],["S","J","J",0,0,"J","J","S"],["J","J","J",0,0,"J","J","J"],["W","W","W",0,0,"W","W","W"],["O","O","O",0,0,"O","O","O"],["O","O","O",0,0,"O","O","O"]],
    tall:    [[0,0,"H","H","H","H",0,0],[0,"H","S","S","S","S","H",0],[0,"S","S","S","S","S","S",0],[0,"S","S","S","S","S","S",0],[0,0,"S","S","S","S",0,0],["S","J","J","J","J","J","J","S"],["J","J","J","J","J","J","J","J"],["S","J","K","J","J","K","J","S"],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],["S","J","J",0,0,"J","J","S"],[0,"W","W",0,0,"W","W",0],["O","O","O",0,0,"O","O","O"],["O","O","O",0,0,"O","O","O"]],
  },
  C: { // sky hook
    slim:    [[0,0,"H","H","H","H",0,0],[0,"H","S","S","S","S","H",0],[0,"S","S","S","S","S","S",0],[0,"S","S","S","S","S","S",0],[0,0,"S","S","S","S",0,0],[0,"S","J","J","J","J","S",0],["S","J","J","J","J","J","J","S"],["J","J","K","J","J","K","J","J"],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J",0,0,"J","J",0],[0,"W","W",0,0,"W","W",0],["O","O","O",0,0,"O","O","O"],["O","O","O",0,0,"O","O","O"]],
    athletic:[[0,0,"H","H","H","H",0,0],[0,"H","S","S","S","S","H",0],[0,"S","S","S","S","S","S",0],[0,"S","S","S","S","S","S",0],[0,0,"S","S","S","S",0,0],[0,"S","J","J","J","J","S",0],["S","J","J","J","J","J","J","S"],["J","J","K","J","J","K","J","J"],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J",0,0,"J","J",0],[0,"W","W",0,0,"W","W",0],["O","O","O",0,0,"O","O","O"],["O","O","O",0,0,"O","O","O"]],
    stocky:  [["H","H","H","H","H","H","H","H"],["S","S","S","S","S","S","S","S"],["S","S","S","S","S","S","S","S"],["S","S","S","S","S","S","S","S"],[0,"S","S","S","S","S","S",0],["J","S","J","J","J","J","S","J"],["J","J","J","J","J","J","J","J"],["J","J","K","J","J","K","J","J"],["J","J","J","J","J","J","J","J"],["J","J","J","J","J","J","J","J"],["J","J","J","J","J","J","J","J"],["J","J","J",0,0,"J","J","J"],["W","W","W",0,0,"W","W","W"],["O","O","O",0,0,"O","O","O"],["O","O","O",0,0,"O","O","O"]],
    tall:    [[0,0,"H","H","H","H",0,0],[0,"H","S","S","S","S","H",0],[0,"S","S","S","S","S","S",0],[0,"S","S","S","S","S","S",0],[0,0,"S","S","S","S",0,0],[0,"S","J","J","J","J","S",0],["S","J","J","J","J","J","J","S"],["J","J","K","J","J","K","J","J"],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"J","J","J","J","J","J",0],[0,"W","W",0,0,"W","W",0],["O","O","O",0,0,"O","O","O"],["O","O","O",0,0,"O","O","O"]],
  },
};

const HAIR_OVERLAYS = {
  bald:    [],
  short:   [],
  fade:    [[1,null,"H","H","H",null]],
  afro:    [[-1,null,"H","H","H","H","H",null],[0,"H","H","H","H","H","H","H"]],
  braids:  [[0,"H","H","H","H","H","H",null],[3,null,"H",null,null,"H",null,null]],
  headband:[[1,null,"K","K","K","K",null,null]],
};

function renderSprite(pl, boostedOvr, posColor) {
  const sp = pl.sprite || { skin:"medium", hair:"#1a1a1a", hairStyle:"short", build:"athletic" };
  const tone = SKIN_TONES[sp.skin] || SKIN_TONES.medium;
  const grids = SPRITE_GRIDS[pl.pos] || SPRITE_GRIDS.SF;
  const build = sp.build || "athletic";
  const grid = grids[build] || grids.athletic;
  const P = 5; // pixel size
  const sx = 58, sy = 22; // sprite origin on 180x266 card

  const colorMap = {
    S: tone.base, H: sp.hairStyle==="bald" ? tone.base : sp.hair,
    J: pl.col1, K: pl.col2==="#FFFFFF"?"#e8e8e8":pl.col2,
    O: "#1a1a1a", W: "#f0f0f0", B: "#e87722",
  };

  const pixels = [];
  grid.forEach((row, ri) => {
    (Array.isArray(row) ? row : []).forEach((cell, ci) => {
      if (!cell || cell === 0) return;
      const col = colorMap[cell];
      if (!col) return;
      const x = sx + ci * P, y = sy + ri * P;
      pixels.push(<rect key={`s${ri}-${ci}`} x={x+1} y={y+1} width={P} height={P} fill="rgba(0,0,0,0.3)"/>);
      pixels.push(<rect key={`p${ri}-${ci}`} x={x} y={y} width={P} height={P} fill={col}/>);
      if (cell==="S") pixels.push(<rect key={`h${ri}-${ci}`} x={x} y={y} width={2} height={2} fill={tone.hi}/>);
      if (cell==="J" && ri<8) pixels.push(<rect key={`j${ri}-${ci}`} x={x} y={y} width={P} height={1} fill="rgba(255,255,255,0.12)"/>);
    });
  });

  // Hair overlay for afro/braids/headband/fade
  const overlay = HAIR_OVERLAYS[sp.hairStyle] || [];
  overlay.forEach(([ri, ...cells]) => {
    cells.forEach((cell, ci) => {
      if (!cell) return;
      const col = cell==="K" ? (pl.col2==="#FFFFFF"?"#e8e8e8":pl.col2) : sp.hair;
      const x = sx + ci * P, y = sy + (ri) * P;
      pixels.push(<rect key={`ov${ri}-${ci}`} x={x} y={y} width={P} height={P} fill={col}/>);
    });
  });

  return <g>{pixels}</g>;
}

/* ─────────────────────────────────────────────────────────────────
   PLAYER CARD COMPONENT
───────────────────────────────────────────────────────────────────*/
function PlayerCard({ player, size=180, upgradeTier=0, showAbilities=true }) {
  const pl = player;
  const rc = RARITY_CONFIG[pl.rarity] || RARITY_CONFIG.Common;
  const boostedOvr = pl.ovr + (upgradeTier>0 ? UPGRADE_TIERS[upgradeTier-1].ovrBoost : 0);
  const w=size, h=Math.round(size*1.48);
  const isBig = size>=160;

  // Position-based color for the stat bar accents
  const posColor = {PG:"#00CFFF",SG:"#C77DFF",SF:"#FF8C42",PF:"#FF4D4D",C:"#FFD700"}[pl.pos]||"#ccc";

  const nameSize = pl.name.length > 16 ? Math.round(size*0.072) : Math.round(size*0.082);

  return (
    <svg width={w} height={h} viewBox="0 0 180 266" xmlns="http://www.w3.org/2000/svg" style={{display:"block",borderRadius:12}}>
      <defs>
        <linearGradient id={`cBg-${pl.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={pl.col1} stopOpacity="0.95"/>
          <stop offset="100%" stopColor={pl.col2=="#FFFFFF"?"#e0e0e0":pl.col2} stopOpacity="0.85"/>
        </linearGradient>
        <linearGradient id={`rBg-${pl.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(0,0,0,0)"/>
          <stop offset="100%" stopColor="rgba(0,0,0,0.92)"/>
        </linearGradient>
        <radialGradient id={`glow-${pl.id}`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={rc.color} stopOpacity="0.35"/>
          <stop offset="100%" stopColor={rc.color} stopOpacity="0"/>
        </radialGradient>
        <linearGradient id={`shine-${pl.id}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.18)"/>
          <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
        </linearGradient>
        <filter id={`gfx-${pl.id}`}>
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor={rc.glow} floodOpacity="0.7"/>
        </filter>
        <filter id={`tgfx-${pl.id}`}>
          <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="rgba(0,0,0,1)" floodOpacity="1"/>
        </filter>
        <clipPath id={`cClip-${pl.id}`}><rect width="180" height="266" rx="12" ry="12"/></clipPath>
        <pattern id={`dots-${pl.id}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="1" fill={rc.color} fillOpacity="0.15"/>
        </pattern>
      </defs>

      <g clipPath={`url(#cClip-${pl.id})`}>
        {/* Team color base */}
        <rect width="180" height="266" fill={`url(#cBg-${pl.id})`}/>
        {/* Dot pattern overlay */}
        <rect width="180" height="266" fill={`url(#dots-${pl.id})`}/>
        {/* Rarity glow */}
        <rect width="180" height="266" fill={`url(#glow-${pl.id})`}/>

        {/* Top rarity stripe */}
        <rect x="0" y="0" width="180" height="5" fill={rc.color} opacity="0.9"/>

        {/* OVR badge */}
        <circle cx="26" cy="28" r="22" fill="rgba(0,0,0,0.75)" filter={`url(#gfx-${pl.id})`}/>
        <circle cx="26" cy="28" r="22" fill="none" stroke={rc.color} strokeWidth="2"/>
        <text x="26" y="22" textAnchor="middle" fontFamily="'Arial Black',Impact,sans-serif"
          fontSize="16" fontWeight="900" fill={rc.color} filter={`url(#tgfx-${pl.id})`}>{boostedOvr}</text>
        <text x="26" y="33" textAnchor="middle" fontFamily="'Arial Black',sans-serif"
          fontSize="7" fill="rgba(255,255,255,0.6)" fontWeight="700">OVR</text>

        {/* POS badge */}
        <rect x="142" y="8" width="32" height="20" rx="5" fill={posColor} opacity="0.92"/>
        <text x="158" y="22" textAnchor="middle" fontFamily="'Arial Black',sans-serif"
          fontSize="10" fontWeight="900" fill="#000">{pl.pos}</text>

        {/* ERA badge */}
        <rect x="142" y="33" width="32" height="16" rx="4" fill="rgba(0,0,0,0.6)"/>
        <text x="158" y="44" textAnchor="middle" fontFamily="'Arial Black',sans-serif"
          fontSize="8" fontWeight="700" fill="rgba(255,255,255,0.7)">{pl.era}</text>

        {/* Player art area */}
        <rect x="0" y="0" width="180" height="185" fill="rgba(0,0,0,0.25)"/>
        {/* Pixel sprite rendered inline */}
        {renderSprite(pl, boostedOvr, posColor)}

        {/* Flames for high OVR */}
        {boostedOvr >= 93 && [28,42,56,70,84,98,112,126,140,154].map((fx,i)=>{
          const fh = 8+Math.sin(i*0.9+1)*6 + (boostedOvr-93)*1.2;
          return <path key={i} d={`M${fx},185 Q${fx-3},${185-fh*0.5} ${fx},${185-fh} Q${fx+3},${185-fh*0.5} ${fx+6},185 Z`}
            fill={`hsl(${20+i*4},100%,55%)`} opacity={0.65}/>;
        })}

        {/* Bottom gradient */}
        <rect x="0" y="130" width="180" height="136" fill={`url(#rBg-${pl.id})`}/>

        {/* Player name */}
        <text x="90" y="204" textAnchor="middle" fontFamily="'Arial Black',Impact,sans-serif"
          fontSize={nameSize} fontWeight="900" fill="white" letterSpacing="0.5"
          filter={`url(#tgfx-${pl.id})`}>{pl.name.toUpperCase()}</text>

        {/* Team name */}
        <text x="90" y="215" textAnchor="middle" fontFamily="'Arial Black',sans-serif"
          fontSize="8" fontWeight="700" fill="rgba(255,255,255,0.5)" letterSpacing="2">
          {pl.team.toUpperCase()}
        </text>

        {/* Stats bar */}
        <rect x="8" y="220" width="164" height="36" rx="6" fill="rgba(0,0,0,0.6)"/>
        {[
          {lbl:"PTS",val:pl.pts,x:22},
          {lbl:"REB",val:pl.reb,x:57},
          {lbl:"AST",val:pl.ast,x:92},
          {lbl:"STL",val:pl.stl,x:127},
          {lbl:"BLK",val:pl.blk,x:162},
        ].map(s=>(
          <g key={s.lbl}>
            <text x={s.x} y="232" textAnchor="middle" fontFamily="'Arial Black',sans-serif"
              fontSize="6.5" fill={posColor} fontWeight="900">{s.lbl}</text>
            <text x={s.x} y="249" textAnchor="middle" fontFamily="'Arial Black',sans-serif"
              fontSize="11" fill="white" fontWeight="900">{s.val}</text>
          </g>
        ))}

        {/* Rarity badge */}
        <rect x="8" y="258" width="164" height="4" rx="2" fill={rc.color} opacity="0.6"/>

        {/* Ability dots */}
        {showAbilities && isBig && (pl.abilities||[]).slice(0,3).map((ab,i)=>{
          const cfg = ABILITIES[ab]||{emoji:"⚡",color:"#ccc"};
          return (
            <g key={ab}>
              <circle cx={16+i*16} cy={195} r="6" fill={cfg.color} opacity="0.85"/>
              <text x={16+i*16} y={198} textAnchor="middle" fontSize="7">{cfg.emoji}</text>
            </g>
          );
        })}

        {/* Shine overlay */}
        <rect width="180" height="266" fill={`url(#shine-${pl.id})`}/>

        {/* Rarity border */}
        <rect width="180" height="266" rx="12" ry="12" fill="none"
          stroke={rc.color} strokeWidth="2.5" opacity="0.8"/>

        {/* Upgrade indicator */}
        {upgradeTier>0 && (
          <>
            <rect x="2" y="2" width="176" height="262" rx="11" ry="11" fill="none"
              stroke={UPGRADE_TIERS[upgradeTier-1].color} strokeWidth="1.5" opacity="0.6"/>
            <rect x="130" y="54" width="42" height="14" rx="4" fill={UPGRADE_TIERS[upgradeTier-1].color} opacity="0.9"/>
            <text x="151" y="64" textAnchor="middle" fontFamily="'Arial Black',sans-serif"
              fontSize="7" fontWeight="900" fill="#000">{UPGRADE_TIERS[upgradeTier-1].label}</text>
          </>
        )}
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────
   MINI COURT COMPONENT
───────────────────────────────────────────────────────────────────*/
function MiniCourt({ phase, lastPlay, myTeam, oppTeam }) {
  const [tick, setTick] = useState(0);
  const [ball, setBall] = useState({x:50,y:50});
  const [possession, setPossession] = useState("my");
  const [players, setPlayers] = useState(initPlayers);
  const [scored, setScored] = useState(null);
  const animRef = useRef(null);
  const tickRef = useRef(0);
  const possRef = useRef("my");
  const phaseRef = useRef(phase);
  useEffect(()=>{phaseRef.current=phase;},[phase]);

  function initPlayers(){
    return [
      {id:"m0",team:"my",x:20,y:50,tx:20,ty:50},{id:"m1",team:"my",x:25,y:30,tx:25,ty:30},
      {id:"m2",team:"my",x:25,y:70,tx:25,ty:70},{id:"m3",team:"my",x:15,y:40,tx:15,ty:40},
      {id:"m4",team:"my",x:15,y:60,tx:15,ty:60},
      {id:"o0",team:"opp",x:80,y:50,tx:80,ty:50},{id:"o1",team:"opp",x:75,y:30,tx:75,ty:30},
      {id:"o2",team:"opp",x:75,y:70,tx:75,ty:70},{id:"o3",team:"opp",x:85,y:40,tx:85,ty:40},
      {id:"o4",team:"opp",x:85,y:60,tx:85,ty:60},
    ];
  }

  useEffect(()=>{
    if(phase!=="sim"){setPlayers(initPlayers());setBall({x:50,y:50});return;}
    let t=0;
    animRef.current=setInterval(()=>{
      t++; tickRef.current=t;
      const cycle=t%28;
      if(cycle===0){
        const np=Math.random()>0.48?"my":"opp";
        possRef.current=np; setPossession(np); setScored(null);
        const off=np==="my"?[{x:72,y:50},{x:65,y:28},{x:65,y:72},{x:78,y:36},{x:78,y:64}]:[{x:28,y:50},{x:35,y:28},{x:35,y:72},{x:22,y:36},{x:22,y:64}];
        const def=np==="my"?[{x:55,y:50},{x:50,y:32},{x:50,y:68},{x:44,y:42},{x:44,y:58}]:[{x:45,y:50},{x:50,y:32},{x:50,y:68},{x:56,y:42},{x:56,y:58}];
        setPlayers(prev=>prev.map((p,i)=>{const arr=p.team==="my"?off:def; const t=arr[p.team==="my"?i:i-5]||arr[0]; return{...p,tx:t.x+(Math.random()-0.5)*4,ty:t.y+(Math.random()-0.5)*4};}));
      } else if(cycle===12){
        const p=possRef.current;
        setBall(p==="my"?{x:82+Math.random()*8,y:44+Math.random()*12}:{x:10+Math.random()*8,y:44+Math.random()*12});
        if(Math.random()<0.62){setScored(p);setTimeout(()=>setScored(null),600);}
      } else if(cycle===18){
        setBall({x:45+Math.random()*10,y:42+Math.random()*16});
      } else {
        const p=possRef.current;
        setBall({x:p==="my"?55+Math.sin(t*0.25)*18:45-Math.sin(t*0.25)*18, y:50+Math.cos(t*0.3)*22});
        setPlayers(prev=>prev.map(p=>({...p,tx:p.tx+(Math.random()-0.5)*1.2,ty:p.ty+(Math.random()-0.5)*1.2})));
      }
      setTick(t);
    },140);
    return()=>clearInterval(animRef.current);
  },[phase]);

  useEffect(()=>{setPlayers(prev=>prev.map(p=>({...p,x:p.x+(p.tx-p.x)*0.2,y:p.y+(p.ty-p.y)*0.2})));}, [tick]);

  const W=320,H=140,px=v=>(v/100)*W,py=v=>(v/100)*H;
  const myC = myTeam?.[0]?.col1||"#FFD700";
  const oppC = oppTeam?.[0]?.col1||"#E63946";

  return (
    <div style={{borderRadius:10,overflow:"hidden",border:"2px solid #1a3a1a",position:"relative"}}>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{display:"block"}}>
        {/* Court */}
        <rect width={W} height={H} fill="#c8843a"/>
        {/* Wood grain lines */}
        {[0.1,0.3,0.5,0.7,0.9].map(y=>(
          <line key={y} x1="0" y1={H*y} x2={W} y2={H*y} stroke="rgba(0,0,0,0.06)" strokeWidth="1"/>
        ))}
        {/* Court markings */}
        <rect x="10" y="8" width={W-20} height={H-16} rx="4" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5"/>
        <line x1={W/2} y1="8" x2={W/2} y2={H-8} stroke="rgba(255,255,255,0.75)" strokeWidth="1.5"/>
        <circle cx={W/2} cy={H/2} r="22" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5"/>
        {/* Paints */}
        <rect x="10" y={H/2-24} width="46" height="48" fill="rgba(0,30,80,0.22)" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2"/>
        <rect x={W-56} y={H/2-24} width="46" height="48" fill="rgba(80,0,0,0.22)" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2"/>
        {/* Arcs */}
        <path d={`M 10 ${H/2-24} Q 68 ${H/2} 10 ${H/2+24}`} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2"/>
        <path d={`M ${W-10} ${H/2-24} Q ${W-68} ${H/2} ${W-10} ${H/2+24}`} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2"/>
        {/* 3pt lines */}
        <path d={`M 10 ${H/2-52} Q 80 ${H/2} 10 ${H/2+52}`} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="3,3"/>
        <path d={`M ${W-10} ${H/2-52} Q ${W-80} ${H/2} ${W-10} ${H/2+52}`} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="3,3"/>
        {/* Hoops */}
        {[10,W-10].map(cx=>(
          <g key={cx}>
            <circle cx={cx} cy={H/2} r="6" fill="none" stroke="#FF6600" strokeWidth="2.5"/>
            <line x1={cx} y1={H/2-7} x2={cx} y2={H/2+7} stroke="#666" strokeWidth="2"/>
          </g>
        ))}
        {/* Player shadows */}
        {players.map(p=><ellipse key={p.id+"s"} cx={px(p.x)} cy={py(p.y)+6} rx="5" ry="2" fill="rgba(0,0,0,0.2)"/>)}
        {/* Players */}
        {players.map((p,i)=>{
          const isActive = lastPlay?.side===p.team;
          const col = p.team==="my"?myC:oppC;
          return (
            <g key={p.id}>
              <circle cx={px(p.x)} cy={py(p.y)} r={isActive?8:6.5}
                fill={col} stroke={isActive?"#fff":"rgba(0,0,0,0.35)"} strokeWidth={isActive?2:1}
                style={{transition:"r 0.12s"}}/>
              <circle cx={px(p.x)} cy={py(p.y)-10} r="4" fill="#f4c27f" stroke="rgba(0,0,0,0.25)" strokeWidth="0.8"/>
            </g>
          );
        })}
        {/* Ball */}
        <circle cx={px(ball.x)} cy={py(ball.y)} r="5.5" fill="#e87722" stroke="#333" strokeWidth="1"
          style={{filter:"drop-shadow(0 1px 3px rgba(0,0,0,0.5))"}}/>
        <path d={`M${px(ball.x)-4},${py(ball.y)} Q${px(ball.x)},${py(ball.y)-5} ${px(ball.x)+4},${py(ball.y)}`}
          fill="none" stroke="#333" strokeWidth="0.8"/>
        <path d={`M${px(ball.x)-4},${py(ball.y)} Q${px(ball.x)},${py(ball.y)+5} ${px(ball.x)+4},${py(ball.y)}`}
          fill="none" stroke="#333" strokeWidth="0.8"/>
        {/* Score flash */}
        {scored&&<text x={scored==="my"?px(88):px(12)} y={py(25)} textAnchor="middle"
          fontFamily="Impact" fontSize="16" fill={scored==="my"?"#FFD700":"#E63946"}
          style={{fontWeight:900}}>+{2}</text>}
        {/* Labels */}
        <text x={px(15)} y={H-3} textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFD700" opacity="0.8">YOU</text>
        <text x={px(85)} y={H-3} textAnchor="middle" fontSize="8" fontWeight="700" fill="#E63946" opacity="0.8">OPP</text>
      </svg>
      {/* Possession chip */}
      <div style={{position:"absolute",top:6,left:"50%",transform:"translateX(-50%)",
        fontSize:".6rem",fontWeight:700,letterSpacing:1,
        color:possession==="my"?"#FFD700":"#E63946",
        background:"rgba(0,0,0,0.7)",padding:"2px 10px",borderRadius:8,whiteSpace:"nowrap"}}>
        {possession==="my"?"▶ YOUR BALL":"OPP BALL ◀"}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   MAIN APP
───────────────────────────────────────────────────────────────────*/
const INIT_COINS = 1200;
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;600;700;900&family=Barlow:wght@400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#060810;--surf:#0e1018;--surf2:#141620;--surf3:#1a1e2e;--bdr:#252840;
  --gold:#FFD700;--org:#FF6B00;--red:#E63946;--grn:#2ECC71;--blue:#00CFFF;--pur:#C77DFF;
  --txt:#e8eaf0;--dim:#5a607a;--r:10px;
  --font-display:'Bebas Neue',sans-serif;
  --font-cond:'Barlow Condensed',sans-serif;
  --font-body:'Barlow',sans-serif;
}
html,body{background:var(--bg);color:var(--txt);font-family:var(--font-body);min-height:100vh;overflow-x:hidden}
.app{max-width:1140px;margin:0 auto;padding:0 10px;display:flex;flex-direction:column;min-height:100vh}

/* Header */
.hdr{display:flex;align-items:center;justify-content:space-between;padding:12px 0 8px;border-bottom:1px solid var(--bdr)}
.logo{font-family:var(--font-display);font-size:1.9rem;letter-spacing:3px;
  background:linear-gradient(135deg,#FFD700,#FF6B00,#FF00FF);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.rec-badge{display:inline-flex;gap:6px;background:var(--surf2);border:1px solid var(--bdr);border-radius:20px;padding:4px 10px;font-family:var(--font-cond);font-size:.88rem;font-weight:700}
.coin-pill{display:flex;align-items:center;gap:6px;background:linear-gradient(135deg,#2a2000,#3d2d00);
  border:1px solid rgba(255,215,0,0.4);border-radius:20px;padding:5px 14px;
  font-family:var(--font-cond);font-weight:700;font-size:.95rem;color:var(--gold)}

/* Tabs */
.tabs{display:flex;gap:2px;padding:8px 0 0;overflow-x:auto;border-bottom:1px solid var(--bdr)}
.tab{padding:8px 14px;border-radius:8px 8px 0 0;cursor:pointer;font-family:var(--font-cond);
  font-weight:700;font-size:.85rem;color:var(--dim);background:transparent;border:none;
  white-space:nowrap;transition:color .2s;letter-spacing:.5px}
.tab.active{background:var(--surf2);color:var(--gold);border-bottom:2px solid var(--gold)}
.tab:hover:not(.active){color:var(--txt)}
.pg{padding:14px 0;flex:1}

/* Cards */
.card-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(172px,1fr));gap:14px}
.card-wrap{cursor:pointer;position:relative;transition:transform .22s,filter .22s;border-radius:12px}
.card-wrap:hover{transform:translateY(-6px) scale(1.04);filter:drop-shadow(0 8px 20px rgba(255,215,0,0.25))}
.card-wrap.in-lineup{filter:drop-shadow(0 0 10px rgba(46,204,113,0.8))}
.card-wrap.selected{filter:drop-shadow(0 0 14px rgba(0,207,255,0.8))}

/* Lineup */
.lineup-wrap{display:flex;gap:12px;flex-wrap:wrap}
.lineup-col{flex:1;min-width:260px;background:var(--surf);border:1px solid var(--bdr);border-radius:12px;padding:14px}
.lu-title{font-family:var(--font-cond);font-size:.7rem;color:var(--dim);text-transform:uppercase;letter-spacing:2px;margin-bottom:10px}
.slot{display:flex;align-items:center;gap:8px;padding:10px 12px;background:var(--surf2);
  border-radius:8px;margin-bottom:6px;cursor:pointer;border:1px solid transparent;transition:all .18s}
.slot:hover:not(.empty){border-color:var(--bdr);background:var(--surf3)}
.slot.empty{border:1px dashed rgba(255,255,255,0.1);opacity:.35;cursor:default}
.slot.in-lu{border-color:rgba(46,204,113,0.4);background:rgba(46,204,113,0.05)}
.s-pos{font-family:var(--font-display);font-size:1rem;color:var(--org);min-width:28px}
.s-name{font-family:var(--font-cond);font-weight:700;font-size:.88rem;line-height:1.2}
.s-sub{font-size:.65rem;color:var(--dim)}
.s-ovr{font-family:var(--font-display);font-size:1.4rem;color:var(--gold)}
.team-ovr-wrap{margin-top:12px;padding-top:12px;border-top:1px solid var(--bdr)}
.team-ovr{font-family:var(--font-display);font-size:2.8rem;
  background:linear-gradient(135deg,var(--gold),var(--org));-webkit-background-clip:text;-webkit-text-fill-color:transparent}

/* Buttons */
.btn{padding:9px 18px;border-radius:8px;border:none;cursor:pointer;font-family:var(--font-cond);
  font-weight:700;font-size:.9rem;letter-spacing:.5px;transition:all .18s}
.btn-p{background:linear-gradient(135deg,var(--org),#ffb347);color:#000}
.btn-p:hover{opacity:.85;transform:translateY(-1px)}
.btn-b{background:linear-gradient(135deg,#003a5c,#00CFFF33);color:var(--blue);border:1px solid rgba(0,207,255,0.4)}
.btn-s{background:var(--surf2);color:var(--txt);border:1px solid var(--bdr)}
.btn-s:hover{border-color:var(--gold);color:var(--gold)}
.btn:disabled{opacity:.28;cursor:not-allowed;transform:none!important}

/* Filters */
.filters{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px}
.fb{padding:4px 11px;border-radius:20px;font-size:.75rem;font-family:var(--font-cond);font-weight:700;
  border:1px solid var(--bdr);background:transparent;color:var(--dim);cursor:pointer;transition:all .18s;letter-spacing:.5px}
.fb.on{background:var(--org);color:#000;border-color:var(--org)}
.fb.rarity-Diamond{border-color:#00CFFF44;color:#00CFFF}
.fb.rarity-Diamond.on{background:#00CFFF;color:#000}
.fb.rarity-Legend{border-color:#FFD70044;color:#FFD700}
.fb.rarity-Legend.on{background:#FFD700;color:#000}

/* Game panel */
.game-wrap{display:flex;gap:12px;flex-wrap:wrap}
.gpanel{background:var(--surf);border:1px solid var(--bdr);border-radius:12px;padding:16px;flex:1;min-width:220px}
.scoreboard{display:flex;align-items:center;justify-content:space-between;
  background:rgba(0,0,0,0.6);border-radius:12px;padding:12px 16px;border:1px solid var(--bdr);position:relative}
.score-num{font-family:var(--font-display);font-size:3.4rem;line-height:1;transition:all .2s}
.score-my{color:var(--gold)}
.score-opp{color:var(--red)}
.plog{height:180px;overflow-y:auto;background:var(--surf2);border-radius:8px;padding:8px;margin-top:8px}
.pline{font-size:.72rem;padding:3px 0;border-bottom:1px solid rgba(255,255,255,.03);font-family:var(--font-cond)}
.pline.my{color:#6effa0}.pline.opp{color:#ff8fa3}.pline.quarter{color:var(--gold);font-weight:700;font-size:.78rem;padding:5px 0}
.pline.stop{color:var(--blue)}
.result-banner{text-align:center;padding:14px;border-radius:12px;margin:8px 0;font-family:var(--font-display);font-size:2rem}
.result-win{background:rgba(46,204,113,.1);color:var(--grn);border:1px solid var(--grn)}
.result-loss{background:rgba(230,57,70,.1);color:var(--red);border:1px solid var(--red)}

/* Pack store */
.pack-card{border-radius:14px;padding:18px;position:relative;overflow:hidden;cursor:pointer;transition:transform .2s,box-shadow .2s}
.pack-card:hover{transform:translateY(-4px)}
.pack-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}

/* History */
.hist-item{display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--surf);
  border-radius:8px;border-left:3px solid transparent;margin-bottom:6px;font-family:var(--font-cond)}
.hist-item.win{border-color:var(--grn)}.hist-item.loss{border-color:var(--red)}
.hist-score{font-family:var(--font-display);font-size:1.4rem;margin-left:auto}

/* Scroll */
::-webkit-scrollbar{width:4px;height:4px}
::-webkit-scrollbar-track{background:var(--surf)}
::-webkit-scrollbar-thumb{background:var(--bdr);border-radius:3px}

/* Animations */
@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
@keyframes pop{0%{transform:scale(.5);opacity:0}80%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
@keyframes slideInR{from{transform:translateX(120%);opacity:0}to{transform:translateX(0);opacity:1}}
@keyframes glow{0%,100%{filter:drop-shadow(0 0 6px var(--gold))}50%{filter:drop-shadow(0 0 18px var(--gold))}}
@keyframes scoreFlash{0%{transform:scale(1)}40%{transform:scale(1.4)}100%{transform:scale(1)}}
@keyframes flameDance{0%,100%{transform:scaleY(1) scaleX(1)}50%{transform:scaleY(1.15) scaleX(0.9)}}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes spin{from{transform:rotateY(0)}to{transform:rotateY(720deg)}}
@keyframes resultPop{0%{transform:scale(.6);opacity:0}80%{transform:scale(1.05)}100%{transform:scale(1);opacity:1}}

/* Modal */
.modal-bg{position:fixed;inset:0;background:rgba(0,0,0,0.88);display:flex;align-items:center;
  justify-content:center;z-index:200;padding:20px}
.modal-box{background:linear-gradient(160deg,#0e1018,#12101e);border:1px solid var(--bdr);
  border-radius:16px;padding:24px;max-width:360px;width:100%;position:relative;
  animation:pop .3s cubic-bezier(.175,.885,.32,1.275)}
.modal-x{position:absolute;top:10px;right:12px;background:none;border:none;color:var(--dim);
  font-size:1.3rem;cursor:pointer;line-height:1}

/* Rarity-tinted borders */
.r-Diamond{border-color:rgba(0,207,255,0.5)!important}
.r-Legend{border-color:rgba(255,215,0,0.5)!important}
.r-All-Star{border-color:rgba(199,125,255,0.5)!important}
.r-Star{border-color:rgba(255,140,66,0.5)!important}

/* Warning */
.warn{padding:10px 13px;background:rgba(230,57,70,.09);border:1px solid var(--red);border-radius:8px;margin-bottom:12px;font-size:.8rem;color:var(--red)}
/* Info */
.info-box{background:var(--surf);border:1px solid var(--bdr);border-radius:10px;padding:14px}

/* Q indicator */
.q-dots{display:flex;gap:4px;justify-content:center;margin-bottom:6px}
.q-dot{width:8px;height:8px;border-radius:50%;background:var(--bdr);transition:background .3s}
.q-dot.done{background:var(--grn)}.q-dot.active{background:var(--gold);animation:pulse 0.8s ease infinite}

/* Ability chip */
.ab-chip{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:20px;
  font-size:.68rem;font-weight:700;font-family:var(--font-cond)}

@keyframes qBreakShrink{from{width:100%}to{width:0%}}
@media(max-width:600px){.card-grid{grid-template-columns:repeat(auto-fill,minmax(148px,1fr))}.score-num{font-size:2.6rem}.tab{padding:7px 10px;font-size:.78rem}}
`;

export default function NBADynasty() {
  // ─── State ──────────────────────────────────────────────────────────────────
  const [loaded,      setLoaded]    = useState(false);
  const [tab,         setTab]       = useState("team");
  const [coins,       setCoins]     = useState(INIT_COINS);
  const [ownedIds,    setOwnedIds]  = useState(()=>new Set(INITIAL_FIVE));
  const [lineupIds,   setLineupIds] = useState(()=>INITIAL_FIVE);
  const [record,      setRecord]    = useState({w:0,l:0});
  const [history,     setHistory]   = useState([]);
  const [wins,        setWins]      = useState(0);
  const [upgrades,    setUpgrades]  = useState({});

  // Game
  const [phase,       setPhase]     = useState("idle");
  const [result,      setResult]    = useState(null);
  const [oppRoster,   setOppRoster] = useState([]);
  const [oppLabel,    setOppLabel]  = useState("");
  const [log,         setLog]       = useState([]);
  const [liveScore,   setLiveScore] = useState({my:0,opp:0});
  const [currentQ,    setCurrentQ]  = useState(1);
  const [lastPlay,    setLastPlay]  = useState(null);
  const [gameSpeed,   setGameSpeed] = useState(1);
  const [paused,      setPaused]    = useState(false);
  const [timeouts,    setTimeouts]  = useState(2);
  const [subs,        setSubs]      = useState(3);
  const [showSub,     setShowSub]   = useState(false);
  const [bigPlay,     setBigPlay]   = useState(null);

  // Store
  const [storeTab,    setStoreTab]  = useState("packs");
  const [packAnim,    setPackAnim]  = useState(null);
  const [packCards,   setPackCards] = useState([]);
  const [packDef,     setPackDef]   = useState(null);
  const [revealIdx,   setRevealIdx] = useState(0);

  // Filters
  const [eraFilter,   setEraFilter] = useState("All");
  const [posFilter,   setPosFilter] = useState("All");
  const [rarFilter,   setRarFilter] = useState("All");
  const [sortBy,      setSortBy]    = useState("ovr");

  // Season
  const [season,      setSeason]    = useState(null);
  const [seasonPhase, setSeasonPhase]=useState("off");
  const [seasonsWon,  setSeasonsWon]=useState(0);
  const [champsWon,   setChampsWon] =useState(0);

  // Daily
  const [dailySeed,   setDailySeed] = useState(0);
  const [dailyProg,   setDailyProg] = useState({});
  const [dailyClaim,  setDailyClaim]= useState({});

  // Achievements
  const [achiev,      setAchiev]    = useState([]);
  const [newAch,      setNewAch]    = useState(null);

  // Arena
  const [arena,       setArena]     = useState({scoreboard:0,locker:0,crowd:0,jumbotron:0,court:0});
  const [packsOpened, setPacksOpened]=useState(0);
  const [trades,      setTrades]    = useState(0);
  const [modal,       setModal]     = useState(null);
  const [splash,      setSplash]    = useState(true);
  const [tutorialStep,setTutorialStep]=useState(0);
  const [tutorialDone,setTutorialDone]=useState(false);
  const [quarterBreak,setQuarterBreak]=useState(null);
  const [saveMsg,     setSaveMsg]   = useState("");

  // ── New engagement features ────────────────────────────────────────────────
  const [winStreak,   setWinStreak]  = useState(0);
  const [bestStreak,  setBestStreak] = useState(0);
  const [streakMsg,   setStreakMsg]  = useState(null);  // popup
  const [weekSeed,    setWeekSeed]   = useState(0);
  const [weeklyProg,  setWeeklyProg] = useState({});
  const [weeklyClaim, setWeeklyClaim]= useState({});
  const [eventProg,   setEventProg]  = useState({});
  const [eventClaim,  setEventClaim] = useState({});
  const [rival,       setRival]      = useState(null);
  const [rivalWins,   setRivalWins]  = useState(0);
  const [leagueTab,   setLeagueTab]  = useState("ranked");
  // Draft mode
  const [draftPool,   setDraftPool]  = useState([]);
  const [draftPicks,  setDraftPicks] = useState([]);
  const [draftCoinsLeft,setDraftCoinsLeft]=useState(DRAFT_BUDGET);
  const [draftPhase,  setDraftPhase] = useState("idle"); // idle|picking|playing|done
  const [draftResult, setDraftResult]= useState(null);

  const logRef    = useRef(null);
  const gameRef   = useRef(null);
  const ownedRef  = useRef(ownedIds);
  const pausedRef = useRef(false);
  const speedRef  = useRef(2);
  useEffect(()=>{ownedRef.current=ownedIds;},[ownedIds]);
  useEffect(()=>{pausedRef.current=paused;},[paused]);
  useEffect(()=>{speedRef.current=gameSpeed;},[gameSpeed]);

  // ─── Load save ───────────────────────────────────────────────────────────────
  useEffect(()=>{
    const sv=loadSave();((sv)=>{
      if(sv){
        setCoins(sv.coins??INIT_COINS);
        const ids=sv.ownedIds??INITIAL_FIVE;
        setOwnedIds(new Set(ids)); ownedRef.current=new Set(ids);
        setLineupIds(sv.lineupIds??ids.slice(0,5));
        setRecord(sv.record??{w:0,l:0});
        setHistory(sv.history??[]);
        setWins(sv.wins??0);
        setUpgrades(sv.upgrades??{});
        setSeason(sv.season??null);
        setSeasonPhase(sv.seasonPhase??"off");
        setSeasonsWon(sv.seasonsWon??0);
        setChampsWon(sv.champsWon??0);
        setDailySeed(sv.dailySeed??0);
        setDailyProg(sv.dailyProg??{});
        setDailyClaim(sv.dailyClaim??{});
        setAchiev(sv.achiev??[]);
        setArena(sv.arena??{scoreboard:0,locker:0,crowd:0,jumbotron:0,court:0});
        setPacksOpened(sv.packsOpened??0);
        setTrades(sv.trades??0);
        setTutorialDone(sv.tutorialDone??false);
        setTutorialStep(sv.tutorialDone?-1:0);
        setWinStreak(sv.winStreak??0);
        setBestStreak(sv.bestStreak??0);
        setWeekSeed(sv.weekSeed??0);
        setWeeklyProg(sv.weeklyProg??{});
        setWeeklyClaim(sv.weeklyClaim??{});
        setEventProg(sv.eventProg??{});
        setEventClaim(sv.eventClaim??{});
        setRivalWins(sv.rivalWins??0);
        setSaveMsg("loaded"); setTimeout(()=>setSaveMsg(""),2500);
      } else {
        const fresh=randomStartingFive(); // new random team on reset
        setOwnedIds(new Set(fresh)); ownedRef.current=new Set(fresh);
        setLineupIds(fresh);
      }
      setLoaded(true);
    })(sv);
  },[]);

  // ─── Auto-save ───────────────────────────────────────────────────────────────
  const saveTimer=useRef(null);
  useEffect(()=>{
    if(!loaded)return;
    clearTimeout(saveTimer.current);
    saveTimer.current=setTimeout(()=>{
      writeSave({coins,ownedIds:[...ownedIds],lineupIds,record,history,wins,upgrades,
        season,seasonPhase,seasonsWon,champsWon,dailySeed,dailyProg,dailyClaim,achiev,
        arena,packsOpened,trades,tutorialDone,
        winStreak,bestStreak,weekSeed,weeklyProg,weeklyClaim,eventProg,eventClaim,rivalWins});
      setSaveMsg("saved"); setTimeout(()=>setSaveMsg(""),1800);
    },900);
  },[coins,ownedIds,lineupIds,record,history,wins,upgrades,season,seasonPhase,
     seasonsWon,champsWon,dailySeed,dailyProg,dailyClaim,achiev,arena,packsOpened,trades,loaded]);

  // ─── Reset daily ─────────────────────────────────────────────────────────────
  useEffect(()=>{
    if(!loaded)return;
    const today=getTodaySeed();
    if(dailySeed!==today){setDailySeed(today);setDailyProg({});setDailyClaim({});}
  },[loaded,dailySeed]);

  // teamOvrRef keeps a current value accessible inside effects without causing init order issues
  const teamOvrRef = useRef(70);

  useEffect(()=>{
    if(!loaded)return;
    const week=getWeekSeed();
    if(weekSeed!==week){setWeekSeed(week);setWeeklyProg({});setWeeklyClaim({});setEventProg({});setEventClaim({});}
    setRival(getRival(teamOvrRef.current));
  },[loaded,weekSeed]);

  // ─── Computed ────────────────────────────────────────────────────────────────
  const lineupPlayers = lineupIds.map(id=>{
    const base=BY_ID[id]; if(!base)return null;
    const tier=upgrades[id]??0;
    const boost=tier>0?UPGRADE_TIERS[tier-1].ovrBoost:0;
    return{...base,ovr:base.ovr+boost,upgradeTier:tier};
  }).filter(Boolean);

  const chemistry = getChemistry(lineupPlayers);
  const chemBonus = chemistry.reduce((s,c)=>s+c.bonus,0);
  const crowdBoost= arena.crowd>0?[1,2,3][arena.crowd-1]:0;
  const teamOvr   = lineupPlayers.length ? Math.round(lineupPlayers.reduce((s,p)=>s+p.ovr,0)/lineupPlayers.length)+chemBonus : 0;
  teamOvrRef.current = teamOvr || 70;

  const todayChallenges = getTodayChallenges();

  const visiblePlayers = PLAYERS
    .filter(p=>(eraFilter==="All"||p.era===eraFilter)&&(posFilter==="All"||p.pos===posFilter)&&(rarFilter==="All"||p.rarity===rarFilter))
    .sort((a,b)=>sortBy==="ovr"?b.ovr-a.ovr:sortBy==="cost"?a.cost-b.cost:a.name.localeCompare(b.name));

  // ─── Achievement checker ─────────────────────────────────────────────────────
  function checkAch(extra={}) {
    const cur=ownedRef.current;
    const lc=[...cur].filter(id=>{const r=BY_ID[id]?.rarity;return r==="Legend"||r==="Diamond";}).length;
    const dc=[...cur].filter(id=>BY_ID[id]?.rarity==="Diamond").length;
    const st={wins,legendCount:lc,diamondCount:dc,lineupFull:lineupIds.length>=5,
      ownedCount:cur.size,seasonsWon,champsWon,chemActive:chemistry.length>0,
      upgrades:Object.keys(upgrades).length,dailyDone:Object.keys(dailyClaim).length,...extra};
    for(const a of ACHIEVEMENTS){
      if(!achiev.includes(a.id)&&a.check(st)){
        setAchiev(prev=>{if(prev.includes(a.id))return prev;return[...prev,a.id];});
        setNewAch(a); setTimeout(()=>setNewAch(null),3500);
      }
    }
  }
  useEffect(()=>{if(loaded)checkAch();},[wins,ownedIds,lineupIds,upgrades,dailyClaim,seasonsWon,champsWon]);

  // ─── Daily progress ──────────────────────────────────────────────────────────
  function updateDaily(type,val){
    const cur=ownedRef.current;
    setDailyProg(prev=>{
      const n={...prev};
      getTodayChallenges().forEach(ch=>{
        if(ch.type==="win"&&type==="win")  n[ch.id]=Math.min((n[ch.id]||0)+val,ch.target);
        if(ch.type==="score"&&type==="score"&&val>=ch.target) n[ch.id]=ch.target;
        if(ch.type==="packs"&&type==="packs") n[ch.id]=Math.min((n[ch.id]||0)+val,ch.target);
        if(ch.type==="own"||ch.type==="legend"||ch.type==="diamond"){
          if(ch.type==="own")     n[ch.id]=Math.min(cur.size,ch.target);
          if(ch.type==="legend")  n[ch.id]=Math.min([...cur].filter(id=>(BY_ID[id]?.rarity==="Legend"||BY_ID[id]?.rarity==="Diamond")).length,ch.target);
          if(ch.type==="diamond") n[ch.id]=Math.min([...cur].filter(id=>BY_ID[id]?.rarity==="Diamond").length,ch.target);
        }
        if(ch.type==="tovr"&&teamOvr>=ch.target) n[ch.id]=ch.target;
      });
      return n;
    });
  }

  function claimDaily(ch){
    if(dailyClaim[ch.id])return;
    setDailyClaim(p=>({...p,[ch.id]:true}));
    if(ch.rt==="coins") setCoins(c=>c+ch.reward);
    else {
      const def=PACK_DEFS.find(p=>p.id===ch.reward);
      if(def) triggerPackOpen(def);
    }
  }

  // ─── Lineup toggle ───────────────────────────────────────────────────────────
  function toggleLineup(pl){
    if(!ownedIds.has(pl.id))return;
    if(lineupIds.includes(pl.id)){setLineupIds(a=>a.filter(x=>x!==pl.id));}
    else if(lineupIds.length<5){setLineupIds(a=>[...a,pl.id]);}
  }

  // ─── Pack open ───────────────────────────────────────────────────────────────
  function triggerPackOpen(def){
    const wk=getWeekSeed();
    setWeeklyProg(prev=>{
      const n={...prev};
      getWeeklyChallenges(wk).forEach(ch=>{
        if(ch.type==="packs") n[ch.id]=Math.min((n[ch.id]||0)+1,ch.target);
      });
      return n;
    });
    setEventProg(prev=>{
      const n={...prev};
      getActiveEvents(wk).forEach(ev=>{
        if(ev.type==="packChallenge") n[ev.id]=Math.min((n[ev.id]||0)+1,ev.target||3);
      });
      return n;
    });
    const pulled=openPack(def,ownedRef.current);
    setPackDef(def); setPackCards(pulled); setRevealIdx(0);
    setPackAnim("opening"); setPacksOpened(p=>p+1);
    setTimeout(()=>{setPackAnim("reveal");setRevealIdx(0);},1000);
  }

  function buyPack(def){
    if(coins<def.cost)return;
    setCoins(c=>c-def.cost);
    triggerPackOpen(def);
    updateDaily("packs",1);
  }

  function collectPack(){
    const newOnes=packCards.filter(p=>!ownedIds.has(p.id));
    const newSet=new Set([...ownedIds,...newOnes.map(p=>p.id)]);
    setOwnedIds(newSet); ownedRef.current=newSet;
    setPackAnim(null); setPackCards([]); setPackDef(null);
    setTimeout(()=>{updateDaily("own",0);updateDaily("legend",0);updateDaily("diamond",0);checkAch();},50);
  }

  // Pack reveal auto-timer
  const revealTimer=useRef(null);
  useEffect(()=>{
    if(packAnim!=="reveal")return;
    if(revealIdx>=packCards.length)return;
    revealTimer.current=setTimeout(()=>setRevealIdx(i=>i+1),450);
    return()=>clearTimeout(revealTimer.current);
  },[packAnim,revealIdx,packCards.length]);

  // ─── Upgrade ────────────────────────────────────────────────────────────────
  function upgradePlayer(pl){
    const cur=upgrades[pl.id]??0;
    if(cur>=UPGRADE_TIERS.length)return;
    const discount=arena.locker>0?[.10,.20,.30][arena.locker-1]:0;
    const cost=Math.round(pl.cost*UPGRADE_TIERS[cur].costMult*(1-discount));
    if(coins<cost)return;
    setCoins(c=>c-cost);
    setUpgrades(p=>({...p,[pl.id]:cur+1}));
    checkAch({upgrades:Object.keys(upgrades).length+1});
    const wk=getWeekSeed();
    setWeeklyProg(prev=>{
      const n={...prev};
      getWeeklyChallenges(wk).forEach(ch=>{
        if(ch.type==="upgrades") n[ch.id]=Math.min((n[ch.id]||0)+1,ch.target);
      });
      return n;
    });
  }

  // ─── Season ─────────────────────────────────────────────────────────────────
  function startSeason(){
    const diff=Math.floor((record.w+record.l)/4);
    const names=[...OPP_NAMES].sort(()=>Math.random()-.5).slice(0,10);
    setSeason({games:names.map((n,i)=>({i,opp:n,diff:Math.max(1,Math.min(5,diff+Math.floor(Math.random()*3))),played:false,win:null})),idx:0});
    setSeasonPhase("regular"); setTab("game");
  }

  // ─── Start game ─────────────────────────────────────────────────────────────
  function startGame(isSeason=false){
    if(lineupPlayers.length<5)return;
    const diff=Math.floor((record.w+record.l)/3);
    const opp=makeOppTeam(diff, teamOvr);
    const lbl=isSeason&&season?season.games[season.idx]?.opp:OPP_NAMES[Math.floor(Math.random()*OPP_NAMES.length)];
    const res=runGame(lineupPlayers,opp,chemBonus,crowdBoost);
    gameRef.current={res,opp,lbl,isSeason};
    setOppRoster(opp); setOppLabel(lbl);
    setLog([]); setResult(null); setLiveScore({my:0,opp:0}); setCurrentQ(1);
    setLastPlay(null); setTimeouts(2); setSubs(3); setShowSub(false); setBigPlay(null);
    setPaused(false); pausedRef.current=false;
    setPhase("idle"); setTimeout(()=>setPhase("sim"),60);
  }

  // ─── Game simulation loop ────────────────────────────────────────────────────
  useEffect(()=>{
    if(phase!=="sim")return;
    const snap=gameRef.current; if(!snap)return;
    const {res,lbl,isSeason}=snap;
    if(!res.plays?.length)return;
    let idx=0,myR=0,oppR=0,qR=1,stopped=false;
    let t;

    function tick(){
      if(stopped)return;
      if(pausedRef.current){t=setTimeout(tick,180);return;}
      if(idx<res.plays.length){
        const line=res.plays[idx];
        if(line){
          if(line.side==="quarter"){
            myR=line.myScore; oppR=line.oppScore;
            setLiveScore({my:myR,opp:oppR});
            qR=line.q+1; setCurrentQ(Math.min(qR,4));
            if(line.q<4){setQuarterBreak(line.q);setTimeout(()=>setQuarterBreak(null),3200);}
          } else {
            setLastPlay(line);
          }
          setLog(prev=>[...prev,line]);
          if(line.big&&line.player){setBigPlay(line);setTimeout(()=>setBigPlay(null),2200);}
          if(logRef.current)logRef.current.scrollTop=logRef.current.scrollHeight;
        }
        idx++;
        const spd=speedRef.current;
        const delay=spd===3?120:spd===2?380:800;
        t=setTimeout(tick,delay);
      } else {
        // Game over
        setResult(res); setPhase("done");
        setRecord(r=>res.win?{w:r.w+1,l:r.l}:{w:r.w,l:r.l+1});
        if(!res.win) setWinStreak(0);
        const arenaBonus=arena.scoreboard>0?(1+[.05,.10,.15][arena.scoreboard-1]):1;
        setCoins(c=>c+Math.round(res.reward*arenaBonus));
        setHistory(h=>[{lbl,my:res.myTotal,opp:res.oppTotal,win:res.win,reward:res.reward},...h.slice(0,24)]);
        // Rival wins tracking + rewards
        if(res.win && snap?.isRival){
          setRivalWins(rw=>{
            const nrw=rw+1;
            const rivalMilestones=[{w:1,coins:1000},{w:3,pack:"silver"},{w:5,pack:"gold"},{w:10,pack:"diamond"}];
            const hit=rivalMilestones.find(m=>m.w===nrw);
            if(hit){
              if(hit.coins)setCoins(c=>c+hit.coins);
              if(hit.pack){const pd=PACK_DEFS.find(p=>p.id===hit.pack);if(pd)setTimeout(()=>triggerPackOpen(pd),1800);}
            }
            return nrw;
          });
          setWeeklyProg(prev=>{
            const n={...prev};
            getWeeklyChallenges(getWeekSeed()).forEach(ch=>{
              if(ch.type==="rival")n[ch.id]=Math.min((n[ch.id]||0)+1,ch.target);
            });
            return n;
          });
        }
        if(res.win){
          updateDaily("win",1);
          // ── Win streak ────────────────────────────────────────────────────
          setWinStreak(s=>{
            const ns=s+1;
            setBestStreak(b=>Math.max(b,ns));
            const bonus=getStreakBonus(ns);
            if(bonus){
              setStreakMsg(bonus);
              setTimeout(()=>setStreakMsg(null),3500);
              setCoins(c=>c+bonus.coinBonus);
              if(bonus.packBonus){
                const pd=PACK_DEFS.find(p=>p.id===bonus.packBonus);
                if(pd)setTimeout(()=>triggerPackOpen(pd),2000);
              }
            }
            return ns;
          });
          // ── Weekly challenge progress ──────────────────────────────────────
          const wk=getWeekSeed();
          setWeeklyProg(prev=>{
            const n={...prev};
            getWeeklyChallenges(wk).forEach(ch=>{
              if(ch.type==="wins") n[ch.id]=Math.min((n[ch.id]||0)+1,ch.target);
              if(ch.type==="streak"&&winStreak+1>=ch.target) n[ch.id]=ch.target;
              if(ch.type==="ovr_win"&&teamOvr>=ch.target) n[ch.id]=Math.min((n[ch.id]||0)+1,ch.target);
              if(ch.type==="no_sub"&&subs===3) n[ch.id]=Math.min((n[ch.id]||0)+1,ch.target);
            });
            return n;
          });
          // ── Event progress ────────────────────────────────────────────────
          const activeEvs=getActiveEvents(getWeekSeed());
          setEventProg(prev=>{
            const n={...prev};
            activeEvs.forEach(ev=>{
              if(ev.type==="winChallenge") n[ev.id]=Math.min((n[ev.id]||0)+1,ev.target||5);
              if(ev.type==="rivalChallenge"&&rival&&oppLabel===rival.name) n[ev.id]=Math.min((n[ev.id]||0)+1,3);
              if(ev.type==="scoreChallenge"&&res.myTotal>=ev.target) n[ev.id]=ev.target||1;
            });
            return n;
          });
          // ── Coin event boost ──────────────────────────────────────────────
          activeEvs.forEach(ev=>{
            if(ev.type==="coinBoost")setCoins(c=>c+Math.round(res.reward*(ev.mult-1)));
          });
          setWins(w=>{
            const nw=w+1;
            // Milestone packs
            const ms=[{w:5,p:"bronze"},{w:10,p:"silver"},{w:25,p:"gold"},{w:50,p:"diamond"},{w:100,p:"legend"}];
            const hit=ms.find(m=>m.w===nw);
            if(hit){const d=PACK_DEFS.find(p=>p.id===hit.p);if(d)setTimeout(()=>triggerPackOpen(d),1800);}
            return nw;
          });
        }
        updateDaily("score",res.myTotal);
        // Weekly big_score challenge
        if(res.myTotal>=110){
          const wk=getWeekSeed();
          setWeeklyProg(prev=>{
            const n={...prev};
            getWeeklyChallenges(wk).forEach(ch=>{
              if(ch.type==="big_score") n[ch.id]=Math.min((n[ch.id]||0)+1,ch.target);
            });
            return n;
          });
        }
        // Event score challenge
        getActiveEvents(getWeekSeed()).forEach(ev=>{
          if(ev.type==="defenseChallenge"&&res.oppTotal<ev.target){
            setEventProg(prev=>({...prev,[ev.id]:ev.target||1}));
          }
        });
        // Season
        if(isSeason&&season){
          setSeason(prev=>{
            if(!prev)return prev;
            const games=prev.games.map((g,i)=>i===prev.idx?{...g,played:true,win:res.win}:g);
            const ni=prev.idx+1;
            const sw=games.filter(g=>g.win).length;
            if(seasonPhase==="playoffs"&&res.win){setSeasonPhase("finals");}
            else if(seasonPhase==="finals"&&res.win){
              setSeasonPhase("won");setSeasonsWon(s=>s+1);setChampsWon(c=>c+1);
              setCoins(c=>c+8000);
              setTimeout(()=>{const d=PACK_DEFS.find(p=>p.id==="legend");if(d)triggerPackOpen(d);},2000);
            } else if((seasonPhase==="playoffs"||seasonPhase==="finals")&&!res.win){setSeasonPhase("lost");}
            else if(ni>=10&&sw>=6){
              setSeasonPhase("playoffs");setSeasonsWon(s=>s+1);
              setTimeout(()=>{const d=PACK_DEFS.find(p=>p.id==="gold");if(d)triggerPackOpen(d);},2000);
            } else if(ni>=10){setSeasonPhase("lost");}
            return{...prev,games,idx:ni};
          });
        }
        checkAch();
      }
    }
    const spd=speedRef.current;
    t=setTimeout(tick,spd===3?120:380);
    return()=>{stopped=true;clearTimeout(t);};
  },[phase]);

  // ─── Splash must render before pack overlay ─────────────────────────────────
  if(splash){
    return (
      <>
        <style>{CSS}</style>
        <div style={{position:"fixed",inset:0,
          background:"radial-gradient(ellipse at 50% 30%, #1a0a2e 0%, #060810 70%)",
          display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
          zIndex:999,padding:24,overflow:"hidden"}}>
          <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:.06}} viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice">
            <rect x="30" y="80" width="340" height="540" rx="5" fill="none" stroke="#FFD700" strokeWidth="2"/>
            <circle cx="200" cy="350" r="70" fill="none" stroke="#FFD700" strokeWidth="2"/>
            <line x1="30" y1="350" x2="370" y2="350" stroke="#FFD700" strokeWidth="2"/>
            <rect x="110" y="80" width="180" height="130" fill="none" stroke="#FFD700" strokeWidth="1.5"/>
            <rect x="110" y="490" width="180" height="130" fill="none" stroke="#FFD700" strokeWidth="1.5"/>
          </svg>
          {SPLASH_STARS.map((s,i)=>(
            <div key={i} style={{position:"absolute",
              left:`${s.x}%`,top:`${s.y}%`,
              width:s.big?"3px":"2px",height:s.big?"3px":"2px",
              borderRadius:"50%",background:"white",opacity:s.op,
              animation:`pulse ${s.dur}s ease-in-out ${s.delay}s infinite`}}/>
          ))}
          <div style={{fontSize:"5rem",marginBottom:8,animation:"bounce 1.2s ease-in-out infinite",
            filter:"drop-shadow(0 0 30px #FF6B00) drop-shadow(0 0 60px #FF6B00)"}}>🏀</div>
          <div style={{fontFamily:"'Bebas Neue'",fontSize:".9rem",letterSpacing:"7px",color:"#FF6B00",marginBottom:6,opacity:.9}}>GC REMIX GAMES PRESENTS</div>
          <div style={{fontFamily:"'Bebas Neue'",fontSize:"clamp(3rem,11vw,5rem)",letterSpacing:"5px",lineHeight:.95,textAlign:"center",
            background:"linear-gradient(135deg,#FFD700 0%,#FF6B00 40%,#FF00FF 100%)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            filter:"drop-shadow(0 0 24px rgba(255,107,0,0.3))",marginBottom:6}}>
            NBA<br/>DYNASTY
          </div>
          <div style={{fontSize:".8rem",color:"var(--dim)",letterSpacing:"3px",textTransform:"uppercase",marginBottom:32}}>Build Your Ultimate Legacy</div>
          <div style={{display:"flex",gap:8,marginBottom:36,flexWrap:"wrap",justifyContent:"center"}}>
            {Object.entries(RARITY_CONFIG).reverse().map(([r,cfg])=>(
              <span key={r} style={{fontSize:".65rem",padding:"3px 10px",borderRadius:20,fontWeight:700,
                fontFamily:"'Barlow Condensed'",letterSpacing:1,
                background:cfg.color+"18",color:cfg.color,border:`1px solid ${cfg.color}44`}}>{r}</span>
            ))}
          </div>
          <button onClick={()=>setSplash(false)} style={{
            background:"linear-gradient(135deg,#FF6B00,#FFD700)",border:"none",borderRadius:14,
            padding:"17px 56px",fontFamily:"'Bebas Neue'",fontSize:"1.7rem",letterSpacing:"4px",
            color:"#000",cursor:"pointer",boxShadow:"0 0 40px rgba(255,107,0,0.5)",
            WebkitTapHighlightColor:"transparent",position:"relative",zIndex:10}}>
            TAP TO PLAY
          </button>
          <div style={{position:"absolute",bottom:16,fontSize:".65rem",color:"#2a2a4a",letterSpacing:"1px",textAlign:"center"}}>
            GC REMIX GAMES v2.0 · {PLAYERS.length} Players · All Eras
          </div>
        </div>
      </>
    );
  }

  // ─── Pack opening overlay ────────────────────────────────────────────────────
  if(packAnim){
    return (
      <>
        <style>{CSS}</style>
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.97)",display:"flex",
          flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:300,padding:16}}>
          {packAnim==="opening"&&packDef&&(
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:"5rem",animation:"spin 0.9s ease-out,glow 1s ease infinite",marginBottom:14,display:"inline-block"}}>{packDef.emoji}</div>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:"2.2rem",letterSpacing:3,
                background:`linear-gradient(135deg,${packDef.col1},${packDef.col2})`,
                WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                Opening {packDef.name}...
              </div>
              <div style={{marginTop:10,fontSize:".78rem",color:"var(--dim)"}}>Get ready...</div>
            </div>
          )}
          {packAnim==="reveal"&&(
            <div style={{width:"100%",maxWidth:740}}>
              <div style={{textAlign:"center",marginBottom:14}}>
                <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.8rem",letterSpacing:2,
                  background:`linear-gradient(135deg,${packDef?.col1||"#gold"},${packDef?.col2||"#fff"})`,
                  WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                  {packDef?.name}
                </div>
                <div style={{fontSize:".75rem",color:"var(--dim)"}}>
                  {packCards.filter((_,i)=>i<revealIdx).length}/{packCards.length} cards revealed
                </div>
              </div>
              <div style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:12,marginBottom:20}}>
                {packCards.map((pl,i)=>(
                  <div key={pl.id} style={{
                    opacity:i<revealIdx?1:0,
                    transform:i<revealIdx?"scale(1) translateY(0)":"scale(0.6) translateY(30px)",
                    transition:"all .38s cubic-bezier(0.175,0.885,0.32,1.275)",
                    position:"relative",
                  }}>
                    <PlayerCard player={pl} size={136}/>
                    {pl.isNew&&i<revealIdx&&(
                      <div style={{position:"absolute",top:8,left:"50%",transform:"translateX(-50%)",
                        background:"linear-gradient(135deg,#FF6B00,#FFD700)",color:"#000",
                        fontSize:".6rem",fontWeight:900,padding:"3px 8px",borderRadius:6,whiteSpace:"nowrap",
                        boxShadow:"0 2px 8px rgba(255,107,0,0.5)"}}>
                        ✨ NEW!
                      </div>
                    )}
                    {!pl.isNew&&i<revealIdx&&(
                      <div style={{position:"absolute",top:8,left:"50%",transform:"translateX(-50%)",
                        background:"rgba(0,0,0,0.8)",color:"var(--dim)",
                        fontSize:".6rem",fontWeight:700,padding:"2px 7px",borderRadius:6,whiteSpace:"nowrap"}}>
                        DUP
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {revealIdx>=packCards.length&&(
                <div style={{textAlign:"center"}}>
                  <div style={{marginBottom:12,fontSize:".85rem",color:"var(--dim)"}}>
                    🎉 {packCards.filter(p=>p.isNew).length} new player{packCards.filter(p=>p.isNew).length!==1?"s":""} added!
                  </div>
                  <button onClick={collectPack} style={{
                    background:"linear-gradient(135deg,var(--org),var(--gold))",
                    border:"none",color:"#000",borderRadius:12,padding:"13px 36px",
                    fontFamily:"'Bebas Neue'",fontSize:"1.5rem",letterSpacing:2,cursor:"pointer"}}>
                    Collect Cards
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </>
    );
  }


  // ─── Main render ─────────────────────────────────────────────────────────────
  return (
    <>
      <style>{CSS}</style>

      {/* Big Play Moment */}
      {bigPlay&&(
        <div style={{position:"fixed",top:64,right:10,zIndex:400,pointerEvents:"none",animation:"slideInR .35s cubic-bezier(.175,.885,.32,1.275)",maxWidth:200}}>
          <div style={{background:"linear-gradient(135deg,rgba(10,10,20,.97),rgba(20,10,30,.97))",
            border:`2px solid ${bigPlay.side==="my"?"var(--gold)":"var(--red)"}`,borderRadius:12,
            padding:"10px 12px",display:"flex",alignItems:"center",gap:10,
            boxShadow:`0 0 24px ${bigPlay.side==="my"?"rgba(255,215,0,.4)":"rgba(230,57,70,.4)"}`}}>
            <div style={{flexShrink:0}}><PlayerCard player={bigPlay.player} size={52} showAbilities={false}/></div>
            <div>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:"1rem",letterSpacing:1,
                color:bigPlay.side==="my"?"var(--gold)":"var(--red)"}}>
                {bigPlay.emoji} {bigPlay.player.ovr>=96?"UNSTOPPABLE!":bigPlay.player.ovr>=93?"BIG PLAY!":"NICE!"}
              </div>
              <div style={{fontSize:".65rem",color:"rgba(255,255,255,.7)",marginTop:1}}>{bigPlay.player.name}</div>
            </div>
          </div>
        </div>
      )}

      {/* Achievement popup */}
      {newAch&&(
        <div style={{position:"fixed",top:16,left:"50%",transform:"translateX(-50%)",
          background:"linear-gradient(135deg,#1a0a00,#3d1a00)",border:"2px solid var(--gold)",
          borderRadius:12,padding:"12px 22px",zIndex:500,display:"flex",alignItems:"center",gap:12,
          boxShadow:"0 4px 24px rgba(255,215,0,.35)",animation:"slideUp .4s ease",minWidth:270}}>
          <div style={{fontSize:"2rem"}}>{newAch.emoji}</div>
          <div>
            <div style={{fontSize:".62rem",color:"var(--org)",fontWeight:700,letterSpacing:1,textTransform:"uppercase"}}>Achievement Unlocked!</div>
            <div style={{fontFamily:"'Bebas Neue'",fontSize:"1rem",color:"var(--gold)"}}>{newAch.name}</div>
            <div style={{fontSize:".72rem",color:"var(--dim)"}}>{newAch.desc}</div>
          </div>
        </div>
      )}

      <div className="app">
        {/* Header */}
        <div className="hdr">
          <div style={{display:"flex",alignItems:"baseline",gap:10}}>
            <span className="logo">NBA Dynasty</span>
            <span className="rec-badge">
              <span style={{color:"var(--grn)"}}>{record.w}W</span>
              <span style={{color:"var(--dim)"}}>–</span>
              <span style={{color:"var(--red)"}}>{record.l}L</span>
            </span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",justifyContent:"flex-end"}}>
            {saveMsg&&<span style={{fontSize:".68rem",color:saveMsg==="saved"?"var(--grn)":"var(--gold)",
              background:"rgba(0,0,0,0.5)",padding:"3px 8px",borderRadius:6}}>
              {saveMsg==="saved"?"💾 Saved":"✅ Loaded"}</span>}
            {winStreak>=3&&(
              <span style={{fontSize:".72rem",fontWeight:700,padding:"3px 8px",borderRadius:20,
                background:"rgba(255,107,0,0.15)",color:"var(--org)",border:"1px solid rgba(255,107,0,0.3)"}}>
                🔥{winStreak}
              </span>
            )}
            <span onClick={()=>setTab("ranked")} style={{fontSize:".72rem",fontWeight:700,padding:"3px 8px",
              borderRadius:20,cursor:"pointer",
              background:`${getLeague(wins).color}18`,color:getLeague(wins).color,
              border:`1px solid ${getLeague(wins).color}44`}}>
              {getLeague(wins).emoji} {getLeague(wins).name.split(" ")[0]}
            </span>
            <button onClick={()=>{setTutorialDone(false);setTutorialStep(0);}} title="Tutorial" style={{
              background:"rgba(255,215,0,0.1)",border:"1px solid rgba(255,215,0,0.25)",
              borderRadius:"50%",width:28,height:28,cursor:"pointer",color:"var(--gold)",
              fontWeight:700,fontSize:".85rem",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>?</button>
            <div className="coin-pill">🪙 {coins.toLocaleString()}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          {[["team","👥 Team"],["store","📦 Packs"],["game","🏀 Play"],["ranked","🏅 Ranked"],["season","🏆 Season"],["daily","📅 Daily"],["arena","🏟️ Arena"],["history","📋 History"],["settings","⚙️"]].map(([id,lbl])=>(
            <button key={id} className={"tab"+(tab===id?" active":"")} onClick={()=>setTab(id)}>{lbl}</button>
          ))}
        </div>

        <div className="pg">

          {/* ══ TEAM ══ */}
          {tab==="team"&&(
            <div className="lineup-wrap">
              {/* Lineup column */}
              <div className="lineup-col" style={{maxWidth:310}}>
                <div className="lu-title">Starting 5 · tap to remove</div>
                {POSITIONS.map((pos,idx)=>{
                  const pl=lineupPlayers[idx];
                  return pl?(
                    <div key={pos} className="slot in-lu" onClick={()=>toggleLineup(pl)}>
                      <div className="s-pos">{pos}</div>
                      <div style={{flex:1}}>
                        <div className="s-name">{pl.name}</div>
                        <div className="s-sub">{pl.era} · {pl.team}</div>
                      </div>
                      <div className="s-ovr">{pl.ovr}</div>
                    </div>
                  ):(
                    <div key={pos} className="slot empty">
                      <div className="s-pos">{pos}</div>
                      <div style={{fontSize:".78rem",color:"var(--dim)"}}>Empty</div>
                    </div>
                  );
                })}

                {/* Team OVR */}
                <div className="team-ovr-wrap">
                  <div style={{fontSize:".65rem",color:"var(--dim)",textTransform:"uppercase",letterSpacing:1,marginBottom:3}}>Team Overall</div>
                  <div className="team-ovr">{teamOvr||"—"}</div>
                  {chemistry.length>0&&(
                    <div style={{marginTop:10}}>
                      {chemistry.map(c=>(
                        <div key={c.id} style={{display:"flex",alignItems:"center",gap:6,
                          background:"rgba(255,215,0,0.07)",border:"1px solid rgba(255,215,0,0.2)",
                          borderRadius:7,padding:"5px 8px",marginBottom:4}}>
                          <span>{c.emoji}</span>
                          <span style={{fontSize:".72rem",fontWeight:700,color:"var(--gold)",flex:1}}>{c.name}</span>
                          <span style={{fontSize:".72rem",color:"var(--grn)",fontWeight:700}}>+{c.bonus} OVR</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Collection */}
              <div style={{flex:2,minWidth:260}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div>
                    <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.4rem",letterSpacing:1}}>My Collection</div>
                    <div style={{fontSize:".72rem",color:"var(--dim)"}}>{ownedIds.size} players · tap card to view</div>
                  </div>
                </div>
                <div className="card-grid">
                  {PLAYERS.filter(p=>ownedIds.has(p.id)).sort((a,b)=>b.ovr-a.ovr).map(pl=>{
                    const inLu=lineupIds.includes(pl.id);
                    const tier=upgrades[pl.id]??0;
                    return(
                      <div key={pl.id} style={{position:"relative"}}>
                        <div className={"card-wrap"+(inLu?" in-lineup":"")} onClick={()=>setModal(pl)}>
                          <PlayerCard player={pl} size={172} upgradeTier={tier}/>
                        </div>
                        <button onClick={()=>toggleLineup(pl)} style={{
                          width:"100%",marginTop:4,padding:"5px",borderRadius:6,border:"1px solid",
                          background:inLu?"rgba(46,204,113,.12)":"rgba(255,255,255,.04)",
                          borderColor:inLu?"var(--grn)":"var(--bdr)",
                          color:inLu?"var(--grn)":"var(--dim)",
                          fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".7rem",cursor:"pointer"}}>
                          {inLu?"✓ In Lineup":"+ Add to Lineup"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ══ STORE ══ */}
          {tab==="store"&&(
            <div>
              {/* Sub-nav */}
              <div style={{display:"flex",gap:3,marginBottom:16,background:"var(--surf2)",borderRadius:10,padding:3,border:"1px solid var(--bdr)"}}>
                {[["packs","📦 Packs"],["market","🏪 Market"],["milestones","🏆 Milestones"]].map(([id,lbl])=>(
                  <button key={id} onClick={()=>setStoreTab(id)} style={{flex:1,padding:"8px 4px",border:"none",borderRadius:8,
                    cursor:"pointer",fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".82rem",transition:"all .18s",
                    background:storeTab===id?"var(--surf)":"transparent",color:storeTab===id?"var(--gold)":"var(--dim)"}}>
                    {lbl}
                  </button>
                ))}
              </div>

              {storeTab==="packs"&&(
                <div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                    <div>
                      <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.6rem",letterSpacing:1}}>Pack Store</div>
                      <div style={{fontSize:".72rem",color:"var(--dim)"}}>Open packs to collect legends from every era</div>
                    </div>
                    <button onClick={()=>{setTutorialDone(false);setTutorialStep(0);}} title="Tutorial" style={{
              background:"rgba(255,215,0,0.1)",border:"1px solid rgba(255,215,0,0.25)",
              borderRadius:"50%",width:28,height:28,cursor:"pointer",color:"var(--gold)",
              fontWeight:700,fontSize:".85rem",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>?</button>
            <div className="coin-pill">🪙 {coins.toLocaleString()}</div>
                  </div>
                  <div className="pack-grid">
                    {PACK_DEFS.map(def=>{
                      const can=coins>=def.cost;
                      return(
                        <div key={def.id} className="pack-card" style={{
                          background:`linear-gradient(145deg,${def.col1}22,${def.col2}11)`,
                          border:`1px solid ${def.col1}55`,
                        }}>
                          <div style={{position:"absolute",top:0,left:0,right:0,height:3,
                            background:`linear-gradient(90deg,${def.col1},${def.col2})`}}/>
                          <div style={{fontSize:"2.8rem",marginBottom:8}}>{def.emoji}</div>
                          <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.35rem",letterSpacing:1,
                            background:`linear-gradient(135deg,${def.col1},${def.col2})`,
                            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:4}}>
                            {def.name}
                          </div>
                          <div style={{fontSize:".74rem",color:"var(--dim)",marginBottom:10,lineHeight:1.45}}>{def.desc}</div>
                          <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:12}}>
                            {Object.entries(def.weights).filter(([,w])=>w>0).map(([r,w])=>(
                              <span key={r} style={{fontSize:".6rem",padding:"2px 7px",borderRadius:6,fontWeight:700,
                                fontFamily:"'Barlow Condensed'",letterSpacing:.5,
                                background:RARITY_CONFIG[r]?.color+"18",color:RARITY_CONFIG[r]?.color,
                                border:`1px solid ${RARITY_CONFIG[r]?.color}44`}}>
                                {r} {w}%
                              </span>
                            ))}
                          </div>
                          <button onClick={()=>buyPack(def)} disabled={!can} style={{
                            width:"100%",padding:"10px",borderRadius:8,border:"none",
                            background:can?`linear-gradient(135deg,${def.col1},${def.col2})`:"var(--surf2)",
                            color:can?"#fff":"var(--dim)",fontFamily:"'Barlow Condensed'",fontWeight:700,
                            fontSize:".88rem",letterSpacing:.5,cursor:can?"pointer":"not-allowed",opacity:can?1:.45}}>
                            🪙 {def.cost.toLocaleString()} · Open Pack
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {storeTab==="market"&&(
                <div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                    <div>
                      <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.6rem",letterSpacing:1}}>Player Market</div>
                      <div style={{fontSize:".72rem",color:"var(--dim)"}}>Buy specific players directly</div>
                    </div>
                    <button onClick={()=>{setTutorialDone(false);setTutorialStep(0);}} title="Tutorial" style={{
              background:"rgba(255,215,0,0.1)",border:"1px solid rgba(255,215,0,0.25)",
              borderRadius:"50%",width:28,height:28,cursor:"pointer",color:"var(--gold)",
              fontWeight:700,fontSize:".85rem",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>?</button>
            <div className="coin-pill">🪙 {coins.toLocaleString()}</div>
                  </div>
                  <div className="filters">
                    {ERAS.map(e=><button key={e} className={"fb"+(eraFilter===e?" on":"")} onClick={()=>setEraFilter(e)}>{e}</button>)}
                  </div>
                  <div className="filters">
                    {POS_FILTERS.map(p=><button key={p} className={"fb"+(posFilter===p?" on":"")} onClick={()=>setPosFilter(p)}>{p}</button>)}
                  </div>
                  <div className="filters">
                    {["All","Bronze","Silver","Gold","Elite","Legend","Diamond"].map(r=>(
                      <button key={r} className={`fb rarity-${r}${rarFilter===r?" on":""}`} onClick={()=>setRarFilter(r)}>{r}</button>
                    ))}
                  </div>
                  <div style={{display:"flex",gap:8,marginBottom:14,alignItems:"center"}}>
                    <span style={{fontSize:".72rem",color:"var(--dim)"}}>Sort:</span>
                    {[["ovr","OVR"],["cost","Price"],["name","Name"]].map(([k,l])=>(
                      <button key={k} className={"fb"+(sortBy===k?" on":"")} onClick={()=>setSortBy(k)}>{l}</button>
                    ))}
                  </div>
                  <div className="card-grid">
                    {visiblePlayers.map(pl=>{
                      const owned=ownedIds.has(pl.id);
                      const mktPrice=pl.cost*2;
                      const can=!owned&&coins>=mktPrice;
                      return(
                        <div key={pl.id} style={{position:"relative",opacity:owned?.7:1}}>
                          <div className="card-wrap" onClick={()=>setModal(pl)}>
                            <PlayerCard player={pl} size={172}/>
                          </div>
                          {owned?(
                            <div style={{marginTop:4,textAlign:"center",fontSize:".7rem",color:"var(--grn)",fontWeight:700}}>✓ OWNED</div>
                          ):(
                            <button onClick={()=>{
                              if(!can)return;
                              setCoins(c=>c-mktPrice);
                              const ns=new Set([...ownedIds,pl.id]);
                              setOwnedIds(ns);ownedRef.current=ns;
                              setTimeout(()=>{updateDaily("own",0);updateDaily("legend",0);updateDaily("diamond",0);checkAch();},50);
                            }} disabled={!can} style={{
                              width:"100%",marginTop:4,padding:"5px",borderRadius:6,border:"none",
                              background:can?"linear-gradient(135deg,var(--org),#ffb347)":"var(--surf2)",
                              color:can?"#000":"var(--dim)",fontFamily:"'Barlow Condensed'",fontWeight:700,
                              fontSize:".7rem",cursor:can?"pointer":"not-allowed",opacity:can?1:.4}}>
                              🪙 {mktPrice.toLocaleString()}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {storeTab==="milestones"&&(
                <div>
                  <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.6rem",letterSpacing:1,marginBottom:4}}>Win Milestones</div>
                  <div style={{fontSize:".72rem",color:"var(--dim)",marginBottom:14}}>Hit win thresholds for free packs</div>
                  {[{w:5,p:"Bronze Pack",e:"🥉"},{w:10,p:"Silver Pack",e:"🥈"},{w:25,p:"Gold Pack",e:"🥇"},{w:50,p:"Diamond Pack",e:"💎"},{w:100,p:"Legend Pack",e:"👑"}].map(m=>(
                    <div key={m.w} style={{background:"var(--surf)",border:`1px solid ${wins>=m.w?"var(--gold)":"var(--bdr)"}`,
                      borderRadius:10,padding:"12px 14px",display:"flex",alignItems:"center",gap:12,marginBottom:8,
                      opacity:wins>=m.w?1:.5}}>
                      <div style={{fontSize:"1.8rem"}}>{m.e}</div>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:700,fontSize:".88rem"}}>{m.w} Wins Milestone</div>
                        <div style={{fontSize:".72rem",color:"var(--dim)"}}>Reward: {m.p}</div>
                      </div>
                      <div style={{fontSize:".72rem",fontWeight:700,padding:"3px 10px",borderRadius:6,
                        background:wins>=m.w?"rgba(46,204,113,.15)":"var(--surf2)",
                        color:wins>=m.w?"var(--grn)":"var(--dim)",
                        border:`1px solid ${wins>=m.w?"var(--grn)":"var(--bdr)"}`}}>
                        {wins>=m.w?"✓ Done":`${wins}/${m.w}`}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ══ GAME ══ */}
          {tab==="game"&&(
            <div>
              {lineupPlayers.length<5&&<div className="warn">⚠️ Add 5 players to your lineup before playing.</div>}
              <div className="game-wrap">
                {/* My team */}
                <div className="gpanel" style={{minWidth:200,maxWidth:240}}>
                  <div className="lu-title">Your Lineup · OVR {teamOvr||"—"}</div>
                  {lineupPlayers.map((pl,i)=>(
                    <div key={pl.id} style={{display:"flex",alignItems:"center",gap:7,
                      padding:"7px 8px",background:"var(--surf2)",borderRadius:7,marginBottom:5,
                      border:`1px solid ${lastPlay?.side==="my"&&lastPlay?.player?.id===pl.id?"var(--gold)":"var(--bdr)"}`,
                      transition:"border-color .2s"}}>
                      <div style={{flexShrink:0}}><PlayerCard player={pl} size={32} showAbilities={false}/></div>
                      <div style={{flex:1,overflow:"hidden"}}>
                        <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".8rem",
                          whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{pl.name}</div>
                        <div style={{fontSize:".6rem",color:"var(--dim)"}}>{pl.pos}</div>
                      </div>
                      <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.1rem",color:"var(--gold)"}}>{pl.ovr}</div>
                    </div>
                  ))}
                  {chemistry.length>0&&(
                    <div style={{marginTop:8,padding:"6px 8px",background:"rgba(255,215,0,.06)",
                      border:"1px solid rgba(255,215,0,.2)",borderRadius:7,fontSize:".7rem"}}>
                      ⚗️ <span style={{color:"var(--gold)",fontWeight:700}}>+{chemBonus} Chemistry</span>
                    </div>
                  )}
                </div>

                {/* Center */}
                <div className="gpanel" style={{flex:2}}>
                  <div className="lu-title">Game Center</div>

                  {phase==="idle"&&(
                    <div style={{textAlign:"center",padding:"30px 0"}}>
                      <div style={{fontSize:"3rem",marginBottom:10,animation:"bounce 1.2s ease-in-out infinite"}}>🏀</div>
                      <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:"1.1rem",marginBottom:4}}>Ready to compete?</div>
                      <div style={{fontSize:".78rem",color:"var(--dim)",marginBottom:18}}>Win to earn coins and unlock better players</div>
                      <button className="btn btn-p" onClick={()=>startGame()} disabled={lineupPlayers.length<5}
                        style={{padding:"12px 32px",fontSize:"1rem",letterSpacing:1}}>
                        🏀 Find a Game
                      </button>
                    </div>
                  )}

                  {(phase==="sim"||phase==="done")&&(
                    <>
                      {/* Speed + pause row */}
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                        <span style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".78rem",color:"var(--gold)"}}>YOU</span>
                        {phase==="sim"&&(
                          <div style={{display:"flex",gap:4,alignItems:"center"}}>
                            {[1,2,3].map(s=>(
                              <button key={s} onClick={()=>setGameSpeed(s)} style={{
                                padding:"2px 8px",borderRadius:5,border:"1px solid",fontSize:".65rem",fontWeight:700,cursor:"pointer",
                                borderColor:gameSpeed===s?"var(--gold)":"var(--bdr)",
                                background:gameSpeed===s?"rgba(255,215,0,.15)":"transparent",
                                color:gameSpeed===s?"var(--gold)":"var(--dim)"}}>
                                {s===1?"🐢":s===2?"▶":"⚡"}
                              </button>
                            ))}
                            <button onClick={()=>setPaused(p=>!p)} style={{
                              padding:"2px 8px",borderRadius:5,border:"1px solid",fontSize:".7rem",fontWeight:700,cursor:"pointer",
                              borderColor:paused?"var(--org)":"var(--bdr)",
                              background:paused?"rgba(255,107,0,.15)":"transparent",
                              color:paused?"var(--org)":"var(--dim)"}}>
                              {paused?"▶":"⏸"}
                            </button>
                          </div>
                        )}
                        <span style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".78rem",color:"var(--red)"}}>{oppLabel}</span>
                      </div>

                      {/* Mini court */}
                      <MiniCourt phase={paused?"done":phase} lastPlay={lastPlay} myTeam={lineupPlayers} oppTeam={oppRoster}/>

                      {/* Scoreboard */}
                      <div className="scoreboard" style={{marginTop:8,marginBottom:6}}>
                        <div style={{textAlign:"center"}}>
                          <div className={"score-num score-my"} style={{
                            animation:phase==="sim"&&lastPlay?.side==="my"?"scoreFlash .4s ease":"none"}}>
                            {result?.myTotal??liveScore.my}
                          </div>
                          <div style={{fontSize:".6rem",color:"var(--dim)",letterSpacing:1,fontFamily:"'Barlow Condensed'",fontWeight:700}}>YOU</div>
                        </div>
                        <div style={{textAlign:"center",flex:1}}>
                          {phase==="sim"?(
                            <>
                              <div className="q-dots">{[1,2,3,4].map(q=>(
                                <div key={q} className={"q-dot"+(q<currentQ?" done":q===currentQ?" active":"")}/>
                              ))}</div>
                              <div style={{fontSize:".65rem",color:paused?"var(--org)":"var(--dim)",letterSpacing:2,fontFamily:"'Barlow Condensed'",fontWeight:700}}>
                                {paused?"⏸ PAUSED":`Q${currentQ}`}
                              </div>
                              {lastPlay&&!lastPlay.side.includes("quarter")&&(
                                <div style={{fontSize:".6rem",color:lastPlay.side==="my"?"#6effa0":lastPlay.side==="opp"?"#ff8fa3":"var(--blue)",
                                  marginTop:3,fontFamily:"'Barlow Condensed'",fontWeight:700,whiteSpace:"nowrap",
                                  overflow:"hidden",textOverflow:"ellipsis",maxWidth:120,margin:"3px auto 0"}}>
                                  {lastPlay.emoji} {lastPlay.text?.split(" ").slice(0,4).join(" ")}
                                </div>
                              )}
                            </>
                          ):(
                            <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.3rem",color:"var(--dim)"}}>FINAL</div>
                          )}
                        </div>
                        <div style={{textAlign:"center"}}>
                          <div className={"score-num score-opp"} style={{
                            animation:phase==="sim"&&lastPlay?.side==="opp"?"scoreFlash .4s ease":"none"}}>
                            {result?.oppTotal??liveScore.opp}
                          </div>
                          <div style={{fontSize:".6rem",color:"var(--dim)",letterSpacing:1,fontFamily:"'Barlow Condensed'",fontWeight:700}}>OPP</div>
                        </div>
                      </div>

                      {/* Coaching controls */}
                      {phase==="sim"&&(
                        <div style={{display:"flex",gap:6,marginBottom:6}}>
                          <button disabled={timeouts===0} onClick={()=>{if(timeouts>0){setTimeouts(t=>t-1);setPaused(true);}}} style={{
                            flex:1,padding:"7px",borderRadius:7,border:"1px solid",fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".75rem",
                            cursor:timeouts>0?"pointer":"not-allowed",
                            borderColor:timeouts>0?"var(--org)":"var(--bdr)",
                            background:timeouts>0?"rgba(255,107,0,.1)":"transparent",
                            color:timeouts>0?"var(--org)":"var(--dim)"}}>
                            ⏱ Timeout ({timeouts})
                          </button>
                          <button disabled={subs===0} onClick={()=>{if(subs>0){setPaused(true);setShowSub(s=>!s);}}} style={{
                            flex:1,padding:"7px",borderRadius:7,border:"1px solid",fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".75rem",
                            cursor:subs>0?"pointer":"not-allowed",
                            borderColor:subs>0?"var(--grn)":"var(--bdr)",
                            background:subs>0?"rgba(46,204,113,.1)":"transparent",
                            color:subs>0?"var(--grn)":"var(--dim)"}}>
                            🔄 Sub ({subs})
                          </button>
                          {paused&&<button onClick={()=>{setPaused(false);setShowSub(false);}} style={{
                            flex:1,padding:"7px",borderRadius:7,border:"1px solid var(--gold)",
                            background:"rgba(255,215,0,.12)",color:"var(--gold)",
                            fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".75rem",cursor:"pointer"}}>
                            ▶ Resume
                          </button>}
                        </div>
                      )}

                      {/* Sub menu */}
                      {showSub&&paused&&(
                        <div style={{background:"var(--surf2)",border:"1px solid var(--grn)",borderRadius:10,padding:10,marginBottom:6}}>
                          <div style={{fontSize:".72rem",color:"var(--grn)",fontWeight:700,marginBottom:8,fontFamily:"'Barlow Condensed'"}}>Sub in:</div>
                          <div style={{maxHeight:180,overflowY:"auto",display:"flex",flexDirection:"column",gap:4}}>
                            {PLAYERS.filter(p=>ownedIds.has(p.id)&&!lineupIds.includes(p.id)).slice(0,8).map(pl=>(
                              <div key={pl.id} style={{display:"flex",alignItems:"center",gap:7,padding:"6px 8px",
                                background:"var(--surf)",borderRadius:7,cursor:"pointer",border:"1px solid var(--bdr)"}}
                                onClick={()=>{
                                  const weak=lineupPlayers.reduce((a,b)=>a.ovr<b.ovr?a:b);
                                  setLineupIds(p=>[...p.filter(x=>x!==weak.id),pl.id]);
                                  setSubs(s=>s-1); setShowSub(false);
                                }}>
                                <PlayerCard player={pl} size={28} showAbilities={false}/>
                                <div style={{flex:1}}><div style={{fontSize:".75rem",fontWeight:700,fontFamily:"'Barlow Condensed'"}}>{pl.name}</div>
                                  <div style={{fontSize:".6rem",color:"var(--dim)"}}>{pl.pos} · OVR {pl.ovr}</div></div>
                                <span style={{fontSize:".65rem",color:"var(--grn)",fontWeight:700}}>→</span>
                              </div>
                            ))}
                            {PLAYERS.filter(p=>ownedIds.has(p.id)&&!lineupIds.includes(p.id)).length===0&&(
                              <div style={{fontSize:".75rem",color:"var(--dim)",textAlign:"center",padding:8}}>No bench available</div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Quarter Break Banner */}
                      {quarterBreak&&phase==="sim"&&(
                        <div style={{background:"linear-gradient(135deg,rgba(255,107,0,0.15),rgba(255,215,0,0.1))",
                          border:"1px solid rgba(255,107,0,0.4)",borderRadius:9,padding:"8px 12px",marginBottom:6,position:"relative",overflow:"hidden"}}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                            <span style={{fontFamily:"'Bebas Neue'",fontSize:"1rem",letterSpacing:1,color:"var(--org)"}}>
                              END OF Q{quarterBreak} — Make Your Moves
                            </span>
                            <button onClick={()=>{setQuarterBreak(null);setPaused(true);}} style={{
                              background:"rgba(255,107,0,0.2)",border:"1px solid rgba(255,107,0,0.5)",
                              borderRadius:5,padding:"2px 8px",color:"var(--org)",fontWeight:700,fontSize:".65rem",cursor:"pointer"}}>
                              Hold
                            </button>
                          </div>
                          <div style={{height:3,background:"rgba(255,255,255,0.1)",borderRadius:2,overflow:"hidden"}}>
                            <div style={{height:"100%",background:"linear-gradient(90deg,var(--org),var(--gold))",
                              animation:"qBreakShrink 3.2s linear forwards",borderRadius:2}}/>
                          </div>
                          <div style={{fontSize:".6rem",color:"rgba(255,255,255,0.35)",marginTop:2}}>Auto-resuming · tap Hold to stay paused</div>
                        </div>
                      )}

                      {result&&(
                        <div className={"result-banner "+(result.win?"result-win":"result-loss")} style={{animation:"resultPop .5s cubic-bezier(.175,.885,.32,1.275)"}}>
                          {result.win?`🏆 WIN! +${result.reward} coins`:"❌ Loss — Keep building!"}
                        </div>
                      )}

                      {/* Play log */}
                      <div className="plog" ref={logRef}>
                        {log.map((ln,i)=>(
                          <div key={i} className={"pline "+(ln.side==="quarter"?"quarter":ln.side==="stop"?"stop":ln.side==="my"?"my":"opp")}>
                            {ln.side==="quarter"?(
                              <span style={{display:"flex",justifyContent:"space-between"}}>
                                <span>{ln.text}</span>
                                <span>{ln.myScore} – {ln.oppScore}</span>
                              </span>
                            ):(ln.emoji?" "+ln.emoji+" ":"")+(ln.text||"")}
                          </div>
                        ))}
                        {phase==="sim"&&!paused&&<div className="pline" style={{color:"var(--dim)",animation:"pulse 1s ease infinite"}}>⏳ Simulating…</div>}
                        {phase==="sim"&&paused&&<div className="pline" style={{color:"var(--org)",fontWeight:700}}>⏸ Paused</div>}
                      </div>

                      {phase==="done"&&(
                        <div style={{display:"flex",gap:8,marginTop:10}}>
                          <button className="btn btn-p" onClick={()=>startGame()} style={{flex:1}}>Play Again</button>
                          <button className="btn btn-s" onClick={()=>setTab("store")} style={{flex:1}}>Open Packs</button>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Opp panel */}
                {oppRoster.length>0&&(
                  <div className="gpanel" style={{minWidth:180,maxWidth:220}}>
                    <div className="lu-title">{oppLabel}</div>
                    {oppRoster.map(pl=>(
                      <div key={pl.id} style={{display:"flex",alignItems:"center",gap:7,
                        padding:"7px 8px",background:"var(--surf2)",borderRadius:7,marginBottom:5,
                        border:`1px solid ${lastPlay?.side==="opp"&&lastPlay?.player?.id===pl.id?"var(--red)":"var(--bdr)"}`,
                        transition:"border-color .2s"}}>
                        <div style={{flexShrink:0}}><PlayerCard player={pl} size={28} showAbilities={false}/></div>
                        <div style={{flex:1,overflow:"hidden"}}>
                          <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".78rem",
                            whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{pl.name}</div>
                          <div style={{fontSize:".6rem",color:"var(--dim)"}}>{pl.pos}</div>
                        </div>
                        <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.05rem",color:"var(--red)"}}>{pl.ovr}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}


          {/* ══ RANKED TAB ══ */}
          {tab==="ranked"&&(()=>{
            const league=getLeague(wins);
            const nextLeague=RANKED_LEAGUES[RANKED_LEAGUES.indexOf(league)+1]||null;
            const progress=nextLeague?((wins-league.minWins)/(nextLeague.minWins-league.minWins)*100):100;
            const activeEvents=getActiveEvents(getWeekSeed());
            const weeklyChallenges=getWeeklyChallenges(getWeekSeed());
            const currentRival=rival||getRival(teamOvr||70);

            return(
            <div>
              {/* Sub-tabs */}
              <div style={{display:"flex",gap:3,marginBottom:16,background:"var(--surf2)",borderRadius:10,padding:3,border:"1px solid var(--bdr)"}}>
                {[["ranked","🏅 League"],["events","⚡ Events"],["weekly","📋 Weekly"],["rival","⚔️ Rival"],["draft","🎯 Draft"]].map(([id,lbl])=>(
                  <button key={id} onClick={()=>setLeagueTab(id)} style={{flex:1,padding:"8px 4px",border:"none",borderRadius:8,
                    cursor:"pointer",fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".75rem",
                    background:leagueTab===id?"var(--surf)":"transparent",color:leagueTab===id?"var(--gold)":"var(--dim)"}}>
                    {lbl}
                  </button>
                ))}
              </div>

              {/* ── LEAGUE ── */}
              {leagueTab==="ranked"&&(
                <div>
                  {/* Current league card */}
                  <div style={{background:`linear-gradient(135deg,${league.color}22,${league.color}08)`,
                    border:`2px solid ${league.color}66`,borderRadius:14,padding:20,marginBottom:16,textAlign:"center",position:"relative",overflow:"hidden"}}>
                    <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:league.color}}/>
                    <div style={{fontSize:"3.5rem",marginBottom:6}}>{league.emoji}</div>
                    <div style={{fontFamily:"'Bebas Neue'",fontSize:"2rem",letterSpacing:2,color:league.color}}>{league.name}</div>
                    <div style={{fontSize:".78rem",color:"var(--dim)",marginBottom:14}}>{wins} career wins</div>
                    {/* Progress to next league */}
                    {nextLeague&&(
                      <div style={{marginBottom:12}}>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:".72rem",marginBottom:5}}>
                          <span style={{color:league.color,fontWeight:700}}>{league.name}</span>
                          <span style={{color:"var(--dim)"}}>{wins}/{nextLeague.minWins} wins</span>
                          <span style={{color:nextLeague.color,fontWeight:700}}>{nextLeague.name}</span>
                        </div>
                        <div style={{height:10,background:"rgba(0,0,0,0.4)",borderRadius:5,overflow:"hidden",border:`1px solid ${league.color}44`}}>
                          <div style={{height:"100%",borderRadius:5,background:`linear-gradient(90deg,${league.color},${nextLeague.color})`,
                            width:`${Math.min(progress,100)}%`,transition:"width .6s ease"}}/>
                        </div>
                        <div style={{fontSize:".68rem",color:"var(--dim)",marginTop:4}}>
                          {nextLeague.minWins-wins} more wins to reach {nextLeague.name}
                        </div>
                      </div>
                    )}
                    {!nextLeague&&<div style={{fontSize:".78rem",color:"var(--gold)",fontWeight:700}}>👑 Maximum League Achieved!</div>}
                    {/* League reward */}
                    <div style={{background:"rgba(0,0,0,0.4)",borderRadius:8,padding:"8px 14px",display:"inline-block",marginTop:4}}>
                      <div style={{fontSize:".65rem",color:"var(--dim)",marginBottom:2}}>League Reward</div>
                      <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".88rem",color:league.color}}>
                        🪙 {league.reward.toLocaleString()} + {PACK_DEFS.find(p=>p.id===league.packReward)?.emoji} {PACK_DEFS.find(p=>p.id===league.packReward)?.name}
                      </div>
                    </div>
                  </div>

                  {/* Win streak display */}
                  <div style={{display:"flex",gap:10,marginBottom:16}}>
                    <div style={{flex:1,background:"var(--surf)",border:`1px solid ${winStreak>=5?"var(--org)":"var(--bdr)"}`,borderRadius:10,padding:"12px 14px",textAlign:"center"}}>
                      <div style={{fontSize:"1.8rem",marginBottom:2}}>{winStreak>=10?"🔥":winStreak>=5?"💥":winStreak>=3?"⚡":"🏀"}</div>
                      <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.8rem",color:winStreak>=5?"var(--org)":"var(--gold)"}}>{winStreak}</div>
                      <div style={{fontSize:".65rem",color:"var(--dim)",textTransform:"uppercase",letterSpacing:1}}>Current Streak</div>
                    </div>
                    <div style={{flex:1,background:"var(--surf)",border:"1px solid var(--bdr)",borderRadius:10,padding:"12px 14px",textAlign:"center"}}>
                      <div style={{fontSize:"1.8rem",marginBottom:2}}>🏆</div>
                      <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.8rem",color:"var(--gold)"}}>{bestStreak}</div>
                      <div style={{fontSize:".65rem",color:"var(--dim)",textTransform:"uppercase",letterSpacing:1}}>Best Streak</div>
                    </div>
                    <div style={{flex:1,background:"var(--surf)",border:"1px solid var(--bdr)",borderRadius:10,padding:"12px 14px",textAlign:"center"}}>
                      <div style={{fontSize:"1.8rem",marginBottom:2}}>📊</div>
                      <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.8rem",color:"var(--gold)"}}>{record.w+record.l>0?Math.round(record.w/(record.w+record.l)*100):0}%</div>
                      <div style={{fontSize:".65rem",color:"var(--dim)",textTransform:"uppercase",letterSpacing:1}}>Win Rate</div>
                    </div>
                  </div>

                  {/* Next streak bonus */}
                  {(()=>{
                    const next=STREAK_BONUSES.find(b=>b.streak>winStreak);
                    if(!next)return null;
                    return(
                      <div style={{background:"rgba(255,107,0,0.08)",border:"1px solid rgba(255,107,0,0.3)",borderRadius:10,padding:"10px 14px",marginBottom:14}}>
                        <div style={{fontSize:".72rem",color:"var(--org)",fontWeight:700,marginBottom:4}}>🔥 Next Streak Bonus — Win {next.streak-winStreak} more in a row</div>
                        <div style={{display:"flex",gap:8,alignItems:"center"}}>
                          <span style={{fontSize:"1.2rem"}}>{next.streak>=15?"👑":next.streak>=10?"🌟":"💥"}</span>
                          <span style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".85rem"}}>{next.label}</span>
                          <span style={{marginLeft:"auto",color:"var(--gold)",fontWeight:700,fontSize:".8rem"}}>🪙+{next.coinBonus.toLocaleString()}{next.packBonus?" + "+PACK_DEFS.find(p=>p.id===next.packBonus)?.emoji+" Pack":""}</span>
                        </div>
                      </div>
                    );
                  })()}

                  {/* All leagues */}
                  <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".72rem",color:"var(--dim)",textTransform:"uppercase",letterSpacing:1.5,marginBottom:8}}>All Leagues</div>
                  {RANKED_LEAGUES.map((l,i)=>{
                    const achieved=wins>=l.minWins;
                    const active=league.id===l.id;
                    return(
                      <div key={l.id} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",
                        background:active?`${l.color}15`:"var(--surf)",
                        border:`1px solid ${active?l.color:achieved?"var(--bdr)":"rgba(255,255,255,0.05)"}`,
                        borderRadius:8,marginBottom:5,opacity:!achieved&&!active?0.4:1}}>
                        <div style={{fontSize:"1.5rem"}}>{l.emoji}</div>
                        <div style={{flex:1}}>
                          <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".85rem",color:l.color}}>{l.name}</div>
                          <div style={{fontSize:".65rem",color:"var(--dim)"}}>{l.minWins}–{l.maxWins===999?"∞":l.maxWins} wins</div>
                        </div>
                        <div style={{fontSize:".7rem",color:"var(--gold)",fontWeight:700}}>🪙{l.reward.toLocaleString()}</div>
                        {achieved&&<div style={{fontSize:".65rem",color:"var(--grn)",fontWeight:700}}>✓</div>}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* ── EVENTS ── */}
              {leagueTab==="events"&&(
                <div>
                  <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.5rem",letterSpacing:1,marginBottom:4}}>⚡ Live Events</div>
                  <div style={{fontSize:".72rem",color:"var(--dim)",marginBottom:14}}>Limited-time challenges — reset weekly</div>
                  {activeEvents.map(ev=>{
                    const prog=eventProg[ev.id]||0;
                    const target=ev.target||1;
                    const done=prog>=target||ev.type==="coinBoost"||ev.type==="packBoost"||ev.type==="eraBoost";
                    const claimed=eventClaim[ev.id];
                    const rewardPack=PACK_DEFS.find(p=>p.id===ev.packId);
                    return(
                      <div key={ev.id} style={{background:"var(--surf)",border:"1px solid var(--bdr)",borderRadius:12,
                        padding:16,marginBottom:12,position:"relative",overflow:"hidden"}}>
                        <div style={{position:"absolute",top:0,left:0,right:0,height:3,
                          background:"linear-gradient(90deg,var(--org),var(--gold))"}}/>
                        <div style={{display:"flex",alignItems:"flex-start",gap:12,marginBottom:10}}>
                          <div style={{fontSize:"2.2rem"}}>{ev.emoji}</div>
                          <div style={{flex:1}}>
                            <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.2rem",letterSpacing:1,marginBottom:2}}>{ev.name}</div>
                            <div style={{fontSize:".78rem",color:"var(--dim)",lineHeight:1.45}}>{ev.desc}</div>
                            <div style={{fontSize:".65rem",color:"var(--org)",marginTop:4}}>⏱ {ev.duration}</div>
                          </div>
                          <div style={{textAlign:"right",flexShrink:0}}>
                            {rewardPack&&<div style={{fontSize:"1.5rem"}}>{rewardPack.emoji}</div>}
                            {ev.coins&&<div style={{fontSize:".78rem",color:"var(--gold)",fontWeight:700}}>🪙{ev.coins.toLocaleString()}</div>}
                          </div>
                        </div>
                        {/* Progress bar for challenge types */}
                        {ev.target&&(
                          <>
                            <div style={{height:6,background:"var(--surf2)",borderRadius:3,overflow:"hidden",marginBottom:5}}>
                              <div style={{height:"100%",borderRadius:3,
                                background:done?"var(--grn)":"linear-gradient(90deg,var(--org),var(--gold))",
                                width:`${Math.min((prog/target)*100,100)}%`,transition:"width .4s"}}/>
                            </div>
                            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                              <span style={{fontSize:".7rem",color:"var(--dim)",fontFamily:"'Barlow Condensed'"}}>{prog}/{target}</span>
                              {done&&!claimed&&(
                                <button onClick={()=>{
                                  setEventClaim(p=>({...p,[ev.id]:true}));
                                  if(ev.coins)setCoins(c=>c+ev.coins);
                                  if(ev.packId){const pd=PACK_DEFS.find(p=>p.id===ev.packId);if(pd)triggerPackOpen(pd);}
                                }} style={{background:"linear-gradient(135deg,var(--org),var(--gold))",border:"none",
                                  borderRadius:6,padding:"4px 14px",color:"#000",fontWeight:700,fontSize:".75rem",
                                  fontFamily:"'Barlow Condensed'",cursor:"pointer"}}>Claim!</button>
                              )}
                              {claimed&&<span style={{fontSize:".72rem",color:"var(--grn)",fontWeight:700}}>✓ Claimed</span>}
                            </div>
                          </>
                        )}
                        {/* Passive events — always active */}
                        {!ev.target&&(
                          <div style={{fontSize:".72rem",color:"var(--grn)",fontWeight:700}}>✓ Active — bonus applied automatically</div>
                        )}
                      </div>
                    );
                  })}
                  <div style={{fontSize:".72rem",color:"var(--dim)",textAlign:"center",padding:"8px 0"}}>
                    New events every week • Come back often!
                  </div>
                </div>
              )}

              {/* ── WEEKLY CHALLENGES ── */}
              {leagueTab==="weekly"&&(
                <div>
                  <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.5rem",letterSpacing:1,marginBottom:4}}>📋 Weekly Challenges</div>
                  <div style={{fontSize:".72rem",color:"var(--dim)",marginBottom:14}}>3 challenges · reset every Monday</div>
                  {weeklyChallenges.map(ch=>{
                    const prog=weeklyProg[ch.id]||0;
                    const done=prog>=ch.target;
                    const claimed=weeklyClaim[ch.id];
                    const rewardPack=ch.rt==="pack"?PACK_DEFS.find(p=>p.id===ch.reward):null;
                    return(
                      <div key={ch.id} style={{background:"var(--surf)",border:`1px solid ${claimed?"var(--grn)":done?"var(--gold)":"var(--bdr)"}`,borderRadius:10,padding:"13px 14px",marginBottom:8}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                          <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".9rem",flex:1,paddingRight:8}}>{ch.desc}</div>
                          <div style={{fontSize:".72rem",color:"var(--gold)",fontWeight:700,whiteSpace:"nowrap"}}>
                            {ch.rt==="coins"?`🪙${ch.reward.toLocaleString()}`:(rewardPack?.emoji||"📦")+" Pack"}
                          </div>
                        </div>
                        <div style={{height:6,background:"var(--surf2)",borderRadius:3,overflow:"hidden",marginBottom:5}}>
                          <div style={{height:"100%",borderRadius:3,background:done?"var(--grn)":"linear-gradient(90deg,var(--org),var(--gold))",
                            width:`${Math.min((prog/ch.target)*100,100)}%`,transition:"width .4s"}}/>
                        </div>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                          <span style={{fontSize:".7rem",color:"var(--dim)",fontFamily:"'Barlow Condensed'"}}>{prog}/{ch.target}</span>
                          {done&&!claimed&&(
                            <button onClick={()=>{
                              setWeeklyClaim(p=>({...p,[ch.id]:true}));
                              if(ch.rt==="coins")setCoins(c=>c+ch.reward);
                              else{const pd=PACK_DEFS.find(p=>p.id===ch.reward);if(pd)triggerPackOpen(pd);}
                            }} style={{background:"linear-gradient(135deg,var(--org),var(--gold))",border:"none",
                              borderRadius:6,padding:"4px 14px",color:"#000",fontWeight:700,fontSize:".75rem",
                              fontFamily:"'Barlow Condensed'",cursor:"pointer"}}>Claim!</button>
                          )}
                          {claimed&&<span style={{fontSize:".72rem",color:"var(--grn)",fontWeight:700}}>✓ Claimed</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* ── RIVAL ── */}
              {leagueTab==="rival"&&(
                <div>
                  <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.5rem",letterSpacing:1,marginBottom:4}}>⚔️ Your Rival</div>
                  <div style={{fontSize:".72rem",color:"var(--dim)",marginBottom:14}}>A team just out of your reach — built to push you further</div>
                  <div style={{background:`linear-gradient(135deg,${currentRival.col1}33,${currentRival.col2}22)`,
                    border:`2px solid ${currentRival.col1}88`,borderRadius:14,padding:20,marginBottom:16,textAlign:"center"}}>
                    <div style={{fontSize:"3rem",marginBottom:6}}>{currentRival.emoji}</div>
                    <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.8rem",letterSpacing:2,color:"#fff",marginBottom:4}}>{currentRival.name}</div>
                    <div style={{fontSize:".82rem",fontStyle:"italic",color:"rgba(255,255,255,0.6)",marginBottom:12}}>
                      "{currentRival.taunt}"
                    </div>
                    <div style={{display:"flex",justifyContent:"center",gap:20,marginBottom:14}}>
                      <div style={{textAlign:"center"}}>
                        <div style={{fontFamily:"'Bebas Neue'",fontSize:"2rem",color:"var(--red)"}}>{currentRival.ovr}</div>
                        <div style={{fontSize:".6rem",color:"var(--dim)"}}>THEIR OVR</div>
                      </div>
                      <div style={{fontFamily:"'Bebas Neue'",fontSize:"2rem",color:"var(--dim)",alignSelf:"center"}}>VS</div>
                      <div style={{textAlign:"center"}}>
                        <div style={{fontFamily:"'Bebas Neue'",fontSize:"2rem",color:"var(--gold)"}}>{teamOvr||"—"}</div>
                        <div style={{fontSize:".6rem",color:"var(--dim)"}}>YOUR OVR</div>
                      </div>
                    </div>
                    <div style={{fontSize:".78rem",color:"var(--gold)",fontWeight:700,marginBottom:14}}>
                      Rival Wins: {rivalWins} 🏆
                    </div>
                    <button className="btn btn-p" style={{width:"100%",padding:12,fontSize:".9rem",letterSpacing:1}}
                      onClick={()=>{
                        if(lineupPlayers.length<5)return;
                        // Build rival team from players near their OVR
                        const rPool=PLAYERS.filter(p=>p.ovr>=currentRival.ovr-6&&p.ovr<=currentRival.ovr+4);
                        const used=new Set();const rTeam=[];
                        while(rTeam.length<5){
                          const p=rPool[Math.floor(Math.random()*rPool.length)];
                          if(p&&!used.has(p.id)){used.add(p.id);rTeam.push(p);}
                        }
                        // Override opp for next game
                        setOppRoster(rTeam);
                        setOppLabel(currentRival.name);
                        const res=runGame(lineupPlayers,rTeam,chemBonus,crowdBoost);
                        const ref={res,opp:rTeam,lbl:currentRival.name,isSeason:false,isRival:true};
                        gameRef.current=ref;
                        setLog([]);setResult(null);setLiveScore({my:0,opp:0});setCurrentQ(1);
                        setLastPlay(null);setTimeouts(2);setSubs(3);setShowSub(false);setBigPlay(null);
                        setPaused(false);pausedRef.current=false;
                        setPhase("idle");setTimeout(()=>setPhase("sim"),60);
                        setTab("game");
                      }}
                      disabled={lineupPlayers.length<5}>
                      ⚔️ Challenge Rival
                    </button>
                  </div>
                  <div style={{background:"var(--surf)",border:"1px solid var(--bdr)",borderRadius:10,padding:"12px 14px"}}>
                    <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,marginBottom:6}}>Rival Rewards</div>
                    {[{w:1,r:"🪙 1,000 coins"},{w:3,r:"🥈 Silver Pack"},{w:5,r:"🥇 Gold Pack"},{w:10,r:"💎 Diamond Pack"}].map(m=>(
                      <div key={m.w} style={{display:"flex",justifyContent:"space-between",fontSize:".78rem",padding:"4px 0",borderBottom:"1px solid var(--bdr)"}}>
                        <span style={{color:"var(--dim)"}}>Beat rival {m.w}x</span>
                        <span style={{color:"var(--gold)",fontWeight:700}}>{m.r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── DRAFT MODE ── */}
              {leagueTab==="draft"&&(
                <div>
                  <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.5rem",letterSpacing:1,marginBottom:4}}>🎯 Draft Mode</div>
                  <div style={{fontSize:".72rem",color:"var(--dim)",marginBottom:14}}>
                    Build a team from scratch within a {DRAFT_BUDGET.toLocaleString()} coin budget. Play 5 games — keep the wins.
                  </div>
                  {draftPhase==="idle"&&(
                    <div style={{textAlign:"center",padding:"24px 0"}}>
                      <div style={{fontSize:"3rem",marginBottom:10}}>🎯</div>
                      <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:"1.1rem",marginBottom:6}}>Challenge your GM skills</div>
                      <div style={{fontSize:".78rem",color:"var(--dim)",marginBottom:20,lineHeight:1.6}}>
                        You get 15 random players to pick from.<br/>Build the best 5-man lineup under budget.<br/>Every win earns coins. Good picks = big rewards.
                      </div>
                      <button className="btn btn-p" style={{padding:"12px 32px",fontSize:"1rem"}} onClick={()=>{
                        setDraftPool(buildDraftPool());
                        setDraftPicks([]);
                        setDraftCoinsLeft(DRAFT_BUDGET);
                        setDraftPhase("picking");
                      }}>Start Draft</button>
                    </div>
                  )}
                  {draftPhase==="picking"&&(
                    <div>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                        <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".9rem"}}>
                          Pick {draftPicks.length}/5 · Budget: <span style={{color:draftCoinsLeft<1000?"var(--red)":"var(--gold)"}}>🪙{draftCoinsLeft.toLocaleString()}</span>
                        </div>
                        {draftPicks.length===5&&(
                          <button className="btn btn-p" style={{padding:"6px 16px",fontSize:".82rem"}} onClick={()=>{
                            setDraftPhase("playing");
                            setDraftResult(null);
                          }}>Lock In →</button>
                        )}
                      </div>
                      {/* Draft picks so far */}
                      {draftPicks.length>0&&(
                        <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:10}}>
                          {draftPicks.map(p=>(
                            <div key={p.id} style={{background:"rgba(46,204,113,0.1)",border:"1px solid var(--grn)",
                              borderRadius:6,padding:"3px 8px",fontSize:".7rem",fontFamily:"'Barlow Condensed'",fontWeight:700,color:"var(--grn)"}}>
                              {p.name} ({p.ovr})
                              <span style={{marginLeft:5,cursor:"pointer",color:"var(--red)"}} onClick={()=>{
                                setDraftPicks(prev=>prev.filter(x=>x.id!==p.id));
                                setDraftCoinsLeft(c=>c+p.cost);
                              }}>✕</span>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="card-grid" style={{gridTemplateColumns:"repeat(auto-fill,minmax(148px,1fr))"}}>
                        {draftPool.map(pl=>{
                          const picked=draftPicks.find(p=>p.id===pl.id);
                          const canAfford=draftCoinsLeft>=pl.cost;
                          const full=draftPicks.length>=5;
                          return(
                            <div key={pl.id} style={{position:"relative",opacity:(!canAfford||full)&&!picked?0.4:1}}>
                              <div className={"card-wrap"+(picked?" in-lineup":"")} onClick={()=>{
                                if(picked){setDraftPicks(p=>p.filter(x=>x.id!==pl.id));setDraftCoinsLeft(c=>c+pl.cost);}
                                else if(canAfford&&!full){setDraftPicks(p=>[...p,pl]);setDraftCoinsLeft(c=>c-pl.cost);}
                              }}>
                                <PlayerCard player={pl} size={148}/>
                              </div>
                              <div style={{marginTop:3,textAlign:"center",fontSize:".65rem",fontFamily:"'Barlow Condensed'",fontWeight:700,
                                color:picked?"var(--grn)":canAfford?"var(--gold)":"var(--red)"}}>
                                {picked?"✓ DRAFTED":`🪙${pl.cost.toLocaleString()}`}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  {draftPhase==="playing"&&(
                    <div style={{textAlign:"center",padding:"16px 0"}}>
                      <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.4rem",letterSpacing:1,marginBottom:6}}>Draft Locked In!</div>
                      <div style={{display:"flex",gap:6,flexWrap:"wrap",justifyContent:"center",marginBottom:14}}>
                        {draftPicks.map(p=>(
                          <div key={p.id} style={{background:"var(--surf2)",border:"1px solid var(--bdr)",borderRadius:7,padding:"4px 10px",
                            fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".78rem"}}>
                            {p.name} <span style={{color:"var(--gold)"}}>{p.ovr}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{marginBottom:14,fontSize:".8rem",color:"var(--dim)"}}>
                        Team OVR: <span style={{color:"var(--gold)",fontWeight:700,fontFamily:"'Bebas Neue'",fontSize:"1.2rem"}}>
                          {Math.round(draftPicks.reduce((s,p)=>s+p.ovr,0)/draftPicks.length)}
                        </span>
                      </div>
                      <button className="btn btn-p" style={{padding:"12px 32px",fontSize:".95rem"}} onClick={()=>{
                        // Play a draft game using the draft picks
                        const diff=Math.floor((record.w+record.l)/3);
                        const draftOvr=Math.round(draftPicks.reduce((s,p)=>s+p.ovr,0)/draftPicks.length);
                        const opp=makeOppTeam(diff,draftOvr);
                        const res=runGame(draftPicks,opp,0,0);
                        setDraftResult(res);
                        if(res.win){setCoins(c=>c+Math.round(res.reward*1.3));} // 30% bonus for draft wins
                        else{setCoins(c=>c+100);}
                        setDraftPhase("done");
                      }}>
                        ▶ Play Draft Game
                      </button>
                    </div>
                  )}
                  {draftPhase==="done"&&draftResult&&(
                    <div>
                      <div className={`result-banner ${draftResult.win?"result-win":"result-loss"}`} style={{animation:"resultPop .5s ease",marginBottom:14}}>
                        {draftResult.win?`🏆 Draft Win! +${Math.round(draftResult.reward*1.3)} coins`:"❌ Draft Loss — +100 coins"}
                      </div>
                      <div style={{fontSize:".82rem",color:"var(--dim)",textAlign:"center",marginBottom:16}}>
                        {draftResult.myTotal} – {draftResult.oppTotal}
                      </div>
                      <div style={{display:"flex",gap:8}}>
                        <button className="btn btn-p" style={{flex:1}} onClick={()=>{
                          setDraftPool(buildDraftPool());setDraftPicks([]);
                          setDraftCoinsLeft(DRAFT_BUDGET);setDraftPhase("picking");setDraftResult(null);
                        }}>New Draft</button>
                        <button className="btn btn-s" style={{flex:1}} onClick={()=>setDraftPhase("idle")}>Exit Draft</button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            );
          })()}

          {/* ══ SEASON ══ */}
          {tab==="season"&&(
            <div style={{maxWidth:600}}>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.6rem",letterSpacing:1,marginBottom:4}}>Season Mode</div>
              {seasonPhase==="off"&&(
                <div>
                  <div style={{fontSize:".82rem",color:"var(--dim)",marginBottom:16,lineHeight:1.6}}>
                    Play a 10-game regular season. Win 6+ to reach playoffs. Win the Finals to become Champion and earn a Legend Pack + 8,000 coins!
                  </div>
                  <div className="info-box" style={{marginBottom:14}}>
                    <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,marginBottom:8}}>🏆 Season Rewards</div>
                    {[["Make Playoffs (6+W)","🥇 Gold Pack + 2,000 coins"],["Win Championship","👑 Legend Pack + 8,000 coins"]].map(([a,b])=>(
                      <div key={a} style={{display:"flex",justifyContent:"space-between",fontSize:".8rem",padding:"5px 0",borderBottom:"1px solid var(--bdr)"}}>
                        <span style={{color:"var(--dim)"}}>{a}</span>
                        <span style={{color:"var(--gold)",fontWeight:700}}>{b}</span>
                      </div>
                    ))}
                  </div>
                  {champsWon>0&&<div style={{textAlign:"center",marginBottom:10,fontSize:".82rem",color:"var(--gold)"}}>🏆 {champsWon} Championship{champsWon>1?"s":""} won</div>}
                  <button className="btn btn-p" onClick={startSeason} disabled={lineupPlayers.length<5} style={{width:"100%",padding:14,fontSize:"1rem",letterSpacing:1}}>
                    🏀 Start New Season
                  </button>
                </div>
              )}
              {(seasonPhase==="regular"||seasonPhase==="playoffs"||seasonPhase==="finals")&&season&&(
                <div>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
                    <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.2rem",color:seasonPhase==="finals"?"#FF00FF":seasonPhase==="playoffs"?"var(--org)":"var(--gold)"}}>
                      {seasonPhase==="finals"?"👑 Championship Finals":seasonPhase==="playoffs"?"🔥 Playoffs":"📅 Regular Season"}
                    </div>
                    <div style={{fontSize:".82rem",color:"var(--dim)",fontFamily:"'Barlow Condensed'",fontWeight:700}}>
                      {season.games.filter(g=>g.win).length}W – {season.games.filter(g=>g.played&&!g.win).length}L
                    </div>
                  </div>
                  <div style={{display:"flex",flexDirection:"column",gap:5,marginBottom:14}}>
                    {season.games.map((g,i)=>(
                      <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",
                        background:"var(--surf)",borderRadius:8,
                        border:`1px solid ${g.played?(g.win?"var(--grn)":"var(--red)"):"var(--bdr)"}`,
                        opacity:i>season.idx?0.4:1}}>
                        <div style={{fontFamily:"'Bebas Neue'",fontSize:".95rem",color:"var(--dim)",minWidth:24}}>G{g.i+1}</div>
                        <div style={{flex:1,fontFamily:"'Barlow Condensed'",fontWeight:600,fontSize:".82rem"}}>{g.opp}</div>
                        <div>{[...Array(g.diff||1)].map((_,d)=><span key={d} style={{fontSize:".6rem"}}>⭐</span>)}</div>
                        <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".85rem",
                          color:g.played?(g.win?"var(--grn)":"var(--red)"):"var(--dim)"}}>
                          {g.played?(g.win?"W":"L"):(i===season.idx?"▶":"—")}
                        </div>
                      </div>
                    ))}
                  </div>
                  {season.idx<10&&(
                    <button className="btn btn-p" onClick={()=>{startGame(true);setTab("game")}}
                      disabled={lineupPlayers.length<5} style={{width:"100%",padding:12}}>
                      ▶ Play vs {season.games[season.idx]?.opp}
                    </button>
                  )}
                </div>
              )}
              {seasonPhase==="won"&&(
                <div style={{textAlign:"center",padding:"28px 0"}}>
                  <div style={{fontSize:"3.5rem",marginBottom:10}}>🏆</div>
                  <div style={{fontFamily:"'Bebas Neue'",fontSize:"2.2rem",color:"var(--gold)",marginBottom:8}}>CHAMPION!</div>
                  <div style={{fontSize:".85rem",color:"var(--dim)",marginBottom:20}}>You are the Greatest of All Time!</div>
                  <button className="btn btn-p" onClick={()=>{setSeasonPhase("off");setSeason(null);}} style={{width:"100%",padding:12}}>
                    Start Next Season
                  </button>
                </div>
              )}
              {seasonPhase==="lost"&&(
                <div style={{textAlign:"center",padding:"28px 0"}}>
                  <div style={{fontSize:"3rem",marginBottom:10}}>😤</div>
                  <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.8rem",color:"var(--red)",marginBottom:8}}>Season Over</div>
                  <div style={{fontSize:".85rem",color:"var(--dim)",marginBottom:20}}>Time to upgrade the roster.</div>
                  <button className="btn btn-p" onClick={()=>{setSeasonPhase("off");setSeason(null);}} style={{width:"100%",padding:12}}>
                    Try Again
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ══ DAILY ══ */}
          {tab==="daily"&&(
            <div>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.6rem",letterSpacing:1,marginBottom:4}}>Daily Challenges</div>
              <div style={{fontSize:".72rem",color:"var(--dim)",marginBottom:14}}>3 challenges · reset daily</div>
              <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:24}}>
                {todayChallenges.map(ch=>{
                  const prog=dailyProg[ch.id]||0;
                  const done=prog>=ch.target;
                  const claimed=dailyClaim[ch.id];
                  return(
                    <div key={ch.id} style={{background:"var(--surf)",border:`1px solid ${claimed?"var(--grn)":done?"var(--gold)":"var(--bdr)"}`,borderRadius:10,padding:"12px 14px"}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                        <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".9rem"}}>{ch.desc}</div>
                        <div style={{fontSize:".72rem",color:"var(--gold)",fontWeight:700,whiteSpace:"nowrap",marginLeft:8}}>
                          {ch.rt==="coins"?`🪙 ${ch.reward}`:(PACK_DEFS.find(p=>p.id===ch.reward)?.emoji||"📦")+" Pack"}
                        </div>
                      </div>
                      <div style={{height:5,background:"var(--surf2)",borderRadius:3,overflow:"hidden",marginBottom:6}}>
                        <div style={{height:"100%",borderRadius:3,width:`${Math.min((prog/ch.target)*100,100)}%`,
                          background:done?"var(--grn)":"linear-gradient(90deg,var(--org),var(--gold))",transition:"width .4s ease"}}/>
                      </div>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                        <span style={{fontSize:".7rem",color:"var(--dim)",fontFamily:"'Barlow Condensed'"}}>{prog}/{ch.target}</span>
                        {done&&!claimed&&<button onClick={()=>claimDaily(ch)} style={{
                          background:"linear-gradient(135deg,var(--org),var(--gold))",border:"none",
                          borderRadius:6,padding:"4px 14px",color:"#000",fontWeight:700,fontSize:".75rem",
                          fontFamily:"'Barlow Condensed'",cursor:"pointer",letterSpacing:.5}}>Claim!</button>}
                        {claimed&&<span style={{fontSize:".72rem",color:"var(--grn)",fontWeight:700}}>✓ Claimed</span>}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Achievements */}
              <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.5rem",letterSpacing:1,marginBottom:4}}>Achievements</div>
              <div style={{fontSize:".72rem",color:"var(--dim)",marginBottom:12}}>{achiev.length}/{ACHIEVEMENTS.length} unlocked</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                {ACHIEVEMENTS.map(a=>{
                  const e=achiev.includes(a.id);
                  return(
                    <div key={a.id} style={{background:"var(--surf)",border:`1px solid ${e?"var(--gold)":"var(--bdr)"}`,borderRadius:8,padding:10,opacity:e?1:.4}}>
                      <div style={{fontSize:"1.4rem",marginBottom:4}}>{a.emoji}</div>
                      <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".78rem",marginBottom:2}}>{a.name}</div>
                      <div style={{fontSize:".63rem",color:"var(--dim)",lineHeight:1.3}}>{a.desc}</div>
                      {e&&<div style={{fontSize:".62rem",color:"var(--gold)",marginTop:3,fontWeight:700}}>✓ Unlocked</div>}
                    </div>
                  );
                })}
              </div>

              {/* Trade Desk */}
              <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.5rem",letterSpacing:1,margin:"22px 0 4px"}}>🔄 Trade Desk</div>
              <div style={{fontSize:".72rem",color:"var(--dim)",marginBottom:12}}>Swap duplicate players for better cards or coins</div>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {TRADE_DEALS.map(deal=>{
                  const avail=PLAYERS.filter(p=>ownedIds.has(p.id)&&p.rarity===deal.give.rarity&&!lineupIds.includes(p.id)).length;
                  const can=avail>=deal.give.count;
                  return(
                    <div key={deal.id} style={{background:"var(--surf)",border:"1px solid var(--bdr)",borderRadius:10,padding:"11px 14px",display:"flex",alignItems:"center",gap:10}}>
                      <div style={{fontSize:"1.4rem"}}>{deal.emoji}</div>
                      <div style={{flex:1}}>
                        <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".88rem"}}>{deal.label}</div>
                        <div style={{fontSize:".68rem",color:"var(--dim)"}}>Have: {avail} {deal.give.rarity}s available (need {deal.give.count})</div>
                      </div>
                      <button onClick={()=>{
                        if(!can)return;
                        const toRemove=PLAYERS.filter(p=>ownedIds.has(p.id)&&p.rarity===deal.give.rarity&&!lineupIds.includes(p.id)).slice(0,deal.give.count).map(p=>p.id);
                        const ns=new Set([...ownedIds].filter(id=>!toRemove.includes(id)));
                        if(deal.get==="coins"){
                          setCoins(c=>c+deal.coins);
                        } else {
                          const pool=PLAYERS.filter(p=>p.rarity===deal.get.rarity&&!ownedIds.has(p.id));
                          if(pool.length>0){const pick=pool[Math.floor(Math.random()*pool.length)];ns.add(pick.id);}
                        }
                        setOwnedIds(ns);ownedRef.current=ns;
                        setTrades(t=>t+1);
                        setTimeout(()=>checkAch(),50);
                      }} disabled={!can} style={{
                        background:can?"linear-gradient(135deg,var(--org),var(--gold))":"var(--surf2)",
                        border:"none",borderRadius:7,padding:"7px 14px",color:can?"#000":"var(--dim)",
                        fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".78rem",
                        cursor:can?"pointer":"not-allowed",opacity:can?1:0.45,whiteSpace:"nowrap"}}>
                        Trade
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ══ ARENA ══ */}
          {tab==="arena"&&(
            <div>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.6rem",letterSpacing:1,marginBottom:2}}>🏟️ Your Arena</div>
              <div style={{fontSize:".72rem",color:"var(--dim)",marginBottom:14}}>Upgrade to earn more coins, boost your team, and unlock new features</div>
              {[
                {id:"scoreboard",name:"Scoreboard",emoji:"📺",desc:"+5/10/15% coin reward bonus",
                  levels:["Basic","LED","Jumbotron","Cinema"],costs:[800,2000,5000],bonus:"coins"},
                {id:"locker",name:"Locker Room",emoji:"🏋️",desc:"Upgrades cost 10/20/30% less",
                  levels:["Bare","Decent","Pro","Elite"],costs:[600,1500,3500],bonus:"upgrade"},
                {id:"crowd",name:"Home Crowd",emoji:"📣",desc:"+1/2/3 OVR home court advantage",
                  levels:["Empty","Loud","Rowdy","Deafening"],costs:[1000,2500,5000],bonus:"ovr"},
                {id:"jumbotron",name:"Jumbotron",emoji:"🎬",desc:"More Big Play moments appear",
                  levels:["None","Basic","HD","Cinema"],costs:[1500,3000,6000],bonus:"bigplay"},
                {id:"court",name:"Court Design",emoji:"🎨",desc:"Visual prestige — unlocks court themes",
                  levels:["Default","Custom","Pro","Dynasty"],costs:[500,1200,3000],bonus:"visual"},
              ].map(u=>{
                const cur=arena[u.id]||0;
                const max=u.costs.length;
                const nc=cur<max?u.costs[cur]:null;
                const can=nc&&coins>=nc;
                const isMax=cur>=max;
                return(
                  <div key={u.id} style={{background:"var(--surf)",border:`1px solid ${isMax?"var(--gold)":cur>0?"rgba(255,215,0,.2)":"var(--bdr)"}`,
                    borderRadius:12,padding:"14px",marginBottom:10}}>
                    <div style={{display:"flex",alignItems:"flex-start",gap:12,marginBottom:10}}>
                      <div style={{fontSize:"2rem"}}>{u.emoji}</div>
                      <div style={{flex:1}}>
                        <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".95rem",marginBottom:2}}>{u.name}</div>
                        <div style={{fontSize:".73rem",color:"var(--dim)",lineHeight:1.4}}>{u.desc}</div>
                      </div>
                      {isMax&&<span style={{fontSize:".65rem",color:"var(--gold)",fontWeight:700,padding:"2px 8px",
                        background:"rgba(255,215,0,.1)",border:"1px solid rgba(255,215,0,.3)",borderRadius:6}}>MAX</span>}
                    </div>
                    <div style={{display:"flex",gap:3,marginBottom:8}}>
                      {u.levels.map((_,i)=>(
                        <div key={i} style={{flex:1,height:5,borderRadius:3,
                          background:i<cur?"var(--gold)":"var(--surf2)",transition:"background .3s"}}/>
                      ))}
                    </div>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                      <div style={{fontSize:".72rem",color:"var(--dim)",fontFamily:"'Barlow Condensed'"}}>
                        {u.levels[cur]} {cur<max&&`→ ${u.levels[cur+1]||""}`}
                      </div>
                      {!isMax&&<button onClick={()=>{if(!can)return;setCoins(c=>c-nc);setArena(p=>({...p,[u.id]:(p[u.id]||0)+1}));}}
                        disabled={!can} style={{
                          padding:"7px 16px",borderRadius:8,border:"none",
                          background:can?"linear-gradient(135deg,var(--org),var(--gold))":"var(--surf2)",
                          color:can?"#000":"var(--dim)",fontFamily:"'Barlow Condensed'",fontWeight:700,
                          fontSize:".8rem",cursor:can?"pointer":"not-allowed",opacity:can?1:.45,letterSpacing:.5}}>
                        🪙 {nc?.toLocaleString()} Upgrade
                      </button>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ══ HISTORY ══ */}
          {tab==="history"&&(
            <div>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.6rem",letterSpacing:1,marginBottom:4}}>Game History</div>
              <div style={{fontSize:".78rem",color:"var(--dim)",marginBottom:12}}>
                <span style={{color:"var(--grn)"}}>{record.w}W</span> – <span style={{color:"var(--red)"}}>{record.l}L</span>
                {" · "}{wins} career wins
              </div>
              {history.length===0?(
                <div style={{textAlign:"center",padding:40,color:"var(--dim)"}}>
                  <div style={{fontSize:"2rem",marginBottom:8}}>📋</div>No games yet!
                </div>
              ):history.map((h,i)=>(
                <div key={i} className={"hist-item "+(h.win?"win":"loss")}>
                  <div style={{fontSize:"1.2rem"}}>{h.win?"🏆":"❌"}</div>
                  <div>
                    <div style={{fontWeight:700,fontSize:".88rem"}}>vs {h.lbl}</div>
                    <div style={{fontSize:".7rem",color:"var(--dim)"}}>Earned 🪙 {h.reward}</div>
                  </div>
                  <div className="hist-score" style={{color:h.win?"var(--grn)":"var(--red)"}}>
                    {h.my} – {h.opp}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ══ SETTINGS ══ */}
          {tab==="settings"&&(
            <div style={{maxWidth:440}}>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.4rem",letterSpacing:1,marginBottom:16}}>Settings</div>
              <div className="info-box" style={{marginBottom:12}}>
                <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".95rem",marginBottom:6}}>💾 Auto-Save</div>
                <div style={{fontSize:".8rem",color:"var(--dim)",marginBottom:10}}>Your progress saves automatically after every action.</div>
                <div style={{display:"flex",alignItems:"center",gap:6,fontSize:".78rem",color:"var(--grn)"}}>● Auto-save active</div>
              </div>
              <div className="info-box" style={{marginBottom:12}}>
                <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".95rem",marginBottom:10}}>📊 Your Dynasty</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
                  {[["Coins",coins.toLocaleString()],["Record",`${record.w}W–${record.l}L`],
                    ["Collection",`${ownedIds.size}/${PLAYERS.length}`],["Career Wins",wins],
                    ["Championships",champsWon],["Achievements",`${achiev.length}/${ACHIEVEMENTS.length}`]
                  ].map(([l,v])=>(
                    <div key={l} style={{background:"var(--surf2)",borderRadius:8,padding:"8px 10px"}}>
                      <div style={{fontSize:".62rem",color:"var(--dim)",textTransform:"uppercase",letterSpacing:1}}>{l}</div>
                      <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.3rem",color:"var(--gold)"}}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="info-box">
                <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".95rem",marginBottom:6}}>⚠️ Reset Progress</div>
                <div style={{fontSize:".78rem",color:"var(--dim)",marginBottom:10}}>Clears all coins, collection, and history. Cannot be undone.</div>
                <button onClick={()=>{
                  const f=randomStartingFive();
                  setCoins(INIT_COINS);setOwnedIds(new Set(f));setLineupIds(f);
                  setRecord({w:0,l:0});setHistory([]);setWins(0);setUpgrades({});
                  setSeasonPhase("off");setSeason(null);setSeasonsWon(0);setChampsWon(0);
                  setDailyProg({});setDailyClaim({});setAchiev([]);setArena({scoreboard:0,locker:0,crowd:0,jumbotron:0,court:0});
                  setPacksOpened(0);setTrades(0);setTutorialDone(false);setTutorialStep(0);setLog([]);setResult(null);setPhase("idle");
                }} style={{background:"rgba(230,57,70,.12)",border:"1px solid var(--red)",color:"var(--red)",
                  borderRadius:8,padding:"9px 18px",fontFamily:"'Barlow Condensed'",fontWeight:700,
                  fontSize:".85rem",cursor:"pointer",width:"100%",letterSpacing:.5}}>
                  Reset All Progress
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ══ STREAK POPUP ══ */}
      {streakMsg&&(
        <div style={{position:"fixed",top:"50%",left:"50%",transform:"translate(-50%,-50%)",
          background:"linear-gradient(135deg,#1a0800,#3d1a00)",border:"2px solid var(--org)",
          borderRadius:16,padding:"24px 32px",zIndex:600,textAlign:"center",
          boxShadow:"0 0 60px rgba(255,107,0,0.5)",animation:"pop .4s cubic-bezier(.175,.885,.32,1.275)",
          minWidth:260}}>
          <div style={{fontSize:"3rem",marginBottom:8}}>
            {streakMsg.streak>=15?"👑":streakMsg.streak>=10?"🌟":streakMsg.streak>=5?"💥":"🔥"}
          </div>
          <div style={{fontFamily:"'Bebas Neue'",fontSize:"2rem",letterSpacing:2,color:"var(--org)",marginBottom:6}}>
            {streakMsg.label}
          </div>
          <div style={{fontFamily:"'Barlow Condensed'",fontWeight:700,color:"var(--gold)",fontSize:"1.1rem",marginBottom:4}}>
            +🪙{streakMsg.coinBonus.toLocaleString()} Bonus!
          </div>
          {streakMsg.packBonus&&(
            <div style={{fontSize:".82rem",color:"var(--dim)"}}>
              + {PACK_DEFS.find(p=>p.id===streakMsg.packBonus)?.emoji} {PACK_DEFS.find(p=>p.id===streakMsg.packBonus)?.name} incoming!
            </div>
          )}
        </div>
      )}

      {/* ══ TUTORIAL OVERLAY ══ */}}
      {!tutorialDone && tutorialStep>=0 && tutorialStep<TUTORIAL_STEPS.length && (
        <div style={{position:"fixed",inset:0,zIndex:800,background:"rgba(0,0,0,0.88)",
          display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{background:"linear-gradient(160deg,#0e1018,#12101e)",border:"1px solid rgba(255,215,0,0.3)",
            borderRadius:16,padding:26,maxWidth:400,width:"100%",position:"relative",
            boxShadow:"0 0 40px rgba(255,107,0,0.15)",animation:"pop .35s cubic-bezier(.175,.885,.32,1.275)"}}>
            <button onClick={()=>{setTutorialStep(-1);setTutorialDone(true);}} style={{
              position:"absolute",top:10,right:12,background:"none",border:"none",
              color:"rgba(255,255,255,0.25)",fontSize:".72rem",cursor:"pointer",letterSpacing:1}}>
              SKIP
            </button>
            {/* Progress */}
            <div style={{height:3,background:"rgba(255,255,255,0.08)",borderRadius:2,marginBottom:18,overflow:"hidden"}}>
              <div style={{height:"100%",background:"linear-gradient(90deg,var(--org),var(--gold))",
                width:`${((tutorialStep+1)/TUTORIAL_STEPS.length)*100}%`,transition:"width .4s ease",borderRadius:2}}/>
            </div>
            <div style={{fontSize:".62rem",color:"rgba(255,255,255,0.3)",letterSpacing:2,textTransform:"uppercase",marginBottom:8}}>
              Step {tutorialStep+1} of {TUTORIAL_STEPS.length}
            </div>
            <div style={{fontSize:"3rem",marginBottom:10,lineHeight:1}}>{TUTORIAL_STEPS[tutorialStep].emoji}</div>
            <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.55rem",letterSpacing:1,marginBottom:10,
              background:"linear-gradient(135deg,#FFD700,#FF6B00)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
              {TUTORIAL_STEPS[tutorialStep].title}
            </div>
            <div style={{fontSize:".84rem",lineHeight:1.65,color:"rgba(255,255,255,0.82)",marginBottom:TUTORIAL_STEPS[tutorialStep].tip?14:20}}>
              {TUTORIAL_STEPS[tutorialStep].body}
            </div>
            {TUTORIAL_STEPS[tutorialStep].tip&&(
              <div style={{background:"rgba(255,107,0,0.1)",border:"1px solid rgba(255,107,0,0.3)",
                borderRadius:8,padding:"9px 12px",marginBottom:18,display:"flex",gap:7,alignItems:"flex-start"}}>
                <span style={{fontSize:".9rem",flexShrink:0}}>💡</span>
                <span style={{fontSize:".76rem",color:"rgba(255,200,100,0.9)",lineHeight:1.5}}>{TUTORIAL_STEPS[tutorialStep].tip}</span>
              </div>
            )}
            <div style={{display:"flex",gap:9}}>
              {tutorialStep>0&&(
                <button onClick={()=>{
                  const prev=tutorialStep-1;
                  setTutorialStep(prev);
                  if(TUTORIAL_STEPS[prev].tab)setTab(TUTORIAL_STEPS[prev].tab);
                }} style={{flex:1,padding:"9px",borderRadius:8,border:"1px solid rgba(255,255,255,0.1)",
                  background:"transparent",color:"rgba(255,255,255,0.45)",fontWeight:700,fontSize:".82rem",cursor:"pointer"}}>
                  ← Back
                </button>
              )}
              <button onClick={()=>{
                const next=tutorialStep+1;
                if(next>=TUTORIAL_STEPS.length){setTutorialStep(-1);setTutorialDone(true);setTab("team");}
                else{
                  setTutorialStep(next);
                  if(TUTORIAL_STEPS[next].tab)setTab(TUTORIAL_STEPS[next].tab);
                }
              }} style={{flex:2,padding:"12px",borderRadius:8,border:"none",
                background:"linear-gradient(135deg,#FF6B00,#FFD700)",color:"#000",
                fontFamily:"'Bebas Neue'",fontSize:"1.1rem",letterSpacing:1,cursor:"pointer",
                boxShadow:"0 4px 16px rgba(255,107,0,0.35)"}}>
                {tutorialStep===TUTORIAL_STEPS.length-1?(TUTORIAL_STEPS[tutorialStep].cta||"Lets Play!"):"Next →"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══ CARD MODAL ══ */}
      {modal&&(
        <div className="modal-bg" onClick={()=>setModal(null)}>
          <div className="modal-box" onClick={e=>e.stopPropagation()}>
            <button className="modal-x" onClick={()=>setModal(null)}>✕</button>
            <div style={{display:"flex",justifyContent:"center",marginBottom:14}}>
              <PlayerCard player={modal} size={210} upgradeTier={upgrades[modal.id]??0}/>
            </div>
            <div style={{textAlign:"center",marginBottom:12}}>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.6rem",letterSpacing:1,marginBottom:2}}>{modal.name}</div>
              <div style={{fontSize:".75rem",color:"var(--dim)",fontFamily:"'Barlow Condensed'"}}>{modal.pos} · {modal.era} · {modal.team}</div>
              {/* Rarity badge */}
              <span style={{display:"inline-block",marginTop:5,padding:"3px 12px",borderRadius:20,fontSize:".72rem",
                fontFamily:"'Barlow Condensed'",fontWeight:700,letterSpacing:1,
                background:RARITY_CONFIG[modal.rarity]?.color+"18",color:RARITY_CONFIG[modal.rarity]?.color,
                border:`1px solid ${RARITY_CONFIG[modal.rarity]?.color}44`}}>
                {modal.rarity}
              </span>
            </div>

            {/* Stats */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:5,marginBottom:14}}>
              {[["PTS",modal.pts],["REB",modal.reb],["AST",modal.ast],["STL",modal.stl],["BLK",modal.blk]].map(([l,v])=>(
                <div key={l} style={{background:"var(--surf2)",borderRadius:6,padding:"6px 4px",textAlign:"center"}}>
                  <div style={{fontSize:".58rem",color:"var(--dim)",fontFamily:"'Barlow Condensed'",fontWeight:700}}>{l}</div>
                  <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.2rem",color:"var(--gold)"}}>{v}</div>
                </div>
              ))}
            </div>

            {/* Abilities */}
            {modal.abilities?.length>0&&(
              <div style={{marginBottom:14}}>
                <div style={{fontSize:".65rem",color:"var(--dim)",textTransform:"uppercase",letterSpacing:1,marginBottom:7,fontFamily:"'Barlow Condensed'",fontWeight:700}}>Abilities</div>
                <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                  {modal.abilities.map(ab=>{
                    const cfg=ABILITIES[ab]||{emoji:"⚡",desc:"Special",color:"#ccc"};
                    return(
                      <div key={ab} className="ab-chip" style={{background:cfg.color+"18",color:cfg.color,border:`1px solid ${cfg.color}44`}}>
                        <span>{cfg.emoji}</span><span>{ab}</span>
                      </div>
                    );
                  })}
                </div>
                <div style={{fontSize:".65rem",color:"var(--dim)",marginTop:7,lineHeight:1.5}}>
                  {modal.abilities.map(ab=>{
                    const cfg=ABILITIES[ab]||{desc:"Special"};
                    return <div key={ab}>{ABILITIES[ab]?.emoji} {ab}: {cfg.desc}</div>;
                  })}
                </div>
              </div>
            )}

            {ownedIds.has(modal.id)?(
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {/* Upgrade */}
                {(()=>{
                  const cur=upgrades[modal.id]??0;
                  const maxT=UPGRADE_TIERS.length;
                  const next=UPGRADE_TIERS[cur];
                  const disc=arena.locker>0?[.10,.20,.30][arena.locker-1]:0;
                  const cost=next?Math.round(modal.cost*next.costMult*(1-disc)):0;
                  const can=next&&coins>=cost;
                  return(
                    <div style={{background:"var(--surf2)",borderRadius:8,padding:"10px 12px"}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                        <span style={{fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".78rem"}}>⬆️ Upgrade</span>
                        <span style={{fontSize:".7rem",color:"var(--dim)",fontFamily:"'Barlow Condensed'"}}>
                          {cur>0?UPGRADE_TIERS[cur-1].label:"Base"} → {next?.label||"MAX"}
                        </span>
                      </div>
                      <div style={{display:"flex",gap:3,marginBottom:8}}>
                        {UPGRADE_TIERS.map((t,i)=>(
                          <div key={i} style={{flex:1,height:4,borderRadius:2,background:i<cur?t.color:"var(--bdr)"}}/>
                        ))}
                      </div>
                      {next?(
                        <button onClick={()=>{upgradePlayer(modal);setModal(null);}} disabled={!can} style={{
                          width:"100%",padding:"8px",borderRadius:7,border:"none",
                          background:can?`linear-gradient(135deg,${next.color}88,${next.color})`:"var(--surf2)",
                          color:can?"#000":"var(--dim)",fontFamily:"'Barlow Condensed'",fontWeight:700,
                          fontSize:".8rem",cursor:can?"pointer":"not-allowed",opacity:can?1:.5,letterSpacing:.5}}>
                          +{next.ovrBoost} OVR · 🪙{cost.toLocaleString()}
                        </button>
                      ):(
                        <div style={{textAlign:"center",fontSize:".75rem",color:"var(--gold)",fontWeight:700,fontFamily:"'Barlow Condensed'"}}>✨ Maxed Out!</div>
                      )}
                    </div>
                  );
                })()}
                <button onClick={()=>{toggleLineup(modal);setModal(null);}} style={{
                  width:"100%",padding:"10px",fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:".9rem",cursor:"pointer",
                  background:lineupIds.includes(modal.id)?"rgba(230,57,70,.12)":"rgba(46,204,113,.12)",
                  border:"1px solid "+(lineupIds.includes(modal.id)?"var(--red)":"var(--grn)"),
                  color:lineupIds.includes(modal.id)?"var(--red)":"var(--grn)",borderRadius:8,letterSpacing:.5}}>
                  {lineupIds.includes(modal.id)?"− Remove from Lineup":"+ Add to Lineup"}
                </button>
              </div>
            ):(
              <button onClick={()=>{
                if(coins<modal.cost)return;
                setCoins(c=>c-modal.cost);
                const ns=new Set([...ownedIds,modal.id]);
                setOwnedIds(ns);ownedRef.current=ns;
                setModal(null);
                setTimeout(()=>{updateDaily("own",0);updateDaily("legend",0);updateDaily("diamond",0);checkAch();},50);
              }} disabled={coins<modal.cost} style={{
                width:"100%",padding:"11px",background:"linear-gradient(135deg,var(--org),#ffb347)",
                border:"none",color:"#000",borderRadius:8,fontFamily:"'Barlow Condensed'",
                fontWeight:700,fontSize:".9rem",cursor:coins>=modal.cost?"pointer":"not-allowed",
                opacity:coins>=modal.cost?1:.4,letterSpacing:.5}}>
                Draft for 🪙 {modal.cost.toLocaleString()}
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
