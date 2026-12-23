import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import BattleSimulator from "./components/BattleSimulator.jsx";
import DetailDialog from "./components/DetailDialog.jsx";
import ItemCard from "./components/ItemCard.jsx";
import ReferenceLibrary from "./components/ReferenceLibrary.jsx";
import Sidebar, { Icon } from "./components/Sidebar.jsx";
import {
  COPY,
  DATA,
  getItemId,
  getItems,
  getSectionStats,
  labelClass,
  searchableText,
  translateStat,
} from "./lib/catalog.js";

const PAGE_SIZE = 36;
const STORAGE_KEYS = {
  saved: "tanki_codex_react_saved_v1",
  compared: "tanki_codex_react_compared_v1",
};

function readList(key) {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(stored) ? stored.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function useStoredList(key) {
  const [values, setValues] = useState(() => readList(key));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(values));
    } catch {
      // Storage is optional; in-memory interactions remain available.
    }
  }, [key, values]);
  return [values, setValues];
}

function SummaryStats({ section }) {
  return (
    <div className="summary-stats" aria-label="Ringkasan katalog">
      {getSectionStats(section).map(([label, value], index) => (
        <div className="summary-stat" key={label}>
          <span className="summary-number">{value}</span>
          <span className="summary-label">{label}</span>
          <span className={`summary-mark mark-${index}`} aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}

function PageHero({ section, resultCount }) {
  const content = COPY[section] || COPY.augments;
  const heroImage = DATA.turrets.find((item) => item.name === "Firebird")?.img;
  const isSim = section === "simulator";
  return (
    <>
      <div className="breadcrumbs">
        <span>ARSIP TANKI ONLINE</span><span className="breadcrumb-divider">/</span>
        <span>{isSim ? "SIMULASI 6 VS 6" : section === "guide" || section === "saved" || section === "compare" ? "AUGMEN" : content.title.toUpperCase()}</span>
      </div>
      <section className="hero-panel">
        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="hero-pulse" /> {isSim ? "ARENA TAKTIS / 6 VS 6" : `PANDUAN PERLENGKAPAN / ${new Date().getFullYear()}`}</div>
          <h1>{isSim ? "Simulasi 6 vs 6" : section === "guide" ? "Panduan perolehan" : section === "saved" ? "Daftar tersimpan" : section === "compare" ? "Ruang perbandingan" : content.title}</h1>
          <p>
            {isSim
              ? "Isi 6 tank musuh terlebih dahulu (Hull, Turret, Augment, Modul, Drone, Granat) beserta peta arena untuk mendapatkan rekomendasi counter otomatis dan potensi kerusakan tim."
              : section === "guide"
              ? "Pelajari cara memperoleh augmen standar, langka, dan trofi untuk membangun kombinasi tempur yang tepat."
              : section === "saved"
                ? "Semua augmen pilihanmu, tersimpan rapi di perangkat ini."
                : section === "compare"
                  ? "Tinjau statistik beberapa augmen sekaligus sebelum menentukan pilihan."
                  : content.subtitle}
          </p>
          <div className="hero-meta">
            <span><i className="meta-dot" />{resultCount.toLocaleString("id-ID")} entri ditemukan</span>
            <span>DATA ENSIKLOPEDIA</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-glow" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          {heroImage && <img src={heroImage} alt="" />}
          <span className="art-caption">COMBAT<br />SYSTEMS</span>
          <span className="art-coordinate">TO / 04—26</span>
        </div>
        <div className="hero-corner" aria-hidden="true">T.O.</div>
      </section>
    </>
  );
}

function FilterBar({ section, search, setSearch, filters, setFilters, itemCount }) {
  const categoryOptions = useMemo(() => {
    if (section === "augments") return [...new Set(DATA.augments.map((item) => item.category))];
    if (section === "turrets") return ["Melee Range", "Medium Range", "Long Range", "Special"];
    if (section === "hulls") return ["Light", "Medium", "Heavy", "Special"];
    if (section === "drones") return ["Passive", "Active", "Removed"];
    return [];
  }, [section]);

  const showEquipmentType = section === "augments";
  const showStatus = section === "augments";
  const showSeries = section === "skins";
  const showOwner = section === "skins";

  return (
    <section className="catalog-controls" aria-label="Pencarian dan filter katalog">
      <div className="search-wrap">
        <Icon name="search" size={18} />
        <label className="sr-only" htmlFor="catalog-search">Cari dalam katalog</label>
        <input
          id="catalog-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Cari nama, kategori, atau deskripsi..."
          autoComplete="off"
        />
        <kbd>⌕</kbd>
      </div>
      <div className="filter-row">
        {showEquipmentType && (
          <div className="segmented-control" aria-label="Jenis peralatan">
            {[["all", "Semua"], ["Turret", "Turret"], ["Hull", "Hull"]].map(([value, label]) => (
              <button
                type="button"
                key={value}
                className={filters.type === value ? "is-selected" : ""}
                aria-pressed={filters.type === value}
                onClick={() => setFilters((current) => ({ ...current, type: value }))}
              >{label}</button>
            ))}
          </div>
        )}
        {categoryOptions.length > 0 && (
          <label className="filter-select">
            <span>{section === "augments" ? "Kategori" : "Kelas"}</span>
            <select value={filters.category} onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value }))}>
              <option value="all">Semua kategori</option>
              {categoryOptions.map((value) => <option value={value} key={value}>{labelClass(value)}</option>)}
            </select>
          </label>
        )}
        {showStatus && (
          <label className="filter-select">
            <span>Efek status</span>
            <select value={filters.status} onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}>
              <option value="all">Semua efek</option>
              {["Burning", "Freezing", "EMP", "Stun", "AP", "Jammer"].map((status) => <option key={status} value={status}>{labelClass(status)}</option>)}
            </select>
          </label>
        )}
        {showOwner && (
          <label className="filter-select">
            <span>Peralatan</span>
            <select value={filters.owner} onChange={(event) => setFilters((current) => ({ ...current, owner: event.target.value }))}>
              <option value="all">Semua peralatan</option>
              {[...new Set(DATA.skins.map((item) => item.owner))].sort().map((owner) => <option key={owner} value={owner}>{owner}</option>)}
            </select>
          </label>
        )}
        {showSeries && (
          <label className="filter-select">
            <span>Seri skin</span>
            <select value={filters.series} onChange={(event) => setFilters((current) => ({ ...current, series: event.target.value }))}>
              <option value="all">Semua seri</option>
              {[...new Set(DATA.skins.map((item) => item.series))].sort().map((series) => <option key={series} value={series}>{series}</option>)}
            </select>
          </label>
        )}
        {showSeries && (
          <label className="filter-select">
            <span>Jenis</span>
            <select value={filters.type} onChange={(event) => setFilters((current) => ({ ...current, type: event.target.value }))}>
              <option value="all">Turret &amp; hull</option>
              <option value="Turret">Turret</option>
              <option value="Hull">Hull</option>
            </select>
          </label>
        )}
        <span className="result-count" aria-live="polite">{itemCount} hasil</span>
      </div>
    </section>
  );
}

