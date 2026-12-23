const equipmentArchives = {
  hulls: import.meta.glob("../../archive doc/hulls detail/*.md", {
    query: "?raw",
    import: "default",
  }),
  turrets: import.meta.glob("../../archive doc/turrets detail/*.md", {
    query: "?raw",
    import: "default",
  }),
};
const TURRET_LEVELS = ["Mk1", "Mk2", "Mk3", "Mk4", "Mk5", "Mk6", "Mk7", "MAX"];

const METRIC_LABELS = [
  [/^protection\b/i, "Daya tahan"],
  [/^weight\b/i, "Bobot"],
  [/^top speed\b/i, "Kecepatan maksimum"],
  [/^reverse acceleration\b/i, "Akselerasi mundur"],
  [/^lateral acceleration\b/i, "Akselerasi lateral"],
  [/^turning speed\b/i, "Kecepatan putar"],
  [/^turning acceleration\b/i, "Akselerasi putar"],
  [/^anti-inertial turning acceleration\b/i, "Akselerasi putar anti-inersia"],
  [/^overdrive charge per battle point\b/i, "Pengisian Overdrive per poin pertempuran"],
  [/^overdrive charge per second\b/i, "Pengisian Overdrive per detik"],
  [/^damage per second\b/i, "Kerusakan per detik"],
  [/^damage per tick\b/i, "Kerusakan per tick"],
  [/^damage per shot\b/i, "Kerusakan per tembakan"],
  [/^critical damage chance\b/i, "Peluang kerusakan kritis"],
  [/^critical damage\b/i, "Kerusakan kritis"],
  [/^reload\b/i, "Waktu isi ulang"],
  [/^charge\b/i, "Laju pengisian"],
  [/^energy consumption\b/i, "Konsumsi energi"],
  [/^energy reserve\b/i, "Cadangan energi"],
  [/^range of max(?:imum)? damage\b/i, "Jangkauan kerusakan maksimum"],
  [/^range of min(?:imum)? damage\b/i, "Jangkauan kerusakan minimum"],
  [/^enemy highlight range\b/i, "Jangkauan deteksi lawan"],
  [/^weak damage\b/i, "Kerusakan minimum"],
  [/^range\b/i, "Jangkauan"],
  [/^heating rate\b/i, "Laju pemanasan"],
  [/^freezing rate\b/i, "Laju pembekuan"],
  [/^temperature limitation\b/i, "Batas suhu"],
  [/^cone angle\b/i, "Sudut serangan"],
  [/^acceleration\b/i, "Akselerasi"],
  [/^power\b/i, "Tenaga"],
  [/^deceleration\b/i, "Perlambatan"],
  [/^stabilization acceleration\b/i, "Akselerasi stabilisasi"],
  [/^overdrive damage\b/i, "Kerusakan Overdrive"],
  [/^overdrive force\b/i, "Gaya Overdrive"],
  [/^explosion force\b/i, "Gaya ledakan"],
  [/^recoil\b/i, "Hentakan"],
  [/^initial projectile speed\b/i, "Kecepatan awal proyektil"],
  [/^final projectile speed\b/i, "Kecepatan akhir proyektil"],
  [/^(?:bullet|projectile) speed after a ricochet\b/i, "Kecepatan proyektil setelah pantulan"],
  [/^projectile acceleration time\b/i, "Waktu akselerasi proyektil"],
  [/^time to overheat\b/i, "Waktu sebelum panas berlebih"],
  [/^self-heating speed\b/i, "Laju pemanasan sendiri"],
  [/^temperature limit\b/i, "Batas suhu"],
  [/^barrels rotating time\b/i, "Waktu putar laras"],
  [/^barrels stopping time\b/i, "Waktu henti laras"],
  [/^turret rotation slowdown\b/i, "Penurunan kecepatan putar turret"],
  [/^gyroscopic effect\b/i, "Efek giroskop"],
  [/^projectile radius\b/i, "Radius proyektil"],
  [/^maximum number of ricochets\b/i, "Jumlah pantulan maksimum"],
  [/^minimum angle of ricochet\b/i, "Sudut minimum pantulan"],
  [/^minimum ricochet angle\b/i, "Sudut minimum pantulan"],
  [/^upward auto-?aim\b/i, "Bidikan otomatis ke atas"],
  [/^downward auto-?aim\b/i, "Bidikan otomatis ke bawah"],
  [/^horizontal auto-?aim\b/i, "Bidikan otomatis horizontal"],
  [/^minimum angle of ricochet\b/i, "Sudut minimum pantulan"],
  [/^projectile force\b/i, "Gaya proyektil"],
];

