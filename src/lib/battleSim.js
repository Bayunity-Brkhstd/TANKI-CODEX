import { DATA } from "./catalog.js";

export const TEAM_SIZE = 6;

export const MAPS = [
  {
    id: "sandbox",
    name: "Sandbox",
    size: "Kecil",
    rangeProfile: "close",
    rangeLabel: "Jarak dekat–menengah",
    cover: "Tinggi",
    modes: ["CTF", "CP", "TDM", "DM"],
    desc: "Arena kompak dengan banyak sudut dan rintangan rendah. Pertempuran cepat jarak dekat dan flank sangat dominan.",
    rangeMult: { "Melee Range": 1.15, "Medium Range": 1.06, "Long Range": 0.82, Special: 1.0 },
  },
  {
    id: "polygon",
    name: "Polygon",
    size: "Kecil",
    rangeProfile: "close",
    rangeLabel: "Jarak dekat",
    cover: "Sangat tinggi",
    modes: ["CP", "TDM", "DM", "SGE"],
    desc: "Pertarungan sengit di sekitar titik tengah. Splash damage, ranjau, dan turret jarak dekat sangat mematikan.",
    rangeMult: { "Melee Range": 1.18, "Medium Range": 1.05, "Long Range": 0.78, Special: 1.02 },
  },
  {
    id: "silence",
    name: "Silence",
    size: "Sedang",
    rangeProfile: "medium",
    rangeLabel: "Jarak menengah",
    cover: "Tinggi",
    modes: ["CTF", "CP", "TDM", "SGE"],
    desc: "Peta bertingkat dengan jalur sempit dan terowongan. Kontrol sudut dan granat sangat menentukan.",
    rangeMult: { "Melee Range": 1.08, "Medium Range": 1.1, "Long Range": 0.92, Special: 1.0 },
  },
  {
    id: "rio",
    name: "Rio",
    size: "Sedang",
    rangeProfile: "medium",
    rangeLabel: "Jarak menengah–jauh",
    cover: "Sedang",
    modes: ["CTF", "CP", "TDM", "RGB"],
    desc: "Jalur kota dan bukit pasir terbuka memberi keseimbangan antara flank cepat dan tembakan jarak menengah.",
    rangeMult: { "Melee Range": 0.98, "Medium Range": 1.1, "Long Range": 1.05, Special: 1.0 },
  },
  {
    id: "serpuhov",
    name: "Serpuhov",
    size: "Besar",
    rangeProfile: "medium",
    rangeLabel: "Jarak menengah–jauh",
    cover: "Sedang",
    modes: ["CTF", "CP", "TDM", "SGE", "RGB"],
    desc: "Peta populer dengan garis pandang lebar di tengah dan jalur flank di kedua sisi.",
    rangeMult: { "Melee Range": 0.94, "Medium Range": 1.08, "Long Range": 1.1, Special: 1.0 },
  },
  {
    id: "barda",
    name: "Barda",
    size: "Sedang",
    rangeProfile: "medium",
    rangeLabel: "Jarak dekat–menengah",
    cover: "Tinggi",
    modes: ["CTF", "CP", "TDM", "SGE"],
    desc: "Banyak bangunan dan jalan sempit. Ricochet, Thunder, dan Freeze sangat efektif di sudut-sudut.",
    rangeMult: { "Melee Range": 1.1, "Medium Range": 1.08, "Long Range": 0.88, Special: 1.0 },
  },
  {
    id: "parma",
    name: "Parma",
    size: "Besar",
    rangeProfile: "long",
    rangeLabel: "Jarak jauh",
    cover: "Rendah",
    modes: ["CTF", "CP", "TDM", "SGE"],
    desc: "Lorong panjang dan area terbuka lebar yang menguntungkan Railgun, Shaft, Gauss, dan Magnum.",
    rangeMult: { "Melee Range": 0.82, "Medium Range": 1.0, "Long Range": 1.18, Special: 0.98 },
  },
  {
    id: "bridges",
    name: "Bridges",
    size: "Sedang",
    rangeProfile: "long",
    rangeLabel: "Jarak menengah–jauh",
    cover: "Rendah",
    modes: ["CTF", "CP", "TDM"],
    desc: "Jembatan panjang tanpa banyak perlindungan. Kontrol jalur tengah dari kejauhan sangat krusial.",
    rangeMult: { "Melee Range": 0.84, "Medium Range": 1.02, "Long Range": 1.16, Special: 0.98 },
  },
  {
    id: "highland",
    name: "Highland",
    size: "Besar",
    rangeProfile: "long",
    rangeLabel: "Jarak jauh",
    cover: "Rendah",
    modes: ["CTF", "CP", "TDM", "RGB"],
    desc: "Dataran tinggi dengan sudut tembak luas. Cocok untuk sniper dan artillery seperti Scorpion atau Magnum.",
    rangeMult: { "Melee Range": 0.8, "Medium Range": 0.98, "Long Range": 1.2, Special: 0.98 },
  },
  {
    id: "chernobyl",
    name: "Chernobyl",
    size: "Besar",
    rangeProfile: "medium",
    rangeLabel: "Jarak menengah–jauh",
    cover: "Sedang",
    modes: ["CTF", "CP", "TDM", "SGE", "ASL"],
    desc: "Arena luas dengan kombinasi blok bangunan dan jalan raya terbuka untuk berbagai peran tim.",
    rangeMult: { "Melee Range": 0.92, "Medium Range": 1.08, "Long Range": 1.1, Special: 1.0 },
  },
  {
    id: "arena",
    name: "Arena",
    size: "Sangat kecil",
    rangeProfile: "close",
    rangeLabel: "Jarak dekat ekstrem",
    cover: "Sedang",
    modes: ["CP", "TDM", "DM"],
    desc: "Ruang tempur sangat rapat dengan konfrontasi konstan. DPS tinggi dan daya tahan hull adalah kunci.",
    rangeMult: { "Melee Range": 1.22, "Medium Range": 1.04, "Long Range": 0.72, Special: 1.04 },
  },
  {
    id: "stadium",
    name: "Stadium",
    size: "Besar",
    rangeProfile: "long",
    rangeLabel: "Jarak jauh ekstrem",
    cover: "Sangat rendah",
    modes: ["CTF", "CP", "TDM", "SGE"],
    desc: "Lapangan datar sangat terbuka. Jarak jauh mendominasi penuh, sementara melee sulit mendekat tanpa cover.",
    rangeMult: { "Melee Range": 0.74, "Medium Range": 0.96, "Long Range": 1.22, Special: 0.95 },
  },
];