function AugmentGuide() {
  const rules = [
    ["01", "Pembelian standar", "Augmen standar dapat dibeli di Garage seharga 245.000 Crystals atau 4.990 Rubies, diperoleh dari Container biasa, dan sering mendapat diskon selama event."],
    ["02", "Augmen legendaris", "Augmen legendaris untuk turret atau hull umumnya mensyaratkan kepemilikan augmen langka pada peralatan yang sama."],
    ["03", "Kekebalan suhu", "Augmen kekebalan suhu memiliki prasyarat ketahanan suhu untuk hull yang sama. Beberapa pengecualian tersedia melalui Epic Container."],
    ["04", "Augmen trofi Phoenix", "Raih 5.000.000 poin reputasi dengan turret terkait untuk membuka augmen trofi Phoenix."],
  ];
  return (
    <div className="guide-grid">
      <article className="guide-intro">
        <p className="eyebrow">MULAI DARI SINI</p>
        <h2>Rencanakan build sebelum masuk arena.</h2>
        <p>Augmen mengubah statistik, efek, bahkan fungsi turret dan hull. Gunakan panduan singkat ini sebagai titik awal, lalu periksa detail tiap item di katalog.</p>
        <div className="guide-note"><Icon name="book" size={18} /><span>Ketentuan dan harga dapat berubah mengikuti pembaruan game.</span></div>
      </article>
      <div className="guide-rules">
        {rules.map(([number, title, description]) => (
          <article className="guide-rule" key={number}>
            <span>{number}</span><div><h3>{title}</h3><p>{description}</p></div>
          </article>
        ))}
      </div>
    </div>
  );
}

