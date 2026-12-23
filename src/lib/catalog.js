import CODEX from "../data/codex.json";

export const DATA = CODEX;

export const NAV_ITEMS = [
  { id: "augments", label: "Augmen", icon: "sparkles" },
  { id: "turrets", label: "Turret", icon: "crosshair" },
  { id: "hulls", label: "Hull", icon: "shield" },
  { id: "overdrives", label: "Overdrive", icon: "zap" },
  { id: "drones", label: "Drone", icon: "orbit" },
  { id: "modules", label: "Modul", icon: "layers" },
  { id: "grenades", label: "Granat", icon: "target" },
  { id: "skins", label: "Skin", icon: "image" },
  { id: "references", label: "Referensi", icon: "book" },
];

export const COPY = {
  augments: {
    title: "Arsenal augmen",
    subtitle: "Racik ulang cara bertempur. Temukan modifikasi terbaik untuk setiap turret dan hull.",
    itemLabel: "augmen",
  },
  turrets: {
    title: "Turret",
    subtitle: "Kenali karakter, jangkauan, dan gaya serang setiap senjata.",
    itemLabel: "turret",
  },
  hulls: {
    title: "Hull",
    subtitle: "Pilih rangka tank yang sesuai dengan kecepatan dan strategi bertempurmu.",
    itemLabel: "hull",
  },
  overdrives: {
    title: "Overdrive",
    subtitle: "Kemampuan khas tiap hull dapat mengubah jalannya pertempuran.",
    itemLabel: "overdrive",
  },
  drones: {
    title: "Drone",
    subtitle: "Pendamping tempur untuk memperkuat supply dan kemampuan tank.",
    itemLabel: "drone",
  },
  modules: {
    title: "Modul perlindungan",
    subtitle: "Bandingkan perlindungan terhadap turret, ranjau, dan serangan kritis.",
    itemLabel: "modul",
  },
  grenades: {
    title: "Granat",
    subtitle: "Supply lempar untuk mengacaukan formasi dan membuka peluang serangan.",
    itemLabel: "granat",
  },
  skins: {
    title: "Galeri skin",
    subtitle: "Jelajahi tampilan kosmetik untuk turret dan hull.",
    itemLabel: "skin",
  },
  references: {
    title: "Arsip referensi",
    subtitle: "Ringkasan bahasa Indonesia tentang mode, kerusakan, peta, cat, pangkat, dan supply.",
    itemLabel: "referensi",
  },
};

const CLASS_NAMES = {
  "Melee Range": "Jarak dekat",
  "Medium Range": "Jarak menengah",
  "Long Range": "Jarak jauh",
  Special: "Khusus",
  Light: "Ringan",
  Medium: "Menengah",
  Heavy: "Berat",
  Passive: "Pasif",
  Active: "Aktif",
  Removed: "Dihapus",
  Turret: "Turret",
  Hull: "Hull",
  All: "Semua",
  Burning: "Membakar",
  Freezing: "Membekukan",
  EMP: "EMP",
  Stun: "Stun",
  AP: "Tembus pelindung",
  Jammer: "Pengganggu",
};

const GRENADE_DESCRIPTIONS = {
  "Bomb Grenade": "Granat standar yang melukai musuh dengan ledakan.",
  Mortar: "Granat khusus yang menyerang target dari atas pada jarak sangat jauh.",
  "Smoke Grenade": "Granat khusus yang menghalangi jarak pandang musuh.",
  "Medic Grenade": "Granat khusus yang memperbaiki tank sekutu, termasuk tankmu sendiri.",
  "Teleport Grenade": "Granat khusus yang memindahkan tankmu ke lokasi lain secara instan.",
  Salyut: "Granat festival yang membuat musuh terkena efek Stun.",
  "Pumpkin Grenade": "Granat festival yang membakar musuh.",
  "Snowball Grenade": "Granat festival yang membekukan musuh.",
  Tsar: "Radius ledakannya jauh lebih besar daripada granat lain. Sebelum meledak, granat ini memutar melodi khusus.",
};