// Base MAX stats extracted from Tanki Online Wiki archive
export const HULL_STATS = {
  Wasp: { hp: 2000, speed: 12, weight: 3000, role: "Flanker", odPower: 92, odNote: "Bom termonuklir area besar" },
  Hopper: { hp: 2000, speed: 11, weight: 2000, role: "Flanker", odPower: 90, odNote: "Lompatan + Stun/Burn area" },
  Hornet: { hp: 2000, speed: 12, weight: 3000, role: "Scout / Sniper", odPower: 94, odNote: "Radar + AP tembus pelindung" },
  Viking: { hp: 3000, speed: 9, weight: 3000, role: "Brawler / Burst", odPower: 98, odNote: "Overdrive DPS luar biasa tinggi" },
  Crusader: { hp: 3000, speed: 8, weight: 2300, role: "Brawler", odPower: 88, odNote: "Es beku menembus AP & lambat" },
  Hunter: { hp: 3000, speed: 9, weight: 3500, role: "Disruptor", odPower: 95, odNote: "EMP + Stun memutus buff lawan" },
  Paladin: { hp: 3000, speed: 8, weight: 2300, role: "Support", odPower: 93, odNote: "Aura heal + kebal status" },
  Dictator: { hp: 3000, speed: 9, weight: 3600, role: "Support / Anchor", odPower: 92, odNote: "Bagi supply + charge OD tim" },
  Titan: { hp: 4000, speed: 6, weight: 4000, role: "Anchor / Defender", odPower: 96, odNote: "Kubah pelindung +90% tahan & heal" },
  Ares: { hp: 4000, speed: 5.5, weight: 3000, role: "Anchor / Pusher", odPower: 91, odNote: "Bola energi heal tim & lukai lawan" },
  Mammoth: { hp: 4000, speed: 6, weight: 4000, role: "Tank / Crusher", odPower: 90, odNote: "Perisai kebal & tabrak hancur" },
  Juggernaut: { hp: 20000, speed: 20, weight: 6000, role: "Boss Khusus", odPower: 100, odNote: "Hanya mode Juggernaut" },
};

export const TURRET_STATS = {
  Firebird: { dps: 1200, burst: 385, critDmg: 385, critChance: 4.8, reload: 1.5, range: 10, rangeClass: "Melee Range", dmgType: "Burn", splash: true, status: "Burning", strongVs: ["Mammoth", "Titan", "Ares", "Viking", "Hunter"], role: "Melee DPS" },
  Freeze: { dps: 1200, burst: 760, critDmg: 760, critChance: 2.9, reload: 2.0, range: 10, rangeClass: "Melee Range", dmgType: "Freeze", splash: true, status: "Freezing", strongVs: ["Wasp", "Hopper", "Hornet", "Firebird", "Hammer"], role: "Melee Control" },
  Isida: { dps: 900, burst: 450, critDmg: 650, critChance: 5.0, reload: 1.2, range: 20, rangeClass: "Melee Range", dmgType: "Heal/Beam", splash: false, status: null, strongVs: ["Wasp", "Hornet", "Viking", "Titan"], role: "Support / Melee" },
  Tesla: { dps: 820, burst: 400, critDmg: 1160, critChance: 14.5, reload: 1.0, range: 25, rangeClass: "Melee Range", dmgType: "Chain", splash: true, status: "EMP", strongVs: ["Titan", "Mammoth", "Ares", "Paladin"], role: "Chain AoE" },
  Hammer: { dps: 790, burst: 920, critDmg: 1160, critChance: 10.0, reload: 1.9, range: 25, rangeClass: "Medium Range", dmgType: "Pellet", splash: false, status: null, strongVs: ["Wasp", "Hornet", "Hopper", "Firebird", "Freeze"], role: "Close Burst" },
  Twins: { dps: 889, burst: 240, critDmg: 480, critChance: 4.8, reload: 0.27, range: 60, rangeClass: "Medium Range", dmgType: "Rapid", splash: false, status: null, strongVs: ["Wasp", "Hornet", "Railgun", "Shaft", "Striker"], role: "Sustained DPS" },
  Ricochet: { dps: 820, burst: 340, critDmg: 480, critChance: 5.7, reload: 0.5, range: 60, rangeClass: "Medium Range", dmgType: "Bounce", splash: false, status: null, strongVs: ["Magnum", "Shaft", "Gauss", "Thunder"], role: "Corner Harass" },
  Vulcan: { dps: 840, burst: 120, critDmg: 120, critChance: 1.6, reload: 0.14, range: 90, rangeClass: "Medium Range", dmgType: "Rotary", splash: false, status: "Burning", strongVs: ["Wasp", "Hopper", "Hornet", "Hammer", "Isida"], role: "Suppressive DPS" },
  Smoky: { dps: 685, burst: 700, critDmg: 900, critChance: 9.9, reload: 1.1, range: 90, rangeClass: "Medium Range", dmgType: "Crit", splash: false, status: null, strongVs: ["Railgun", "Shaft", "Vulcan", "Thunder"], role: "Versatile" },
  Striker: { dps: 760, burst: 900, critDmg: 1160, critChance: 16.7, reload: 1.7, range: 110, rangeClass: "Medium Range", dmgType: "Rocket", splash: true, status: null, strongVs: ["Titan", "Mammoth", "Ares", "Shaft"], role: "Salvo Burst" },
  Thunder: { dps: 640, burst: 900, critDmg: 1160, critChance: 18.7, reload: 2.0, range: 90, rangeClass: "Medium Range", dmgType: "Splash", splash: true, status: null, strongVs: ["Wasp", "Hornet", "Isida", "Paladin"], role: "Mid Splash" },
  Tsunami: { dps: 720, burst: 700, critDmg: 980, critChance: 18.0, reload: 1.4, range: 85, rangeClass: "Medium Range", dmgType: "Wave", splash: true, status: null, strongVs: ["Firebird", "Freeze", "Isida", "Wasp"], role: "Anti-Cluster" },
  Scorpion: { dps: 780, burst: 1160, critDmg: 1400, critChance: 18.7, reload: 2.7, range: 120, rangeClass: "Long Range", dmgType: "Artillery", splash: true, status: null, strongVs: ["Titan", "Mammoth", "Ares", "Shaft", "Vulcan"], role: "Long Artillery" },
  Magnum: { dps: 690, burst: 1400, critDmg: 1740, critChance: 18.7, reload: 2.5, range: 120, rangeClass: "Long Range", dmgType: "Mortar", splash: true, status: null, strongVs: ["Titan", "Mammoth", "Ares", "Isida"], role: "Indirect Splash" },
  Railgun: { dps: 650, burst: 1400, critDmg: 1740, critChance: 18.7, reload: 2.5, range: 120, rangeClass: "Long Range", dmgType: "Pierce", splash: false, status: null, strongVs: ["Wasp", "Hornet", "Hopper", "Vulcan", "Magnum"], role: "Sniper Pierce" },
  Gauss: { dps: 675, burst: 700, critDmg: 900, critChance: 13.8, reload: 1.3, range: 90, rangeClass: "Long Range", dmgType: "Salvo", splash: true, status: "EMP", strongVs: ["Titan", "Mammoth", "Viking", "Dictator"], role: "Precision Burst" },
  Shaft: { dps: 660, burst: 1450, critDmg: 1800, critChance: 12.3, reload: 2.8, range: 120, rangeClass: "Long Range", dmgType: "Sniper", splash: false, status: null, strongVs: ["Wasp", "Hornet", "Hopper", "Magnum", "Railgun"], role: "High-Alpha Sniper" },
  Terminator: { dps: 1650, burst: 3600, critDmg: 8000, critChance: 14.5, reload: 1.0, range: 120, rangeClass: "Special", dmgType: "Boss", splash: true, status: null, strongVs: ["Wasp", "Hornet", "Viking", "Titan"], role: "Boss Khusus" },
  "B0-NK": { dps: 600, burst: 700, critDmg: 900, critChance: 8.0, reload: 1.2, range: 70, rangeClass: "Special", dmgType: "Event", splash: false, status: "Stun", strongVs: [], role: "Event" },
  Snowman: { dps: 580, burst: 650, critDmg: 850, critChance: 6.0, reload: 1.2, range: 60, rangeClass: "Special", dmgType: "Event", splash: true, status: "Freezing", strongVs: [], role: "Event" },
  "Tomato Gun": { dps: 560, burst: 600, critDmg: 800, critChance: 5.0, reload: 1.1, range: 60, rangeClass: "Special", dmgType: "Event", splash: true, status: null, strongVs: [], role: "Event" },
};