function CompareBoard({ items, onRemove, onOpen }) {
  if (!items.length) return <EmptyState title="Belum ada augmen untuk dibandingkan" text="Tambahkan augmen dari katalog untuk melihat perbedaan statistiknya berdampingan." />;
  const rows = [
    ["Kategori", (item) => labelClass(item.category)],
    ["Jenis peralatan", (item) => labelClass(item.type)],
    ["Kelebihan", (item) => item.advantages.length ? item.advantages.map(translateStat).join(" · ") : "—"],
    ["Kekurangan", (item) => item.disadvantages.length ? item.disadvantages.map(translateStat).join(" · ") : "—"],
  ];
  return (
    <div className="compare-board" style={{ "--compare-columns": items.length }}>
      {items.map((item) => (
        <article className="compare-card" key={item.id}>
          <div className="compare-card-top">
            <img src={item.img} alt="" loading="lazy" />
            <div><p>{labelClass(item.category)}</p><h2>{item.name}</h2></div>
          </div>
          {rows.map(([label, getValue]) => <div className="compare-row" key={label}><span>{label}</span><p>{getValue(item)}</p></div>)}
          <div className="compare-actions">
            <button type="button" className="quiet-action" onClick={() => onOpen(item)}>Lihat detail</button>
            <button type="button" className="quiet-action remove-action" onClick={() => onRemove(item)}>Hapus</button>
          </div>
        </article>
      ))}
    </div>
  );
}