const DRONE_DESCRIPTIONS = {
  Oracle:
    "Meningkatkan efek supply Boosted Armor, Boosted Damage, dan Boosted Speed. Hanya satu supply yang dapat aktif pada satu waktu.",
  Brutus:
    "Memberikan bonus pasif untuk supply Boosted Armor dan Boosted Damage tanpa efek tambahan.",
  Hyperion:
    "Menghapus Smart Cooldown dan mempercepat waktu tunggu Boosted Armor, Boosted Damage, serta Speed Boost.",
  Crisis:
    "Meningkatkan salah satu dari Boosted Armor, Boosted Damage, atau Speed Boost secara signifikan, tetapi menonaktifkan dua lainnya.",
  "Hyperion XT":
    "Menghapus Smart Cooldown dan mempercepat waktu tunggu Boosted Armor, Boosted Damage, serta Speed Boost.",
  "Crisis XT":
    "Meningkatkan salah satu dari Boosted Armor, Boosted Damage, atau Speed Boost secara signifikan, tetapi menonaktifkan dua lainnya.",
  Mechanic:
    "Mempercepat cooldown Repair Kit, memberi bonus perbaikan instan, dan membagikan efeknya kepada rekan di sekitar.",
  Defender: "Mengurangi cooldown Boosted Armor dan memperkuat efeknya.",
  Booster: "Mengurangi cooldown Boosted Damage dan memperkuat efeknya.",
  Trickster: "Mengurangi cooldown Speed Boost secara signifikan dan memperkuat efeknya.",
  Saboteur:
    "Setelah memasang ranjau, drone ini otomatis menempatkan beberapa ranjau tambahan di sekitarnya.",
};

export function labelClass(value) {
  return CLASS_NAMES[value] || value;
}

export function itemDescription(section, item) {
  if (section === "drones") return DRONE_DESCRIPTIONS[item.name] || item.desc;
  if (section === "grenades") return GRENADE_DESCRIPTIONS[item.name] || item.desc;
  if (section === "augments" || section === "skins") return item.desc;
  if (section === "turrets" || section === "hulls" || section === "overdrives") {
    return item.summary;
  }
  return "";
}

const STAT_TRANSLATIONS = [
  [/Regular and critical damage/gi, "Kerusakan biasa & kritis"],
  [/Normal and critical damage increase/gi, "Peningkatan kerusakan biasa & kritis"],
  [/Normal and critical damage/gi, "Kerusakan biasa & kritis"],
  [/Critical hit chance/gi, "Peluang serangan kritis"],
  [/Critical chance/gi, "Peluang kritis"],
  [/Critical damage/gi, "Kerusakan kritis"],
  [/Regular damage/gi, "Kerusakan biasa"],
  [/Standard damage/gi, "Kerusakan standar"],
  [/Damage bonus only activates when health is/gi, "Bonus kerusakan hanya aktif saat HP"],
  [/Damage boost is active only while you have at least/gi, "Bonus kerusakan aktif jika HP minimal"],
  [/Effect is disabled when the tank has the/gi, "Efek nonaktif saat tank terkena"],
  [/Provides complete immunity from/gi, "Memberikan kekebalan penuh terhadap"],
  [/Self-damage removed|Self damage removed/gi, "Kerusakan diri dihilangkan"],
  [/Splash damage removed/gi, "Kerusakan area dihilangkan"],
  [/Critical hits removed|Critical hits disabled/gi, "Serangan kritis dinonaktifkan"],
  [/Afterburn effect removed/gi, "Efek bakar lanjutan dihilangkan"],
  [/Freezing effect removed/gi, "Efek beku dihilangkan"],
  [/Turning speed|Rotation speed|Turret rotation speed/gi, "Kecepatan putar turret"],
  [/Turning acceleration|Rotation acceleration|Turret rotatory acceleration/gi, "Akselerasi putar turret"],
  [/Reload time|Clip reload time|Clip reload|Shot reload/gi, "Waktu isi ulang"],
  [/Reload:/gi, "Isi ulang:"],
  [/Projectile speed/gi, "Kecepatan proyektil"],
  [/Impact force/gi, "Daya dorong"],
  [/Recoil force|Recoil/gi, "Hentakan"],
  [/Energy consumption/gi, "Konsumsi energi"],
  [/Heating rate/gi, "Laju pemanasan"],
  [/Freezing rate/gi, "Laju pembekuan"],
  [/Cone angle/gi, "Sudut kerucut"],
  [/Shots per clip|Magazine size/gi, "Tembakan per klip"],
  [/Aiming time/gi, "Waktu membidik"],
  [/Reputation points earned in battle/gi, "Poin reputasi yang diperoleh dalam pertempuran"],
  [/Vertical auto-aim/gi, "Bidikan otomatis vertikal"],
  [/Range of maximum damage/gi, "Jarak kerusakan maksimum"],
  [/Range of minimum damage|Range \(of minimum damage\)/gi, "Jarak kerusakan minimum"],
  [/\bRange\b/gi, "Jarak tembak"],
  [/\bDamage\b/gi, "Kerusakan"],
  [/\bWeight\b/gi, "Berat"],
  [/\bHealth\b/gi, "Kesehatan (HP)"],
  [/\bTop speed\b/gi, "Kecepatan maksimum"],
  [/\bAcceleration\b/gi, "Akselerasi"],
  [/\bPower\b/gi, "Tenaga"],
];