export const DRONE_MODS = {
  Brutus: { dmgMult: 1.0, armorMult: 1.0, speedMult: 1.0, role: "Ekonomis / Pasif", note: "Bonus Boosted Armor & Damage standar tanpa efek tambahan." },
  Oracle: { dmgMult: 1.04, armorMult: 1.04, speedMult: 1.04, role: "Fleksibel", note: "Memperkuat satu supply aktif secara lebih baik." },
  Booster: { dmgMult: 1.22, armorMult: 1.0, speedMult: 1.0, role: "Agresif DPS", note: "+22% potensi kerusakan saat Boosted Damage aktif." },
  Defender: { dmgMult: 1.0, armorMult: 1.28, speedMult: 1.0, role: "Pertahanan", note: "+28% ketahanan efektif saat Boosted Armor aktif." },
  Hyperion: { dmgMult: 1.08, armorMult: 1.08, speedMult: 1.06, role: "All-Round Meta", note: "Tanpa Smart Cooldown: rotasi Armor, Damage & Speed paling stabil." },
  "Hyperion XT": { dmgMult: 1.09, armorMult: 1.09, speedMult: 1.06, role: "All-Round Meta", note: "Versi XT dari Hyperion tanpa Smart Cooldown." },
  Crisis: { dmgMult: 1.32, armorMult: 1.12, speedMult: 1.18, role: "High-Skill Burst", note: "Efek supply sangat ekstrem (+32% DPS saat mode Damage), tetapi hanya 1 aktif." },
  "Crisis XT": { dmgMult: 1.33, armorMult: 1.12, speedMult: 1.18, role: "High-Skill Burst", note: "Versi XT dari Crisis untuk burst ekstrem." },
  Mechanic: { dmgMult: 1.0, armorMult: 1.08, speedMult: 1.0, role: "Support Tim", note: "Repair Kit instan & aura pemulihan rekan di sekitar." },
  Trickster: { dmgMult: 1.0, armorMult: 1.0, speedMult: 1.22, role: "Mobilitas", note: "Cooldown Speed Boost sangat singkat untuk flank & objektif." },
  Saboteur: { dmgMult: 1.08, armorMult: 1.04, speedMult: 1.0, role: "Kontrol Area", note: "Menebar ranjau tambahan untuk menghalau rush jarak dekat." },
  Driver: { dmgMult: 1.05, armorMult: 1.03, speedMult: 1.02, role: "Overdrive", note: "Mempercepat pengisian Overdrive setiap kali menghancurkan lawan." },
  Sprinter: { dmgMult: 1.04, armorMult: 1.0, speedMult: 1.1, role: "Objektif", note: "Burst kecepatan saat mengambil bendera atau bola." },
  Assault: { dmgMult: 1.1, armorMult: 1.0, speedMult: 1.0, role: "Snowball", note: "Reset supply setelah mendapat kill." },
  Blaster: { dmgMult: 1.12, armorMult: 1.0, speedMult: 1.0, role: "Kamikaze", note: "Meledak saat hancur dan melukai penyerang jarak dekat." },
  Trooper: { dmgMult: 1.02, armorMult: 1.04, speedMult: 1.04, role: "Support", note: "Memperpanjang durasi supply di sekitar." },
  Miner: { dmgMult: 1.04, armorMult: 1.0, speedMult: 1.0, role: "Pertahanan Basis", note: "Ranjau tetap aktif sementara setelah tank hancur." },
  Lifeguard: { dmgMult: 1.0, armorMult: 1.18, speedMult: 1.0, role: "Anti-Burst", note: "Mencegah satu kematian fatal dengan pemulihan darurat." },
  Engineer: { dmgMult: 1.03, armorMult: 1.03, speedMult: 1.03, role: "Kontrol Drop", note: "Memperkuat kotak supply yang dipungut." },
  Supplier: { dmgMult: 1.02, armorMult: 1.04, speedMult: 1.02, role: "Support Supply", note: "Membagikan efek supply ke rekan terdekat." },
  Camper: { dmgMult: 1.16, armorMult: 1.1, speedMult: 1.0, role: "Sniper / HP Penuh", note: "Bonus damage & armor tinggi selama HP tetap penuh." },
};