const METRIC_TERMS = [
  [/\bnormal\b/gi, "normal"],
  [/\badditional\b/gi, "tambahan"],
  [/\bcritical\b/gi, "kritis"],
  [/\bstandard\b/gi, "standar"],
  [/\bdamage\b/gi, "kerusakan"],
  [/\bchance\b/gi, "peluang"],
  [/\bamount\b|\bnumber\b/gi, "jumlah"],
  [/\bshots?\b|\bshot\b/gi, "tembakan"],
  [/\bpellets?\b/gi, "peluru"],
  [/\bmaximum\b|\bmax\.?\b/gi, "maksimum"],
  [/\bminimum\b|\bmin\.?\b/gi, "minimum"],
  [/\brange\b/gi, "jangkauan"],
  [/\binitial\b/gi, "awal"],
  [/\bfinal\b/gi, "akhir"],
  [/\bprojectile\b/gi, "proyektil"],
  [/\brocket\b/gi, "roket"],
  [/\bspeed\b|\bvelocity\b/gi, "kecepatan"],
  [/\bacceleration\b/gi, "akselerasi"],
  [/\breload(?:ing)?\b/gi, "isi ulang"],
  [/\bturning\b/gi, "putar"],
  [/\brotational\b|\brotation\b/gi, "rotasi"],
  [/\bcharge\b/gi, "pengisian"],
  [/\benergy\b/gi, "energi"],
  [/\bconsumption\b/gi, "konsumsi"],
  [/\breserve\b/gi, "cadangan"],
  [/\bweak\b/gi, "minimum"],
  [/\btemperature\b/gi, "suhu"],
  [/\bheating\b/gi, "pemanasan"],
  [/\bfreezing\b/gi, "pembekuan"],
  [/\blimitation\b/gi, "batas"],
  [/\bcone\b/gi, "kerucut"],
  [/\bangle\b/gi, "sudut"],
  [/\bvertical\b/gi, "vertikal"],
  [/\bhorizontal\b/gi, "horizontal"],
  [/\bupward\b/gi, "ke atas"],
  [/\bdownward\b/gi, "ke bawah"],
  [/\bauto-?aim\b/gi, "bidik otomatis"],
  [/\bpenetration\b/gi, "penetrasi"],
  [/\bbarrel\b/gi, "laras"],
  [/\barcade\b/gi, "mode arcade"],
  [/\bsniping\b/gi, "mode bidik"],
  [/\bsniper\b/gi, "penembak jitu"],
  [/\baiming\b/gi, "membidik"],
  [/\bgravity\b/gi, "gravitasi"],
  [/\bstep\b/gi, "tahap"],
  [/\bdelay\b/gi, "jeda"],
  [/\btarget\b/gi, "target"],
  [/\benemy\b/gi, "lawan"],
  [/\bhighlight\b/gi, "deteksi"],
  [/\bradius\b/gi, "radius"],
  [/\bexplosion\b/gi, "ledakan"],
  [/\bpercentage\b/gi, "persentase"],
  [/\bforce\b/gi, "gaya"],
  [/\btime\b/gi, "waktu"],
  [/\bduration\b/gi, "durasi"],
  [/\bper\b/gi, "per"],
  [/\bunits?\b/gi, "unit"],
  [/\bdegrees\b/gi, "derajat"],
  [/\bmeters\b/gi, "meter"],
  [/\bseconds?\b|\bsec\b/gi, "detik"],
  [/\bpcs\.\b/gi, "buah"],
  [/\btick\b/gi, "tick"],
  [/\bhp\b/gi, "HP"],
];