function ModuleReference({ modules }) {
  return (
    <div className="reference-panel">
      <div className="reference-heading"><div><p className="eyebrow">REFERENSI PERLINDUNGAN</p><h2>Modul klasik</h2></div><span>{modules.length} modul</span></div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Modul</th><th>Melindungi dari</th><th>Pangkat</th><th>Harga</th></tr></thead>
          <tbody>{modules.map((module) => (
            <tr key={`${module.name}-${module.target}`}>
              <td><strong>{module.name}</strong></td>
              <td>{module.icon && <img className="module-icon" src={module.icon} alt="" loading="lazy" />}{module.target}</td>
              <td>{module.rank}</td>
              <td>{module.price}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <div className="module-notes">
        {[...DATA.modules.unique, ...DATA.modules.bots].map((module, index) => (
          <article key={`${module.name}-${index}`}>
            <span>{module.name}</span>
            <strong>Hingga {module.maxProt}</strong>
            <p>
              {module.desc
                ? module.desc.startsWith("Given to owners of ")
                  ? `Untuk pemilik cat ${module.desc.replace("Given to owners of ", "").replace(/\s+paints?$/i, "").replace(/, and /g, " dan ").replace(/, /g, ", ")}.`
                  : module.desc.startsWith("Occasionally awarded")
                    ? "Terkadang diberikan sebagai hadiah sementara dalam kompetisi."
                    : module.desc
                : module.range
                  ? module.range.startsWith("From ")
                    ? `Mulai pangkat ${module.range.replace("From ", "")}.`
                    : `Hingga pangkat ${module.range.replace("Up to ", "").replace("To ", "")}.`
                  : "Perlindungan khusus."}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

function DroneSimulator({ step, setStep }) {
  const boosted = 50 + step * 2.5;
  return (
    <section className="simulator">
      <div className="simulator-copy">
        <p className="eyebrow">KALKULATOR CEPAT</p>
        <h2>Simulasi peningkatan drone</h2>
        <p>Geser untuk melihat bonus pelindung dan kerusakan pada tahap peningkatan.</p>
      </div>
      <div className="simulator-control">
        <label htmlFor="drone-step">Tahap <strong>{step}</strong> / 20</label>
        <input id="drone-step" type="range" min="0" max="20" value={step} onChange={(event) => setStep(Number(event.target.value))} />
      </div>
      <div className="simulator-values">
        <div><span>KERUSAKAN</span><strong>+{boosted}%</strong></div>
        <div><span>PELINDUNG</span><strong>+{boosted}%</strong></div>
      </div>
    </section>
  );
}

function DroneBoostReference() {
  return (
    <section className="reference-panel">
      <div className="reference-heading">
        <div><p className="eyebrow">SIMULASI PENINGKATAN</p><h2>Bonus drone per tahap</h2></div>
        <span>{DATA.drones.boostTable.length} tahap</span>
      </div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Tahap</th><th>Bonus kerusakan</th><th>Bonus pelindung</th></tr></thead>
          <tbody>{DATA.drones.boostTable.map((row) => (
            <tr key={row.step}><td>{row.step}</td><td>+{row.damage}%</td><td>+{row.armor}%</td></tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}

function TurretReference() {
  const mechanics = [
    "Serangan kritis berpeluang menghasilkan kerusakan lebih besar daripada tembakan biasa.",
    "Kerusakan dapat menurun seiring jarak, dari batas kerusakan maksimum hingga minimum.",
    "Turret jarak dekat dan beberapa turret jarak menengah memiliki batas jarak tembak.",
    "Proyektil dapat bergerak dengan kecepatan tetap, bertambah cepat, atau melambat di udara.",
    "Beberapa proyektil memantul dari dinding; Ricochet dapat memantul pada berbagai sudut.",
    "Kerusakan area mengenai musuh di sekitar titik ledakan.",
  ];
  return (
    <details className="reference-disclosure">
      <summary>Mekanik turret dan jangkauan <span>BUKA PANDUAN</span></summary>
      <div className="reference-disclosure-content">
        <p>Gunakan Z dan X untuk memutar turret, C untuk mengembalikannya ke tengah, dan Space untuk menembak. Tahan Space untuk mode tembakan alternatif jika tersedia.</p>
        <ul>{mechanics.map((fact) => <li key={fact}>{fact}</li>)}</ul>
      </div>
    </details>
  );
}

function HullReference() {
  return (
    <details className="reference-disclosure">
      <summary>Progresi hull dan Overdrive <span>BUKA PANDUAN</span></summary>
      <div className="reference-disclosure-content">
        <p>Gerakkan tank dengan WASD atau tombol panah. Tekan Shift untuk mengaktifkan Overdrive hull saat dayanya penuh. Setiap hull memiliki tujuh tingkat modifikasi hingga Mk7-20.</p>
        <p>Hull standar dapat diperoleh melalui Container dan penawaran Early Access di Shop. Juggernaut tersedia pada mode tertentu dan tidak dibeli melalui Garage.</p>
      </div>
    </details>
  );
}

function SkinHistory() {
  const milestones = [
    "Smoky XT (Februari 2011): tersedia pada 14–24 Februari dengan laju tembak setara Smoky M3 dan kerusakan setara Thunder M3.",
    "Hornet dan Railgun XT (2014–2015): hadir saat Tahun Baru, lalu kembali sebagai hadiah misi harian kosmetik M3.",
    "Pemisahan XT (7 Juni 2018): skin turret dan hull XT dipisahkan dari peralatan standar.",
    "Legacy (LC): diperkenalkan bersama Viking dan Thunder dalam event War.Domination pada 2018.",
    "Demonic (DC): debut bersama Firebird DC pada Halloween 2018 dan kembali pada beberapa event Halloween.",
    "Prime (PR) dan Ultra (UT): diumumkan pada November 2019, dimulai dari Thunder dan Viking.",
    "SteamPunk (SP): diperkenalkan pada Tanker's Day September 2021 untuk Twins dan Mammoth.",
    "SE, RetroFuture, GT, dan IC: seri diperkenalkan bertahap pada 2022–2023.",
  ];
  return (
    <details className="reference-disclosure">
      <summary>Linimasa seri skin <span>BUKA ARSIP</span></summary>
      <div className="reference-disclosure-content">
        <ul>{milestones.map((fact) => <li key={fact}>{fact}</li>)}</ul>
      </div>
    </details>
  );
}

function OverdriveReference() {
  const tables = [
    ["Parameter pengisian", DATA.overdrives.paramsTable],
    ["Pengisian aktif", DATA.overdrives.activeTable],
    ["Pengisian pasif", DATA.overdrives.passiveTable],
  ];
  return (
    <div className="overdrive-reference">
      {tables.map(([title, table]) => (
        <details key={title}>
          <summary>{title}<span>BUKA TABEL</span></summary>
          <div className="table-scroll"><table><thead><tr>{table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>)}</tr>)}</tbody></table></div>
        </details>
      ))}
      <ul className="fact-list">{DATA.overdrives.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
    </div>
  );
}

function GrenadeReference() {
  return (
    <section className="grenade-reference">
      <div><p className="eyebrow">PANDUAN TEMPUR</p><h2>Gunakan lintasan, bukan sekadar lemparan.</h2><p>Granat memantul dari objek peta yang diam, sedangkan kecepatan tank dan sudut kemiringan memengaruhi jarak lempar. Granat juga dapat menghancurkan ranjau musuh. Sekali lempar tersedia pada setiap respawn, dengan waktu tunggu sesuai jenis granat.</p></div>
      <ul>{DATA.grenades.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
    </section>
  );
}

function EmptyState({ title, text }) {
  return <div className="empty-state"><span className="empty-icon"><Icon name="crosshair" size={28} /></span><h2>{title}</h2><p>{text}</p></div>;
}

export default function App() {
  const [activeSection, setActiveSection] = useState("augments");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ category: "all", status: "all", type: "all", owner: "all", series: "all" });
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [savedIds, setSavedIds] = useStoredList(STORAGE_KEYS.saved);
  const [comparedIds, setComparedIds] = useStoredList(STORAGE_KEYS.compared);
  const [selectedItem, setSelectedItem] = useState(null);
  const [droneStep, setDroneStep] = useState(20);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  const notify = useCallback((message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2200);
  }, []);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);
  const closeDialog = useCallback(() => setSelectedItem(null), []);

  const navigate = useCallback((section) => {
    setActiveSection(section);
    setSearch("");
    setFilters({ category: "all", status: "all", type: "all", owner: "all", series: "all" });
    setVisibleCount(PAGE_SIZE);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, filters.category, filters.status, filters.type, filters.owner, filters.series, activeSection]);

  const baseItems = useMemo(() => {
    if (activeSection === "saved") return DATA.augments.filter((item) => savedIds.includes(item.id));
    if (activeSection === "compare") return DATA.augments.filter((item) => comparedIds.includes(item.id));
    if (activeSection === "guide") return [];
    return getItems(activeSection);
  }, [activeSection, savedIds, comparedIds]);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("id");
    return baseItems.filter((item) => {
      if (query && !searchableText(item).includes(query)) return false;
      if (activeSection === "augments") {
        if (filters.category !== "all" && item.category !== filters.category) return false;
        if (filters.type !== "all" && item.type !== filters.type) return false;
        if (filters.status !== "all" && !item.statuses.includes(filters.status)) return false;
      }
      if (activeSection === "turrets" && filters.category !== "all" && item.rangeClass !== filters.category) return false;
      if (activeSection === "hulls" && filters.category !== "all" && item.weightClass !== filters.category) return false;
      if (activeSection === "drones" && filters.category !== "all" && item.category !== filters.category) return false;
      if (activeSection === "skins") {
        if (filters.owner !== "all" && item.owner !== filters.owner) return false;
        if (filters.series !== "all" && item.series !== filters.series) return false;
        if (filters.type !== "all" && item.equipType !== filters.type) return false;
      }
      return true;
    });
  }, [activeSection, baseItems, filters, search]);

  const shownItems = filteredItems.slice(0, visibleCount);
  const sectionForCards = activeSection === "saved" || activeSection === "compare" ? "augments" : activeSection;
  const resultCount = activeSection === "guide" ? 4 : activeSection === "references" ? 6 : filteredItems.length;
  const toggleSaved = useCallback((item) => {
    setSavedIds((current) => {
      const exists = current.includes(item.id);
      notify(exists ? "Augmen dihapus dari daftar tersimpan." : "Augmen disimpan di perangkat ini.");
      return exists ? current.filter((id) => id !== item.id) : [...current, item.id];
    });
  }, [notify, setSavedIds]);

  const toggleCompared = useCallback((item) => {
    setComparedIds((current) => {
      if (current.includes(item.id)) {
        notify("Augmen dihapus dari perbandingan.");
        return current.filter((id) => id !== item.id);
      }
      if (current.length >= 3) {
        notify("Perbandingan dibatasi maksimal tiga augmen.");
        return current;
      }
      notify("Augmen ditambahkan ke perbandingan.");
      return [...current, item.id];
    });
  }, [notify, setComparedIds]);

  const openItem = useCallback((item) => setSelectedItem({ item, section: sectionForCards }), [sectionForCards]);
  const activeTitle = COPY[activeSection]?.title || (activeSection === "simulator" ? "Simulasi 6v6" : activeSection === "guide" ? "Panduan" : activeSection === "saved" ? "Tersimpan" : "Perbandingan");

  return (
    <div className="app-shell">
      <Sidebar active={activeSection} onNavigate={navigate} savedCount={savedIds.length} compareCount={comparedIds.length} />
      <div className="main-column">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark"><Icon name="crosshair" size={19} /></span><strong>TANKI<span>CODEX</span></strong></div>
          <div className="topbar-left"><span className="status-dot" /> <span>ARSIP ENSIKLOPEDIA</span><span className="topbar-divider">/</span><span>{activeTitle.toUpperCase()}</span></div>
          <div className="topbar-right">
            <span className="update-label">KATALOG PERLENGKAPAN</span>
            <span className="topbar-signal"><i /> DATA SIAP</span>
          </div>
        </header>

        <main id="main-content" className="main-content">
          <PageHero section={activeSection} resultCount={activeSection === "simulator" ? 12 : resultCount} />

          {activeSection !== "simulator" && activeSection !== "guide" && activeSection !== "saved" && activeSection !== "compare" && activeSection !== "references" && (
            <SummaryStats section={activeSection} />
          )}

          {activeSection === "drones" && <DroneSimulator step={droneStep} setStep={setDroneStep} />}

          {activeSection === "simulator" ? (
            <BattleSimulator />
          ) : activeSection === "references" ? (
            <ReferenceLibrary />
          ) : activeSection === "guide" ? (
            <AugmentGuide />
          ) : activeSection === "compare" ? (
            <CompareBoard
              items={filteredItems}
              onRemove={toggleCompared}
              onOpen={(item) => setSelectedItem({ item, section: "augments" })}
            />
          ) : (
            <>
              {activeSection !== "saved" && (
                <FilterBar
                  section={activeSection}
                  search={search}
                  setSearch={setSearch}
                  filters={filters}
                  setFilters={setFilters}
                  itemCount={filteredItems.length}
                />
              )}
              {activeSection === "saved" && <div className="saved-toolbar"><span>{filteredItems.length} augmen tersimpan</span><button type="button" className="quiet-action remove-action" onClick={() => setSavedIds([])}>Hapus semua</button></div>}
              {activeSection === "modules" && <ModuleReference modules={filteredItems} />}
              {activeSection === "overdrives" && <OverdriveReference />}
              {activeSection === "grenades" && <GrenadeReference />}
              {activeSection === "modules" ? null : filteredItems.length ? (
                <>
                  <div className="catalog-grid">
                    {shownItems.map((item) => {
                      const id = getItemId(sectionForCards, item);
                      return (
                        <ItemCard
                          key={id}
                          item={item}
                          section={sectionForCards}
                          isSaved={savedIds.includes(item.id)}
                          isCompared={comparedIds.includes(item.id)}
                          onOpen={openItem}
                          onSave={toggleSaved}
                          onCompare={toggleCompared}
                        />
                      );
                    })}
                  </div>
                  {shownItems.length < filteredItems.length && (
                    <div className="load-more">
                      <button type="button" className="button-secondary" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                        Muat 36 entri lagi <span>({filteredItems.length - shownItems.length} tersisa)</span>
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <EmptyState
                  title={activeSection === "saved" ? "Belum ada augmen tersimpan" : "Tidak ada hasil yang cocok"}
                  text={activeSection === "saved" ? "Simpan augmen dari katalog untuk membuat daftar pilihan pribadi." : "Coba ubah kata pencarian atau longgarkan filter yang dipilih."}
                />
              )}
              {activeSection === "drones" && <DroneBoostReference />}
              {activeSection === "turrets" && <TurretReference />}
              {activeSection === "hulls" && <HullReference />}
              {activeSection === "skins" && <SkinHistory />}
            </>
          )}
        </main>

        <footer className="site-footer">
          <span>TANKI ONLINE CODEX <span className="footer-divider">/</span> KATALOG REFERENSI KOMUNITAS</span>
          <span>DATA BERSUMBER DARI TANKI ONLINE WIKI</span>
        </footer>
      </div>

      <DetailDialog
        item={selectedItem?.item}
        section={selectedItem?.section}
        onClose={closeDialog}
        isSaved={selectedItem ? savedIds.includes(selectedItem.item.id) : false}
        isCompared={selectedItem ? comparedIds.includes(selectedItem.item.id) : false}
        onSave={toggleSaved}
        onCompare={toggleCompared}
      />
      <div className="toast" role="status" aria-live="polite">{toast}</div>
    </div>
  );
}