export const GRENADE_MODS = {
  "Bomb Grenade": { dmg: 1600, radius: 12, status: null, role: "Serba guna", note: "Ledakan standar yang andal untuk finishing musuh." },
  Mortar: { dmg: 1850, radius: 15, status: null, role: "Anti-Sniper", note: "Menyerang target di balik cover pada jarak sangat jauh." },
  "Smoke Grenade": { dmg: 0, radius: 20, status: "Blinding", role: "Taktis", note: "Menutup garis pandang sniper dan memutus lock-on." },
  "Medic Grenade": { dmg: 0, radius: 16, status: "Heal", role: "Support Tim", note: "Memulihkan HP rekan satu tim di area ledakan." },
  "Teleport Grenade": { dmg: 0, radius: 0, status: "Mobility", role: "Flank", note: "Teleportasi instan ke belakang garis pertahanan musuh." },
  Salyut: { dmg: 900, radius: 15, status: "Stun", role: "Crowd Control", note: "Efek Stun area untuk menghentikan push & Overdrive." },
  "Pumpkin Grenade": { dmg: 1450, radius: 15, status: "Burning", role: "DoT Area", note: "Membakar kelompok musuh untuk kerusakan lanjutan." },
  "Snowball Grenade": { dmg: 1250, radius: 15, status: "Freezing", role: "Anti-Rush", note: "Membekukan musuh yang mencoba menerobos." },
  Tsar: { dmg: 2600, radius: 26, status: "Huge AoE", role: "Penghancur Formasi", note: "Radius ledakan sangat luas untuk menghapus grup musuh." },
};

export const MAX_MODULES = 4;

export const STANDARD_HULLS = DATA.hulls.filter((h) => h.name !== "Juggernaut");
export const STANDARD_TURRETS = DATA.turrets.filter(
  (t) => !["Terminator", "B0-NK", "Snowman", "Tomato Gun"].includes(t.name),
);
// All 19 single-slot modules: 17 turrets + Spider (Mine) + Armadillo (Critical Damage)
export const CLASSIC_MODULES = DATA.modules.classic;
export const UNIQUE_MODULES = DATA.modules.unique.map((m) => ({
  ...m,
  maxPct: parseInt(String(m.maxProt).replace(/\D/g, ""), 10) || 15,
}));
export const ALL_DRONES = DATA.drones.drones;
export const ALL_GRENADES = DATA.grenades.grenades;

export function isUniqueModule(target) {
  return UNIQUE_MODULES.some((u) => u.name === target);
}

export function getUniqueModule(target) {
  return UNIQUE_MODULES.find((u) => u.name === target) || null;
}

export const IMMUNITY_MAP = {
  Burning: "Fire Immunity",
  Freezing: "Freeze Immunity",
  EMP: "EMP Protection",
  Stun: "Stun Immunity",
  AP: "AP Immunity",
  Jammer: "Jammer Immunity",
};

export function createEmptySlot(index, side) {
  return {
    id: `${side}-${index + 1}`,
    label: `${side === "enemy" ? "Musuh" : "Tim"} #${index + 1}`,
    hull: "",
    turret: "",
    turretAugment: "",
    hullAugment: "",
    modules: [],
    drone: "Brutus",
    grenade: "Bomb Grenade",
  };
}

export function isSlotComplete(slot) {
  return Boolean(slot && slot.hull && slot.turret);
}

export function getTurretAugments(turretName) {
  if (!turretName) return [];
  return DATA.augments.filter((a) => a.type === "Turret" && a.category === turretName);
}

export function getHullAugments(hullName) {
  if (!hullName) return [];
  // In codex.json, Hull augments are shared across hulls (category: "Hulls" or "Special")
  return DATA.augments.filter(
    (a) => a.type === "Hull" && (a.category === "Hulls" || a.category === "Special" || a.category === hullName),
  );
}

export function getModuleByTarget(target) {
  return DATA.modules.classic.find((m) => m.target === target) || null;
}

export function parseAugmentModifiers(augment) {
  if (!augment) return { dmgMult: 1, reloadMult: 1, critBonus: 0, hpMult: 1, statuses: [] };
  const advText = (augment.advantages || []).join(" | ");
  const disText = (augment.disadvantages || []).join(" | ");

  let dmgMult = 1;
  let reloadMult = 1;
  let critBonus = 0;
  let hpMult = 1;

  // Match explicit percentage changes on damage
  const dmgPlus = advText.match(/(?:regular|normal|standard|critical)[^:+]*damage[^:]*:\s*\+(\d+(?:\.\d+)?)%/i)
    || advText.match(/\bdamage\b[^:+]*:\s*\+(\d+(?:\.\d+)?)%/i);
  if (dmgPlus) {
    const pct = Math.min(45, parseFloat(dmgPlus[1]));
    dmgMult += pct / 100;
  }

  const dmgMinus = disText.match(/(?:regular|normal|standard|critical)[^:-]*damage[^:]*:\s*-(\d+(?:\.\d+)?)%/i)
    || disText.match(/\bdamage\b[^:-]*:\s*-(\d+(?:\.\d+)?)%/i);
  if (dmgMinus) {
    const pct = Math.min(35, parseFloat(dmgMinus[1]));
    dmgMult -= pct / 100;
  }

  // Reload faster (negative reload time is good)
  const relFast = advText.match(/reload[^:-]*:\s*-(\d+(?:\.\d+)?)%/i);
  if (relFast) {
    const pct = Math.min(35, parseFloat(relFast[1]));
    reloadMult -= pct / 100;
  }
  const relSlow = disText.match(/reload[^:+]*:\s*\+(\d+(?:\.\d+)?)%/i);
  if (relSlow) {
    const pct = Math.min(40, parseFloat(relSlow[1]));
    reloadMult += pct / 100;
  }

  // Crit chance bonus
  const critPlus = advText.match(/critical(?:\s+hit)?\s+chance[^:+]*:\s*\+(\d+(?:\.\d+)?)%/i);
  if (critPlus) critBonus += Math.min(25, parseFloat(critPlus[1]));

  // Status bonus
  const statuses = Array.isArray(augment.statuses) ? augment.statuses : [];
  if (statuses.includes("AP")) dmgMult *= 1.1;
  if (statuses.includes("EMP")) dmgMult *= 1.06;
  if (statuses.includes("Burning")) dmgMult *= 1.08;
  if (statuses.includes("Freezing")) dmgMult *= 1.05;
  if (statuses.includes("Stun")) dmgMult *= 1.05;

  // Hull augment survivability
  if (augment.type === "Hull") {
    const name = augment.name.toLowerCase();
    if (name.includes("special protection") || name.includes("lifeguard") || name.includes("phoenix")) hpMult = 1.12;
    else if (name.includes("more mass") || name.includes("excelsior")) hpMult = 1.1;
    else if (name.includes("immunity") || name.includes("protection")) hpMult = 1.08;
    else if (name.includes("extreme lightweight") || name.includes("less mass")) hpMult = 0.94;
  }

  return {
    dmgMult: Math.max(0.6, Math.min(1.65, dmgMult)),
    reloadMult: Math.max(0.65, Math.min(1.5, reloadMult)),
    critBonus,
    hpMult,
    statuses,
  };
}