export function translateStat(value) {
  return STAT_TRANSLATIONS.reduce(
    (translated, [pattern, replacement]) => translated.replace(pattern, replacement),
    value,
  );
}

export function getItems(section) {
  if (section === "overdrives") return DATA.overdrives.overdrives;
  if (section === "drones") return DATA.drones.drones;
  if (section === "modules") return DATA.modules.classic;
  if (section === "grenades") return DATA.grenades.grenades;
  return DATA[section] || [];
}

export function getItemName(section, item) {
  if (section === "modules") return item.name;
  if (section === "overdrives") return `${item.hull} · ${item.name}`;
  if (section === "skins") return `${item.owner} · ${item.name}`;
  return item.name;
}

export function searchableText(item) {
  if (!item) return "";
  return Object.values(item)
    .flatMap((value) =>
      Array.isArray(value) ? value : value && typeof value === "object" ? Object.values(value) : [value],
    )
    .filter((value) => ["string", "number"].includes(typeof value))
    .join(" ")
    .toLocaleLowerCase("id");
}

export function getItemId(section, item) {
  if (section === "modules") return `${item.name}-${item.target}`;
  return item.id;
}

export function getFacts(section, item) {
  if (section === "augments") {
    return [
      ...(item.advantages.slice(0, 1).map((value) => ({ label: "Kelebihan", value: translateStat(value), tone: "good" }))),
      ...(item.disadvantages.slice(0, 1).map((value) => ({ label: "Kekurangan", value: translateStat(value), tone: "bad" }))),
    ];
  }
  if (section === "turrets" || section === "hulls") {
    return [
      ...(item.pros ? [{ label: "Kelebihan", value: item.pros, tone: "good" }] : []),
      ...(item.cons ? [{ label: "Kekurangan", value: item.cons, tone: "bad" }] : []),
    ];
  }
  if (section === "overdrives") {
    return item.specs.slice(0, 3).map((value) => ({
      label: "Parameter",
      value: translateStat(value),
      tone: "neutral",
    }));
  }
  if (section === "modules") {
    return [
      { label: "Perlindungan", value: item.target, tone: "good" },
      { label: "Pangkat", value: item.rank, tone: "neutral" },
    ];
  }
  if (section === "skins") {
    return [{ label: "Seri", value: item.series, tone: "neutral" }];
  }
  return [];
}

export function imageUrl(item) {
  return item.img || item.icon || item.seriesIcon || "";
}

export function getSectionStats(section) {
  if (section === "augments") {
    const turretCount = DATA.augments.filter((item) => item.type === "Turret").length;
    return [
      ["Semua augmen", DATA.augments.length],
      ["Untuk turret", turretCount],
      ["Untuk hull", DATA.augments.length - turretCount],
    ];
  }
  if (section === "skins") {
    const turretCount = DATA.skins.filter((item) => item.equipType === "Turret").length;
    return [["Total skin", DATA.skins.length], ["Skin turret", turretCount], ["Skin hull", DATA.skins.length - turretCount]];
  }
  if (section === "modules") {
    return [["Modul klasik", DATA.modules.classic.length], ["Modul unik", DATA.modules.unique.length], ["Tingkat Bot", DATA.modules.bots.length]];
  }
  if (section === "turrets") {
    return [["Total turret", DATA.turrets.length], ["Turret standar", 17], ["Turret khusus", 4]];
  }
  if (section === "hulls") {
    return [["Total hull", DATA.hulls.length], ["Kelas hull", "3 / 5 / 3 / 1"], ["Urutan kelas", "Ringan · sedang · berat · khusus"]];
  }
  if (section === "overdrives") {
    return [["Total Overdrive", DATA.overdrives.overdrives.length], ["Tombol aktivasi", "Shift"], ["Energi aktif", "100%"]];
  }
  if (section === "drones") {
    return [
      ["Total drone", DATA.drones.drones.length],
      ["Drone tersedia", DATA.drones.drones.filter((item) => item.category === "Passive" || item.category === "Active").length],
      ["Dihapus", DATA.drones.drones.filter((item) => item.category === "Removed").length],
    ];
  }
  if (section === "grenades") return [["Jenis granat", DATA.grenades.grenades.length], ["Waktu tunggu", "25–50 dtk"], ["Tahap upgrade", "Mk1–Mk7"]];
  return [["Tersedia", getItems(section).length], ["Kategori", "—"], ["Data", "Ensiklopedia"]];
}