function documentName(path) {
  return path
    .split("/")
    .pop()
    .replace(/ - Tanki Online Wiki(?: \(1\))?\.md$/i, "")
    .toLocaleLowerCase("id");
}

function cleanCell(cell) {
  return cell
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/\*\*/g, "")
    .replace(/[\u200b\u00a0]/g, " ")
    .trim();
}

function parseCells(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(cleanCell);
}

function isSeparatorRow(cells) {
  return cells.every((cell) => /^:?-{2,}:?$/.test(cell.trim()));
}

function isNumericValue(value) {
  return /^[\d][\d.,\s%°/²\-]*$/.test(value.trim());
}

function translateMetric(label) {
  const matched = METRIC_LABELS.find(([pattern]) => pattern.test(label));
  let translated = matched ? label.replace(matched[0], matched[1]) : label;
  if (!matched) {
    for (const [pattern, replacement] of METRIC_TERMS) {
      translated = translated.replace(pattern, replacement);
    }
  }
  return translated
    .replace(/meters\/second²/gi, "m/detik²")
    .replace(/meters\/second/gi, "m/detik")
    .replace(/degrees\/second²/gi, "°/detik²")
    .replace(/degrees\/second/gi, "°/detik")
    .replace(/deg\/s²/gi, "°/detik²")
    .replace(/deg\/s/gi, "°/detik")
    .replace(/\(deg\.?\)/gi, "(°)")
    .replace(/cond\.\s*units?\/s(?:ec)?/gi, "unit kondisional/detik")
    .replace(/cond\.\s*units?/gi, "unit kondisional")
    .replace(/units?\/second/gi, "unit/detik")
    .replace(/temp\/sec/gi, "suhu/detik")
    .replace(/\((?:deg(?:rees)?\.?|angle)\)/gi, "(°)")
    .replace(/\bhp\b/gi, "HP")
    .replace(/\(s\)/gi, "(detik)")
    .replace(/\(m\)/gi, "(m)");
}

function extractCharacteristics(markdown, section) {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => /^#{1,6}\s+characteristics\b/i.test(line));

  let sectionLines = lines;
  if (start >= 0) {
    const depth = lines[start].match(/^#+/)[0].length;
    sectionLines = [];
    for (let index = start + 1; index < lines.length; index += 1) {
      const heading = lines[index].match(/^(#+)\s+/);
      if (heading && heading[1].length <= depth) break;
      sectionLines.push(lines[index]);
    }
  }

  let columns = [];
  const rows = [];
  for (const line of sectionLines) {
    if (!line.trim().startsWith("|")) continue;
    const cells = parseCells(line);
    if (isSeparatorRow(cells)) continue;

    if (cells.some((cell) => /^Mk\d(?:-\d)?$|^MAX$/i.test(cell))) {
      columns = cells.slice(1);
      continue;
    }

    const labelIndex = cells.findIndex((cell) => /[a-z]/i.test(cell));
    if (labelIndex < 0) continue;
    const values = cells.slice(labelIndex + 1).filter(isNumericValue);
    if (values.length < 2) continue;

    rows.push({
      label: translateMetric(cells[labelIndex]),
      values,
    });
  }

  if (columns.length === 0 && section === "turrets" && rows[0]?.values.length === TURRET_LEVELS.length) {
    columns = TURRET_LEVELS;
  }

  return { columns, rows };
}

export async function loadEquipmentArchive(section, itemName) {
  const archives = equipmentArchives[section];
  if (!archives) return null;

  const target = itemName.toLocaleLowerCase("id");
  const match = Object.entries(archives).find(
    ([path]) => !/\(1\)\.md$/i.test(path) && documentName(path) === target,
  );
  if (!match) return null;

  const markdown = await match[1]();
  if (typeof markdown !== "string") {
    throw new TypeError(`Dokumen arsip ${itemName} tidak dapat dibaca sebagai teks.`);
  }

  return extractCharacteristics(markdown, section);
}