export function analyzeEnemyTeam(enemySlots) {
  const filled = enemySlots.filter(isSlotComplete);
  const turretCounts = {};
  const hullWeights = { Light: 0, Medium: 0, Heavy: 0, Special: 0 };
  const rangeCounts = { "Melee Range": 0, "Medium Range": 0, "Long Range": 0, Special: 0 };
  const statusCounts = {};
  const droneCounts = {};

  for (const slot of filled) {
    turretCounts[slot.turret] = (turretCounts[slot.turret] || 0) + 1;
    const tStats = TURRET_STATS[slot.turret];
    if (tStats) {
      rangeCounts[tStats.rangeClass] = (rangeCounts[tStats.rangeClass] || 0) + 1;
      if (tStats.status) statusCounts[tStats.status] = (statusCounts[tStats.status] || 0) + 1;
    }
    const hullObj = DATA.hulls.find((h) => h.name === slot.hull);
    if (hullObj) {
      hullWeights[hullObj.weightClass] = (hullWeights[hullObj.weightClass] || 0) + 1;
    }
    if (slot.turretAugment) {
      const aug = getTurretAugments(slot.turret).find((a) => a.name === slot.turretAugment);
      if (aug?.statuses) {
        for (const s of aug.statuses) {
          statusCounts[s] = (statusCounts[s] || 0) + 1;
        }
      }
    }
    if (slot.drone) {
      droneCounts[slot.drone] = (droneCounts[slot.drone] || 0) + 1;
    }
  }

  const topTurrets = Object.entries(turretCounts).sort((a, b) => b[1] - a[1]);
  const topStatuses = Object.entries(statusCounts).sort((a, b) => b[1] - a[1]);
  const dominantRange = Object.entries(rangeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "Medium Range";

  return {
    filledCount: filled.length,
    turretCounts,
    hullWeights,
    rangeCounts,
    statusCounts,
    droneCounts,
    topTurrets,
    topStatuses,
    dominantRange,
  };
}

function pickBestTurretAugment(turretName, enemyHullWeights) {
  const augs = getTurretAugments(turretName);
  if (!augs.length) return "";
  const preferAP = enemyHullWeights.Heavy >= 2;
  const ranked = [...augs].map((aug) => {
    const mods = parseAugmentModifiers(aug);
    let score = mods.dmgMult * 100 + (1 - mods.reloadMult) * 50 + mods.critBonus * 1.5;
    if (preferAP && mods.statuses.includes("AP")) score += 25;
    if (mods.statuses.includes("EMP")) score += 16;
    if (mods.statuses.includes("Stun")) score += 14;
    if (mods.statuses.includes("Burning")) score += 12;
    if (/adrenaline|duplet|heavy|hyperspace|pulsar|helios|swarm|armor-piercing/i.test(aug.name)) score += 10;
    if (/stock|standard/i.test(aug.name)) score -= 20;
    return { aug, score };
  });
  ranked.sort((a, b) => b.score - a.score);
  return ranked[0]?.aug?.name || "";
}

function pickBestHullAugment(hullName, topStatuses, role) {
  const augs = getHullAugments(hullName);
  if (!augs.length) return "";
  // Try matching immunity to top enemy status
  for (const [status] of topStatuses) {
    const targetName = IMMUNITY_MAP[status];
    if (!targetName) continue;
    const match = augs.find((a) => a.name.toLowerCase() === targetName.toLowerCase());
    if (match) return match.name;
  }
  const preferred = role === "Anchor"
    ? augs.find((a) => /lifeguard|more mass|special protection|emp protection|fire immunity|ap immunity/i.test(a.name))
    : augs.find((a) => /ap immunity|emp protection|stun immunity|freeze immunity|fire immunity|excelsior/i.test(a.name));
  return preferred?.name || augs[0]?.name || "";
}

function pickCounterTurretForEnemy(enemySlot, map, usedCounts) {
  const eTurret = TURRET_STATS[enemySlot.turret];
  const eHull = enemySlot.hull;

  const candidates = STANDARD_TURRETS.map((t) => {
    const stats = TURRET_STATS[t.name];
    let score = stats.dps / 18;
    // Direct counter bonus
    if (stats.strongVs.includes(eHull)) score += 22;
    if (stats.strongVs.includes(enemySlot.turret)) score += 26;
    // Map range bonus
    const mMult = map.rangeMult[stats.rangeClass] || 1;
    score *= mMult;
    // Range rock-paper-scissors
    if (eTurret) {
      if (eTurret.rangeClass === "Long Range" && stats.rangeClass === "Long Range") score += 10;
      if (eTurret.rangeClass === "Long Range" && stats.rangeClass === "Medium Range" && map.cover !== "Rendah") score += 12;
      if (eTurret.rangeClass === "Melee Range" && stats.rangeClass === "Medium Range") score += 16;
      if (eTurret.rangeClass === "Melee Range" && stats.rangeClass === "Long Range" && map.rangeProfile === "long") score += 18;
      if (eTurret.status === "Burning" && t.name === "Freeze") score += 18;
    }
    // Encourage variety (avoid 6 identical turrets)
    const already = usedCounts[t.name] || 0;
    score -= already * 18;
    return { name: t.name, score, stats };
  });

  candidates.sort((a, b) => b.score - a.score);
  return candidates[0].name;
}

function pickCounterHullForSlot(index, turretName, enemySlot, map, usedCounts) {
  const tStats = TURRET_STATS[turretName];
  const eTurret = TURRET_STATS[enemySlot.turret];

  const candidates = STANDARD_HULLS.map((h) => {
    const hs = HULL_STATS[h.name];
    let score = hs.hp / 220 + hs.odPower * 0.25;
    // Role synergy
    if (tStats?.rangeClass === "Melee Range") {
      if (h.weightClass === "Light") score += 18;
      if (h.weightClass === "Medium") score += 12;
    } else if (tStats?.rangeClass === "Long Range") {
      if (h.weightClass === "Heavy") score += 12;
      if (h.name === "Hornet" || h.name === "Viking" || h.name === "Dictator") score += 16;
    } else {
      if (h.weightClass === "Medium") score += 16;
    }
    // Counter enemy bursts
    if (eTurret?.burst >= 1100 && h.weightClass === "Heavy") score += 14;
    if (eTurret?.status === "Burning" && h.name === "Paladin") score += 16;
    if (eTurret?.rangeClass === "Melee Range" && h.name === "Hunter") score += 14;
    if (map.rangeProfile === "close" && (h.name === "Titan" || h.name === "Hunter" || h.name === "Viking")) score += 12;
    if (map.rangeProfile === "long" && (h.name === "Hornet" || h.name === "Viking" || h.name === "Titan")) score += 12;

    // Slight role diversification across the 6 slots
    if (index === 0 && h.name === "Titan") score += 10;
    if (index === 5 && h.name === "Paladin") score += 12;
    if (index === 1 && h.name === "Hunter") score += 8;

    score -= (usedCounts[h.name] || 0) * 16;
    return { name: h.name, score };
  });

  candidates.sort((a, b) => b.score - a.score);
  return candidates[0].name;
}

export function buildCounterRecommendations(enemySlots, mapId) {
  const map = MAPS.find((m) => m.id === mapId) || MAPS[0];
  const analysis = analyzeEnemyTeam(enemySlots);
  const usedTurrets = {};
  const usedHulls = {};

  // Priority modules based on enemy turret frequency × DPS
  const enemyThreatList = Object.entries(analysis.turretCounts)
    .map(([turret, count]) => ({
      turret,
      count,
      threat: count * (TURRET_STATS[turret]?.dps || 650),
    }))
    .sort((a, b) => b.threat - a.threat)
    .map((x) => x.turret);

  const recommendations = enemySlots.map((enemySlot, index) => {
    const turret = pickCounterTurretForEnemy(enemySlot, map, usedTurrets);
    usedTurrets[turret] = (usedTurrets[turret] || 0) + 1;

    const hull = pickCounterHullForSlot(index, turret, enemySlot, map, usedHulls);
    usedHulls[hull] = (usedHulls[hull] || 0) + 1;

    const hullRole = HULL_STATS[hull]?.role || "Brawler";
    const turretAugment = pickBestTurretAugment(turret, analysis.hullWeights);
    const hullAugment = pickBestHullAugment(hull, analysis.topStatuses, hullRole);

    // Top 4 modules (Tanki Online allows up to 4 slots):
    // 1) direct lane enemy turret, 2) Armadillo if enemy team has meaningful crit threat,
    // 3) remaining slots filled with highest team turret threats
    const modTargets = [];
    if (enemySlot.turret && getModuleByTarget(enemySlot.turret)) {
      modTargets.push(enemySlot.turret);
    }
    const avgEnemyCrit = enemySlots.reduce((sum, s) => sum + (TURRET_STATS[s.turret]?.critChance || 0), 0) / TEAM_SIZE;
    if (avgEnemyCrit >= 10 && getModuleByTarget("Critical Damage")) {
      modTargets.push("Critical Damage");
    }
    for (const t of enemyThreatList) {
      if (modTargets.length >= MAX_MODULES) break;
      if (!modTargets.includes(t) && getModuleByTarget(t)) {
        modTargets.push(t);
      }
    }

    // Drone selection by role & map
    let drone = "Hyperion";
    if (index === 5 && (hull === "Paladin" || turret === "Isida")) drone = "Mechanic";
    else if (TURRET_STATS[turret]?.rangeClass === "Long Range") drone = map.rangeProfile === "long" ? "Camper" : "Booster";
    else if (HULL_STATS[hull]?.hp >= 4000) drone = "Defender";
    else if (HULL_STATS[hull]?.hp <= 2000) drone = "Crisis";
    else if (index % 2 === 0) drone = "Booster";

    // Grenade selection
    let grenade = "Bomb Grenade";
    if (map.rangeProfile === "long" || analysis.rangeCounts["Long Range"] >= 2) grenade = index % 2 === 0 ? "Mortar" : "Smoke Grenade";
    else if (analysis.hullWeights.Heavy >= 2) grenade = index === 0 ? "Tsar" : "Salyut";
    else if (index === 5) grenade = "Medic Grenade";
    else if (map.rangeProfile === "close") grenade = index % 2 === 0 ? "Tsar" : "Snowball Grenade";
    else grenade = index % 2 === 0 ? "Salyut" : "Pumpkin Grenade";

    const reasons = [];
    if (TURRET_STATS[turret]?.strongVs.includes(enemySlot.turret)) {
      reasons.push(`${turret} unggul menghadapi ${enemySlot.turret}`);
    } else if (TURRET_STATS[turret]?.strongVs.includes(enemySlot.hull)) {
      reasons.push(`${turret} efektif menembus hull ${enemySlot.hull}`);
    } else {
      reasons.push(`${turret} sesuai jarak peta ${map.name}`);
    }
    if (modTargets.length) {
      const displayMods = modTargets.map((m) => (m === "Critical Damage" ? "Armadillo (Crit)" : m));
      reasons.push(`4 Modul tahan ${displayMods.slice(0, 4).join(", ")}`);
    }
    if (hullAugment.toLowerCase().includes("immunity")) {
      reasons.push(`Kebal efek status lawan (${hullAugment})`);
    }
    if (drone) {
      reasons.push(`Drone ${drone} (${DRONE_MODS[drone]?.role || "Support"})`);
    }

    return {
      id: `ally-${index + 1}`,
      label: `Tim #${index + 1}`,
      hull,
      turret,
      turretAugment,
      hullAugment,
      modules: modTargets,
      drone,
      grenade,
      reasons,
      counterFor: `${enemySlot.hull} + ${enemySlot.turret}`,
    };
  });

  return { analysis, recommendations, map, enemyThreatList };
}

export function computeTankPower(slot, map, { supplyBoost = true, modulePct = 50 } = {}) {
  if (!isSlotComplete(slot)) return null;
  const hStats = HULL_STATS[slot.hull] || { hp: 3000, speed: 9, weight: 3000, role: "Brawler", odPower: 90 };
  const tStats = TURRET_STATS[slot.turret] || { dps: 700, burst: 700, critDmg: 900, critChance: 10, reload: 1.5, rangeClass: "Medium Range" };
  const drone = DRONE_MODS[slot.drone] || DRONE_MODS.Brutus;
  const grenade = GRENADE_MODS[slot.grenade] || GRENADE_MODS["Bomb Grenade"];
  const tAugObj = getTurretAugments(slot.turret).find((a) => a.name === slot.turretAugment);
  const hAugObj = getHullAugments(slot.hull).find((a) => a.name === slot.hullAugment);
  const tAug = parseAugmentModifiers(tAugObj);
  const hAug = parseAugmentModifiers(hAugObj);

  const rangeFactor = map.rangeMult[tStats.rangeClass] || 1;
  const supplyDmg = supplyBoost ? 1.5 : 1.0; // Boosted Damage ~ +50% effective avg
  const supplyArmor = supplyBoost ? 1.45 : 1.0; // Boosted Armor reduces incoming damage

  const critRate = Math.min(0.65, (tStats.critChance + tAug.critBonus) / 100);
  const critShare = (critRate * 0.35) / (1 + critRate * 0.35);
  const critFactor = 1 + critRate * 0.35;

  const rawDps = tStats.dps * tAug.dmgMult * (1 / tAug.reloadMult) * critFactor * drone.dmgMult * supplyDmg * rangeFactor;
  const burst10s = rawDps * 10 + grenade.dmg * 0.65;
  const effectiveHp = hStats.hp * hAug.hpMult * drone.armorMult * supplyArmor;

  return {
    slot,
    hull: hStats,
    turret: tStats,
    drone,
    grenade,
    tAug,
    hAug,
    rangeFactor,
    critRate,
    critShare,
    rawDps: Math.round(rawDps),
    burst10s: Math.round(burst10s),
    effectiveHp: Math.round(effectiveHp),
    modulePct,
  };
}

function calcMatchup(attacker, defender, modulePct) {
  const mods = defender.slot.modules || [];
  const uniqueMod = mods.map((m) => getUniqueModule(m)).find(Boolean);

  let turretMit = 0;
  let critMit = 0;
  let blocked = false;
  let hasArmadillo = false;
  let hasSpectrum = false;
  let label = "";

  if (uniqueMod) {
    // Spectrum protects from ALL standard turrets and critical damage (up to its maxPct)
    const specPct = Math.min(modulePct, uniqueMod.maxPct);
    turretMit = specPct / 100;
    critMit = specPct / 100;
    blocked = true;
    hasSpectrum = true;
    label = `${uniqueMod.name} (-${specPct}%)`;
  } else {
    if (mods.includes(attacker.slot.turret)) {
      turretMit = modulePct / 100;
      blocked = true;
      label = `Modul ${attacker.slot.turret} (-${modulePct}%)`;
    }
    if (mods.includes("Critical Damage")) {
      hasArmadillo = true;
      critMit = modulePct / 100;
      label = label ? `${label} + Armadillo (-${modulePct}% crit)` : `Armadillo (-${modulePct}% crit)`;
    }
  }

  // Normal damage portion + Critical damage portion
  const normalPart = 1 - (attacker.critShare || 0);
  const critPart = attacker.critShare || 0;
  const damageMult = hasSpectrum
    ? 1 - turretMit
    : (normalPart * (1 - turretMit)) + (critPart * (1 - turretMit) * (1 - critMit));

  const effDps = Math.round(attacker.rawDps * damageMult);
  const mitigationPct = Math.round((1 - damageMult) * 100);
  const ttk = effDps > 0 ? +(defender.effectiveHp / effDps).toFixed(1) : 99;

  return { effDps, ttk, blocked, hasArmadillo, hasSpectrum, mitigationPct, label };
}

export function simulateBattle(enemySlots, allySlots, mapId, options = {}) {
  const map = MAPS.find((m) => m.id === mapId) || MAPS[0];
  const supplyBoost = options.supplyBoost !== false;
  const modulePct = typeof options.modulePct === "number" ? options.modulePct : 50;

  const enemies = enemySlots.map((s) => computeTankPower(s, map, { supplyBoost, modulePct }));
  const allies = allySlots.map((s) => computeTankPower(s, map, { supplyBoost, modulePct }));

  const validEnemies = enemies.filter(Boolean);
  const validAllies = allies.filter(Boolean);

  // Build 6x6 matchup matrices (effective DPS after turret, Armadillo crit, or Spectrum modules)
  const allyVsEnemyMatrix = allies.map((ally) =>
    enemies.map((enemy) => (!ally || !enemy ? null : calcMatchup(ally, enemy, modulePct))),
  );

  const enemyVsAllyMatrix = enemies.map((enemy) =>
    allies.map((ally) => (!enemy || !ally ? null : calcMatchup(enemy, ally, modulePct))),
  );

  const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);

  const allyEffectiveDpsPerTank = allies.map((_, i) => {
    const row = allyVsEnemyMatrix[i].filter(Boolean);
    return Math.round(avg(row.map((c) => c.effDps)));
  });
  const enemyEffectiveDpsPerTank = enemies.map((_, i) => {
    const row = enemyVsAllyMatrix[i].filter(Boolean);
    return Math.round(avg(row.map((c) => c.effDps)));
  });

  const allyTotalRawDps = validAllies.reduce((sum, x) => sum + x.rawDps, 0);
  const enemyTotalRawDps = validEnemies.reduce((sum, x) => sum + x.rawDps, 0);
  const allyTotalEffDps = allyEffectiveDpsPerTank.reduce((sum, x) => sum + x, 0);
  const enemyTotalEffDps = enemyEffectiveDpsPerTank.reduce((sum, x) => sum + x, 0);
  const allyTotalHp = validAllies.reduce((sum, x) => sum + x.effectiveHp, 0);
  const enemyTotalHp = validEnemies.reduce((sum, x) => sum + x.effectiveHp, 0);
  const allyBurst10s = allyTotalEffDps * 10 + validAllies.reduce((sum, x) => sum + Math.round(x.grenade.dmg * 0.65), 0);
  const enemyBurst10s = enemyTotalEffDps * 10 + validEnemies.reduce((sum, x) => sum + Math.round(x.grenade.dmg * 0.65), 0);

  const allyMitigationPct = allyTotalRawDps > 0 ? Math.max(0, Math.round((1 - allyTotalEffDps / allyTotalRawDps) * 100)) : 0;
  const enemyMitigationPct = enemyTotalRawDps > 0 ? Math.max(0, Math.round((1 - enemyTotalEffDps / enemyTotalRawDps) * 100)) : 0;

  // Time to wipe enemy team vs time for enemy to wipe ally team
  const allyTeamTtk = allyTotalEffDps > 0 ? +(enemyTotalHp / allyTotalEffDps).toFixed(1) : 0;
  const enemyTeamTtk = enemyTotalEffDps > 0 ? +(allyTotalHp / enemyTotalEffDps).toFixed(1) : 0;

  // Win score based on effective DPS/HP ratio (Lanchester-like soft score)
  const allyPower = allyTotalEffDps * Math.sqrt(Math.max(1, allyTotalHp));
  const enemyPower = enemyTotalEffDps * Math.sqrt(Math.max(1, enemyTotalHp));
  const winChance = allyPower + enemyPower > 0 ? Math.round((allyPower / (allyPower + enemyPower)) * 100) : 50;

  return {
    map,
    allies,
    enemies,
    allyVsEnemyMatrix,
    enemyVsAllyMatrix,
    allyEffectiveDpsPerTank,
    enemyEffectiveDpsPerTank,
    allyTotalRawDps,
    enemyTotalRawDps,
    allyTotalEffDps,
    enemyTotalEffDps,
    allyTotalHp,
    enemyTotalHp,
    allyBurst10s,
    enemyBurst10s,
    allyMitigationPct,
    enemyMitigationPct,
    allyTeamTtk,
    enemyTeamTtk,
    winChance,
    verdict:
      winChance >= 60
        ? "Tim Sekutu Unggul Jauh"
        : winChance >= 52
          ? "Tim Sekutu Sedikit Unggul"
          : winChance >= 48
            ? "Pertarungan Seimbang"
            : winChance >= 40
              ? "Tim Musuh Sedikit Unggul"
              : "Tim Musuh Dominan",
  };
}

export const ENEMY_PRESETS = [
  {
    id: "meta",
    label: "Meta Seimbang",
    mapId: "serpuhov",
    slots: [
      { hull: "Titan", turret: "Tesla", turretAugment: "", hullAugment: "EMP Protection", modules: ["Railgun", "Scorpion", "Firebird", "Critical Damage"], drone: "Defender", grenade: "Tsar" },
      { hull: "Viking", turret: "Railgun", turretAugment: "Round Stabilization", hullAugment: "Fire Immunity", modules: ["Hammer", "Ricochet", "Shaft", "Critical Damage"], drone: "Booster", grenade: "Bomb Grenade" },
      { hull: "Hunter", turret: "Hammer", turretAugment: "Duplet", hullAugment: "AP Immunity", modules: ["Freeze", "Firebird", "Tesla", "Mine"], drone: "Hyperion", grenade: "Salyut" },
      { hull: "Hornet", turret: "Scorpion", turretAugment: "", hullAugment: "Freeze Immunity", modules: ["Railgun", "Magnum", "Gauss", "Critical Damage"], drone: "Camper", grenade: "Mortar" },
      { hull: "Paladin", turret: "Freeze", turretAugment: "", hullAugment: "Stun Immunity", modules: ["Firebird", "Hammer", "Thunder", "Critical Damage"], drone: "Mechanic", grenade: "Medic Grenade" },
      { hull: "Crusader", turret: "Gauss", turretAugment: "Electromagnetic Salvo", hullAugment: "Jammer Immunity", modules: ["Railgun", "Scorpion", "Smoky", "Critical Damage"], drone: "Crisis", grenade: "Smoke Grenade" },
    ],
  },
  {
    id: "sniper",
    label: "Sniper Siege",
    mapId: "stadium",
    slots: [
      { hull: "Hornet", turret: "Railgun", turretAugment: "", hullAugment: "", modules: ["Shaft", "Railgun", "Magnum", "Critical Damage"], drone: "Camper", grenade: "Smoke Grenade" },
      { hull: "Viking", turret: "Shaft", turretAugment: "", hullAugment: "", modules: ["Railgun", "Scorpion", "Gauss", "Critical Damage"], drone: "Camper", grenade: "Mortar" },
      { hull: "Dictator", turret: "Gauss", turretAugment: "Electromagnetic Salvo", hullAugment: "", modules: ["Railgun", "Shaft", "Scorpion", "Critical Damage"], drone: "Hyperion", grenade: "Mortar" },
      { hull: "Titan", turret: "Magnum", turretAugment: "", hullAugment: "", modules: ["Railgun", "Shaft", "Hammer", "Critical Damage"], drone: "Defender", grenade: "Tsar" },
      { hull: "Mammoth", turret: "Scorpion", turretAugment: "", hullAugment: "", modules: ["Railgun", "Scorpion", "Magnum", "Critical Damage"], drone: "Booster", grenade: "Mortar" },
      { hull: "Crusader", turret: "Railgun", turretAugment: "", hullAugment: "", modules: ["Shaft", "Gauss", "Thunder", "Critical Damage"], drone: "Booster", grenade: "Bomb Grenade" },
    ],
  },
  {
    id: "rush",
    label: "Rush Jarak Dekat",
    mapId: "polygon",
    slots: [
      { hull: "Wasp", turret: "Firebird", turretAugment: "Adrenaline", hullAugment: "", modules: ["Freeze", "Hammer", "Firebird", "Mine"], drone: "Trickster", grenade: "Tsar" },
      { hull: "Hopper", turret: "Freeze", turretAugment: "", hullAugment: "", modules: ["Firebird", "Tesla", "Hammer", "Mine"], drone: "Crisis", grenade: "Snowball Grenade" },
      { hull: "Viking", turret: "Hammer", turretAugment: "Duplet", hullAugment: "", modules: ["Firebird", "Freeze", "Thunder", "Critical Damage"], drone: "Booster", grenade: "Salyut" },
      { hull: "Paladin", turret: "Isida", turretAugment: "", hullAugment: "", modules: ["Firebird", "Freeze", "Railgun", "Mine"], drone: "Mechanic", grenade: "Medic Grenade" },
      { hull: "Hunter", turret: "Tesla", turretAugment: "", hullAugment: "", modules: ["Hammer", "Ricochet", "Firebird", "Critical Damage"], drone: "Hyperion", grenade: "Pumpkin Grenade" },
      { hull: "Ares", turret: "Twins", turretAugment: "", hullAugment: "", modules: ["Firebird", "Freeze", "Scorpion", "Mine"], drone: "Defender", grenade: "Tsar" },
    ],
  },
];
