import React, { useMemo, useState } from "react";
import { Icon } from "./Sidebar.jsx";
import { DATA, labelClass } from "../lib/catalog.js";
import {
  ALL_DRONES,
  ALL_GRENADES,
  CLASSIC_MODULES,
  DRONE_MODS,
  ENEMY_PRESETS,
  GRENADE_MODS,
  HULL_STATS,
  MAPS,
  MAX_MODULES,
  STANDARD_HULLS,
  STANDARD_TURRETS,
  TEAM_SIZE,
  TURRET_STATS,
  UNIQUE_MODULES,
  analyzeEnemyTeam,
  buildCounterRecommendations,
  computeTankPower,
  createEmptySlot,
  getHullAugments,
  getTurretAugments,
  isSlotComplete,
  isUniqueModule,
  simulateBattle,
} from "../lib/battleSim.js";

const STORAGE_KEY = "tanki_codex_sim6v6_v1";

function loadInitialState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (raw && Array.isArray(raw.enemies) && raw.enemies.length === TEAM_SIZE) {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return {
    mapId: "serpuhov",
    modulePct: 50,
    supplyBoost: true,
    enemies: Array.from({ length: TEAM_SIZE }, (_, i) => createEmptySlot(i, "enemy")),
    allies: Array.from({ length: TEAM_SIZE }, (_, i) => createEmptySlot(i, "ally")),
  };
}

function getThumb(kind, name) {
  if (!name) return "";
  if (kind === "hull") return DATA.hulls.find((x) => x.name === name)?.img || "";
  if (kind === "turret") return DATA.turrets.find((x) => x.name === name)?.img || "";
  if (kind === "drone") return DATA.drones.drones.find((x) => x.name === name)?.img || "";
  if (kind === "grenade") return DATA.grenades.grenades.find((x) => x.name === name)?.img || "";
  return "";
}

function TankSlotCard({
  slot,
  side,
  index,
  map,
  supplyBoost,
  modulePct,
  onChange,
  recommendation,
  onApplyRecommendation,
  locked,
  effectiveDps,
}) {
  const [expanded, setExpanded] = useState(true);
  const turretAugs = useMemo(() => getTurretAugments(slot.turret), [slot.turret]);
  const hullAugs = useMemo(() => getHullAugments(slot.hull), [slot.hull]);
  const power = useMemo(
    () => computeTankPower(slot, map, { supplyBoost, modulePct }),
    [slot, map, supplyBoost, modulePct],
  );
  const complete = isSlotComplete(slot);
  const hullImg = getThumb("hull", slot.hull);
  const turretImg = getThumb("turret", slot.turret);

  const toggleModule = (target) => {
    const current = slot.modules || [];
    if (isUniqueModule(target)) {
      // Unique Spectrum modules take up ALL 4 slots when equipped
      onChange({ ...slot, modules: current.includes(target) ? [] : [target] });
      return;
    }
    const withoutUnique = current.filter((m) => !isUniqueModule(m));
    if (withoutUnique.includes(target)) {
      onChange({ ...slot, modules: withoutUnique.filter((m) => m !== target) });
    } else if (withoutUnique.length < MAX_MODULES) {
      onChange({ ...slot, modules: [...withoutUnique, target] });
    } else {
      onChange({ ...slot, modules: [...withoutUnique.slice(1), target] });
    }
  };

  const activeUnique = (slot.modules || []).find((m) => isUniqueModule(m));

  return (
    <article
      className={`sim-slot-card sim-side-${side} ${complete ? "is-complete" : "is-incomplete"} ${locked ? "is-locked" : ""}`}
    >
      <header className="sim-slot-head">
        <div className="sim-slot-title">
          <span className="sim-slot-badge">{side === "enemy" ? `M${index + 1}` : `T${index + 1}`}</span>
          <div>
            <strong>{slot.label}</strong>
            <small>
              {complete
                ? `${slot.hull} + ${slot.turret}`
                : side === "enemy"
                  ? "Wajib pilih Hull & Turret"
                  : "Menunggu tim musuh lengkap"}
            </small>
          </div>
        </div>
        <div className="sim-slot-head-actions">
          {power && (
            <span className="sim-mini-dps" title="Estimasi DPS efektif / mentah">
              {(effectiveDps ?? power.rawDps).toLocaleString("id-ID")} <small>DPS</small>
            </span>
          )}
          {!locked && (
            <button
              type="button"
              className="sim-toggle-btn"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
            >
              {expanded ? "Ringkas" : "Edit"}
            </button>
          )}
        </div>
      </header>

      {(hullImg || turretImg) && (
        <div className="sim-slot-visual">
          {hullImg && <img src={hullImg} alt={slot.hull} loading="lazy" />}
          {turretImg && <img src={turretImg} alt={slot.turret} loading="lazy" />}
          {power && (
            <div className="sim-slot-quickstats">
              <span>HP {power.effectiveHp.toLocaleString("id-ID")}</span>
              <span>Burst {power.burst10s.toLocaleString("id-ID")}</span>
              <span>{labelClass(power.turret.rangeClass)}</span>
            </div>
          )}
        </div>
      )}

      {side === "ally" && recommendation && !locked && (
        <div className="sim-rec-box">
          <div className="sim-rec-top">
            <span className="sim-rec-tag">Rekomendasi Counter vs {recommendation.counterFor}</span>
            <button type="button" className="sim-rec-apply" onClick={onApplyRecommendation}>
              Pakai
            </button>
          </div>
          <p className="sim-rec-build">
            <strong>{recommendation.hull}</strong> + <strong>{recommendation.turret}</strong>
            {recommendation.turretAugment ? ` · ${recommendation.turretAugment}` : ""}
            {recommendation.drone ? ` · ${recommendation.drone}` : ""}
          </p>
          <ul className="sim-rec-reasons">
            {recommendation.reasons.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}

      {!locked && expanded && (
        <div className="sim-slot-fields">
          <div className="sim-field-row">
            <label className="sim-field">
              <span>Hull {side === "enemy" ? "*" : ""}</span>
              <select
                value={slot.hull}
                onChange={(e) => onChange({ ...slot, hull: e.target.value, hullAugment: "" })}
              >
                <option value="">-- Pilih Hull --</option>
                {STANDARD_HULLS.map((h) => (
                  <option key={h.name} value={h.name}>
                    {h.name} ({labelClass(h.weightClass)} · {HULL_STATS[h.name]?.hp} HP)
                  </option>
                ))}
              </select>
            </label>
            <label className="sim-field">
              <span>Turret {side === "enemy" ? "*" : ""}</span>
              <select
                value={slot.turret}
                onChange={(e) => onChange({ ...slot, turret: e.target.value, turretAugment: "" })}
              >
                <option value="">-- Pilih Turret --</option>
                {STANDARD_TURRETS.map((t) => (
                  <option key={t.name} value={t.name}>
                    {t.name} ({labelClass(t.rangeClass)} · {TURRET_STATS[t.name]?.dps} DPS)
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="sim-field-row">
            <label className="sim-field">
              <span>Augmen Turret</span>
              <select
                value={slot.turretAugment}
                disabled={!slot.turret}
                onChange={(e) => onChange({ ...slot, turretAugment: e.target.value })}
              >
                <option value="">Standar (tanpa augmen)</option>
                {turretAugs.map((a) => (
                  <option key={a.id} value={a.name}>
                    {a.name}{a.statuses?.length ? ` [${a.statuses.join("/")}]` : ""}
                  </option>
                ))}
              </select>
            </label>
            <label className="sim-field">
              <span>Augmen Hull</span>
              <select
                value={slot.hullAugment}
                disabled={!slot.hull}
                onChange={(e) => onChange({ ...slot, hullAugment: e.target.value })}
              >
                <option value="">Standar (tanpa augmen)</option>
                {hullAugs.map((a) => (
                  <option key={a.id} value={a.name}>
                    {a.name}{a.statuses?.length ? ` [${a.statuses.slice(0, 2).join("/")}${a.statuses.length > 2 ? "+" : ""}]` : ""}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="sim-field-row">
            <label className="sim-field">
              <span>Drone</span>
              <select
                value={slot.drone}
                onChange={(e) => onChange({ ...slot, drone: e.target.value })}
              >
                {ALL_DRONES.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name} ({DRONE_MODS[d.name]?.role || labelClass(d.category)})
                  </option>
                ))}
              </select>
            </label>
            <label className="sim-field">
              <span>Granat</span>
              <select
                value={slot.grenade}
                onChange={(e) => onChange({ ...slot, grenade: e.target.value })}
              >
                {ALL_GRENADES.map((g) => (
                  <option key={g.id} value={g.name}>
                    {g.name} ({GRENADE_MODS[g.name]?.role || "Taktis"})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="sim-field">
            <span>
              Modul Perlindungan ({activeUnique ? `4/4 · ${activeUnique} (semua turret)` : `${slot.modules.length}/${MAX_MODULES} aktif · -${modulePct}% dmg`})
            </span>
            <div className="sim-mod-grid">
              {CLASSIC_MODULES.map((m) => {
                const active = slot.modules.includes(m.target);
                const isArmadillo = m.target === "Critical Damage";
                return (
                  <button
                    key={m.target}
                    type="button"
                    className={`sim-mod-chip ${active ? "is-active" : ""} ${isArmadillo ? "is-armadillo" : ""}`}
                    onClick={() => toggleModule(m.target)}
                    title={isArmadillo ? "Armadillo — Mengurangi kerusakan kritis semua turret & ranjau (1 slot)" : `${m.name} — Tahan ${m.target}`}
                  >
                    {m.icon && <img src={m.icon} alt="" aria-hidden="true" />}
                    <span>{isArmadillo ? "Armadillo (Crit)" : m.target}</span>
                  </button>
                );
              })}
            </div>
            <div className="sim-mod-grid sim-mod-unique-row">
              <span className="sim-mod-sublabel">Unik (4 slot):</span>
              {UNIQUE_MODULES.map((u) => {
                const active = slot.modules.includes(u.name);
                return (
                  <button
                    key={u.name}
                    type="button"
                    className={`sim-mod-chip is-spectrum ${active ? "is-active" : ""}`}
                    onClick={() => toggleModule(u.name)}
                    title={`${u.name} — Tahan semua turret, ranjau & kritis hingga ${u.maxProt} (memakai 4 slot)`}
                  >
                    <span>{u.name} ({u.maxProt})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export default function BattleSimulator() {
  const [state, setState] = useState(loadInitialState);
  const [selectedCell, setSelectedCell] = useState(null);

  const persist = (next) => {
    setState(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const map = useMemo(() => MAPS.find((m) => m.id === state.mapId) || MAPS[0], [state.mapId]);
  const analysis = useMemo(() => analyzeEnemyTeam(state.enemies), [state.enemies]);
  const enemyReady = analysis.filledCount === TEAM_SIZE;
  const missingEnemies = state.enemies
    .map((s, i) => (isSlotComplete(s) ? null : `M${i + 1}`))
    .filter(Boolean);

  const counterPlan = useMemo(
    () => (enemyReady ? buildCounterRecommendations(state.enemies, state.mapId) : null),
    [enemyReady, state.enemies, state.mapId],
  );

  const allyCompleteCount = state.allies.filter(isSlotComplete).length;

  const battle = useMemo(
    () =>
      enemyReady && allyCompleteCount > 0
        ? simulateBattle(state.enemies, state.allies, state.mapId, {
            supplyBoost: state.supplyBoost,
            modulePct: state.modulePct,
          })
        : null,
    [enemyReady, allyCompleteCount, state.enemies, state.allies, state.mapId, state.supplyBoost, state.modulePct],
  );

  const updateEnemy = (idx, nextSlot) => {
    const enemies = state.enemies.map((s, i) => (i === idx ? nextSlot : s));
    persist({ ...state, enemies });
  };

  const updateAlly = (idx, nextSlot) => {
    const allies = state.allies.map((s, i) => (i === idx ? nextSlot : s));
    persist({ ...state, allies });
  };

  const applyPreset = (preset) => {
    const enemies = preset.slots.map((slot, i) => ({
      id: `enemy-${i + 1}`,
      label: `Musuh #${i + 1}`,
      ...slot,
    }));
    const recPlan = buildCounterRecommendations(enemies, preset.mapId);
    const allies = recPlan.recommendations.map((r, i) => ({
      id: `ally-${i + 1}`,
      label: `Tim #${i + 1}`,
      hull: r.hull,
      turret: r.turret,
      turretAugment: r.turretAugment,
      hullAugment: r.hullAugment,
      modules: r.modules,
      drone: r.drone,
      grenade: r.grenade,
    }));
    setSelectedCell(null);
    persist({ ...state, mapId: preset.mapId, enemies, allies });
  };

  const applyAllRecommendations = () => {
    if (!counterPlan) return;
    const allies = counterPlan.recommendations.map((r, i) => ({
      id: `ally-${i + 1}`,
      label: `Tim #${i + 1}`,
      hull: r.hull,
      turret: r.turret,
      turretAugment: r.turretAugment,
      hullAugment: r.hullAugment,
      modules: r.modules,
      drone: r.drone,
      grenade: r.grenade,
    }));
    persist({ ...state, allies });
  };

  const applySingleRecommendation = (idx) => {
    if (!counterPlan) return;
    const r = counterPlan.recommendations[idx];
    updateAlly(idx, {
      id: `ally-${idx + 1}`,
      label: `Tim #${idx + 1}`,
      hull: r.hull,
      turret: r.turret,
      turretAugment: r.turretAugment,
      hullAugment: r.hullAugment,
      modules: r.modules,
      drone: r.drone,
      grenade: r.grenade,
    });
  };

  const resetAll = () => {
    setSelectedCell(null);
    persist({
      mapId: "serpuhov",
      modulePct: 50,
      supplyBoost: true,
      enemies: Array.from({ length: TEAM_SIZE }, (_, i) => createEmptySlot(i, "enemy")),
      allies: Array.from({ length: TEAM_SIZE }, (_, i) => createEmptySlot(i, "ally")),
    });
  };

  const activeCellDetail =
    selectedCell && battle
      ? {
          ally: battle.allies[selectedCell.allyIdx],
          enemy: battle.enemies[selectedCell.enemyIdx],
          allyToEnemy: battle.allyVsEnemyMatrix[selectedCell.allyIdx]?.[selectedCell.enemyIdx],
          enemyToAlly: battle.enemyVsAllyMatrix[selectedCell.enemyIdx]?.[selectedCell.allyIdx],
        }
      : null;

  return (
    <section className="sim-shell" aria-label="Simulasi pertempuran 6 vs 6">
      {/* Control bar: Map, Module Level, Supply Boost, Presets */}
      <div className="sim-controls-panel">
        <div className="sim-controls-grid">
          <label className="sim-field sim-map-field">
            <span>Peta / Arena</span>
            <select
              value={state.mapId}
              onChange={(e) => persist({ ...state, mapId: e.target.value })}
            >
              {MAPS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.size} · {m.rangeLabel})
                </option>
              ))}
            </select>
          </label>

          <label className="sim-field">
            <span>Level Modul Perlindungan: <strong>{state.modulePct}%</strong></span>
            <input
              type="range"
              min="15"
              max="50"
              step="5"
              value={state.modulePct}
              onChange={(e) => persist({ ...state, modulePct: Number(e.target.value) })}
            />
          </label>

          <div className="sim-field">
            <span>Mode Supply Tempur</span>
            <button
              type="button"
              className={`sim-supply-toggle ${state.supplyBoost ? "is-on" : ""}`}
              onClick={() => persist({ ...state, supplyBoost: !state.supplyBoost })}
            >
              <Icon name="zap" size={16} />
              <span>{state.supplyBoost ? "Boosted Damage & Armor ON" : "Tanpa Supply (Dasar)"}</span>
            </button>
          </div>
        </div>

        <div className="sim-map-brief">
          <div className="sim-map-tags">
            <span>Ukuran: <strong>{map.size}</strong></span>
            <span>Jarak: <strong>{map.rangeLabel}</strong></span>
            <span>Cover: <strong>{map.cover}</strong></span>
            <span>Mode: <strong>{map.modes.join(", ")}</strong></span>
          </div>
          <p>{map.desc}</p>
          <div className="sim-range-mults">
            <span className={map.rangeMult["Melee Range"] >= 1.05 ? "is-good" : map.rangeMult["Melee Range"] < 0.9 ? "is-bad" : ""}>
              Melee {Math.round(map.rangeMult["Melee Range"] * 100)}%
            </span>
            <span className={map.rangeMult["Medium Range"] >= 1.05 ? "is-good" : map.rangeMult["Medium Range"] < 0.9 ? "is-bad" : ""}>
              Menengah {Math.round(map.rangeMult["Medium Range"] * 100)}%
            </span>
            <span className={map.rangeMult["Long Range"] >= 1.05 ? "is-good" : map.rangeMult["Long Range"] < 0.9 ? "is-bad" : ""}>
              Jarak Jauh {Math.round(map.rangeMult["Long Range"] * 100)}%
            </span>
          </div>
        </div>

        <div className="sim-preset-row">
          <span className="sim-preset-label">Preset Cepat Musuh:</span>
          {ENEMY_PRESETS.map((p) => (
            <button key={p.id} type="button" className="sim-preset-btn" onClick={() => applyPreset(p)}>
              {p.label}
            </button>
          ))}
          <button type="button" className="sim-preset-btn is-danger" onClick={resetAll}>
            Reset 6v6
          </button>
        </div>
      </div>

      {/* Step 1 Status Gate */}
      <div className={`sim-gate-banner ${enemyReady ? "is-unlocked" : "is-waiting"}`}>
        <div className="sim-gate-left">
          <span className="sim-gate-dot" />
          <div>
            <strong>
              {enemyReady
                ? "Tim Musuh Lengkap (6/6) — Rekomendasi Counter & Simulasi Aktif!"
                : `Langkah 1 Wajib: Lengkapi Kolom Tim Musuh Terlebih Dahulu (${analysis.filledCount}/6)`}
            </strong>
            <p>
              {enemyReady
                ? `Ancaman utama musuh: ${analysis.topTurrets.slice(0, 3).map(([t, c]) => `${t}×${c}`).join(", ")}. Klik "Terapkan Semua Rekomendasi" atau sesuaikan tiap slot tim secara manual.`
                : `Slot musuh yang belum memiliki Hull & Turret: ${missingEnemies.join(", ")}. Kolom Tim Sekutu akan terbuka otomatis setelah semua 6 musuh terisi.`}
            </p>
          </div>
        </div>
        <div className="sim-gate-progress" aria-label={`Progres pengisian musuh ${analysis.filledCount} dari 6`}>
          <div className="sim-progress-track">
            <div className="sim-progress-fill" style={{ width: `${(analysis.filledCount / TEAM_SIZE) * 100}%` }} />
          </div>
          <span>{analysis.filledCount}/6</span>
        </div>
      </div>

      {/* Threat Analysis Chips */}
      {analysis.filledCount > 0 && (
        <div className="sim-threat-strip">
          <span className="sim-threat-label">Analisis Musuh:</span>
          <span className="sim-chip">Melee: {analysis.rangeCounts["Melee Range"]}</span>
          <span className="sim-chip">Menengah: {analysis.rangeCounts["Medium Range"]}</span>
          <span className="sim-chip">Jauh: {analysis.rangeCounts["Long Range"]}</span>
          <span className="sim-chip">Hull Ringan/Sedang/Berat: {analysis.hullWeights.Light}/{analysis.hullWeights.Medium}/{analysis.hullWeights.Heavy}</span>
          {analysis.topStatuses.map(([st, count]) => (
            <span key={st} className="sim-chip is-status">Status {st} ×{count}</span>
          ))}
        </div>
      )}

      {/* Main Battle Result Dashboard */}
      {battle && (
        <section className="sim-results-panel" aria-label="Hasil potensi kerusakan 6 vs 6">
          <div className="sim-results-head">
            <div>
              <span className="sim-eyebrow">HASIL SIMULASI & POTENSI KERUSAKAN</span>
              <h2>{battle.verdict}</h2>
            </div>
            <div className="sim-win-pill">
              <strong>{battle.winChance}%</strong>
              <span>Peluang Tim Sekutu</span>
            </div>
          </div>

          <div className="sim-dominance-bar" aria-label="Perbandingan dominasi tim">
            <div className="sim-dom-ally" style={{ width: `${battle.winChance}%` }}>
              <span>SEKUTU {battle.winChance}%</span>
            </div>
            <div className="sim-dom-enemy" style={{ width: `${100 - battle.winChance}%` }}>
              <span>{100 - battle.winChance}% MUSUH</span>
            </div>
          </div>

          <div className="sim-kpi-grid">
            <div className="sim-kpi-card">
              <small>DPS Efektif Tim (Total)</small>
              <div className="sim-kpi-compare">
                <strong className="is-ally">{battle.allyTotalEffDps.toLocaleString("id-ID")}</strong>
                <span>vs</span>
                <strong className="is-enemy">{battle.enemyTotalEffDps.toLocaleString("id-ID")}</strong>
              </div>
              <p>Reduksi modul: Sekutu -{battle.enemyMitigationPct}% · Musuh -{battle.allyMitigationPct}%</p>
            </div>

            <div className="sim-kpi-card">
              <small>Potensi Kerusakan Burst (10 Detik)</small>
              <div className="sim-kpi-compare">
                <strong className="is-ally">{battle.allyBurst10s.toLocaleString("id-ID")}</strong>
                <span>vs</span>
                <strong className="is-enemy">{battle.enemyBurst10s.toLocaleString("id-ID")}</strong>
              </div>
              <p>Termasuk estimasi ledakan granat 6v6</p>
            </div>

            <div className="sim-kpi-card">
              <small>Total HP Efektif Tim</small>
              <div className="sim-kpi-compare">
                <strong className="is-ally">{battle.allyTotalHp.toLocaleString("id-ID")}</strong>
                <span>vs</span>
                <strong className="is-enemy">{battle.enemyTotalHp.toLocaleString("id-ID")}</strong>
              </div>
              <p>Dipengaruhi Hull, Augmen, Drone & Armor Supply</p>
            </div>

            <div className="sim-kpi-card">
              <small>Estimasi Sapu Bersih (Team TTK)</small>
              <div className="sim-kpi-compare">
                <strong className="is-ally">{battle.allyTeamTtk}s</strong>
                <span>vs</span>
                <strong className="is-enemy">{battle.enemyTeamTtk}s</strong>
              </div>
              <p>Semakin kecil detik, semakin cepat tim lawan hancur</p>
            </div>
          </div>

          {/* 6x6 Damage Matrix */}
          <div className="sim-matrix-wrap">
            <div className="sim-matrix-head">
              <h3>Matriks Potensi Kerusakan 6 × 6 (DPS Efektif Tim → Musuh)</h3>
              <small>Klik sel untuk detail 1v1. 🛡 = Modul turret · ✦ = Armadillo (crit) · ◆ = Spectrum (semua turret).</small>
            </div>
            <div className="sim-matrix-scroll">
              <table className="sim-matrix-table">
                <thead>
                  <tr>
                    <th>Sekutu \ Musuh</th>
                    {state.enemies.map((e, ei) => (
                      <th key={e.id}>
                        <span className="sim-th-badge is-enemy">M{ei + 1}</span>
                        <small>{e.turret || "-"}</small>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {state.allies.map((a, ai) => (
                    <tr key={a.id}>
                      <th>
                        <span className="sim-th-badge is-ally">T{ai + 1}</span>
                        <small>{a.turret || "-"}</small>
                      </th>
                      {state.enemies.map((e, ei) => {
                        const cell = battle.allyVsEnemyMatrix[ai]?.[ei];
                        const isSelected = selectedCell?.allyIdx === ai && selectedCell?.enemyIdx === ei;
                        const tone = !cell
                          ? ""
                          : cell.blocked
                            ? "is-blocked"
                            : cell.ttk <= 4
                              ? "is-strong"
                              : cell.ttk <= 6.5
                                ? "is-mid"
                                : "is-weak";
                        return (
                          <td key={`${ai}-${ei}`}>
                            {cell ? (
                              <button
                                type="button"
                                className={`sim-matrix-cell ${tone} ${isSelected ? "is-selected" : ""}`}
                                onClick={() => setSelectedCell({ allyIdx: ai, enemyIdx: ei })}
                              >
                                <strong>{cell.effDps.toLocaleString("id-ID")}</strong>
                                <small>{cell.ttk}s {cell.hasSpectrum ? "◆" : cell.blocked ? "🛡" : ""}{cell.hasArmadillo ? "✦" : ""}</small>
                              </button>
                            ) : (
                              <span className="sim-matrix-empty">—</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {activeCellDetail && activeCellDetail.ally && activeCellDetail.enemy && (
              <div className="sim-duel-detail">
                <div>
                  <strong>T{selectedCell.allyIdx + 1} ({activeCellDetail.ally.slot.hull} + {activeCellDetail.ally.slot.turret})</strong>
                  <p>
                    Memberi <strong>{activeCellDetail.allyToEnemy.effDps.toLocaleString("id-ID")} DPS</strong> ke M{selectedCell.enemyIdx + 1}
                    {" "}({activeCellDetail.allyToEnemy.label || "tanpa modul penahan"})
                    · TTK <strong>{activeCellDetail.allyToEnemy.ttk}s</strong>
                  </p>
                </div>
                <div>
                  <strong>M{selectedCell.enemyIdx + 1} ({activeCellDetail.enemy.slot.hull} + {activeCellDetail.enemy.slot.turret})</strong>
                  <p>
                    Membalas <strong>{activeCellDetail.enemyToAlly.effDps.toLocaleString("id-ID")} DPS</strong> ke T{selectedCell.allyIdx + 1}
                    {" "}({activeCellDetail.enemyToAlly.label || "tanpa modul penahan"})
                    · TTK <strong>{activeCellDetail.enemyToAlly.ttk}s</strong>
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Two-column 6v6 Board */}
      <div className="sim-board">
        {/* ENEMY COLUMN */}
        <section className="sim-team-col sim-col-enemy" aria-label="Kolom tim musuh">
          <div className="sim-col-header">
            <div>
              <span className="sim-col-eyebrow">LANGKAH 1 · WAJIB</span>
              <h2>Tim Musuh ({analysis.filledCount}/6)</h2>
            </div>
            {battle && (
              <span className="sim-col-total is-enemy">{battle.enemyTotalEffDps.toLocaleString("id-ID")} DPS</span>
            )}
          </div>
          <div className="sim-slots-stack">
            {state.enemies.map((slot, i) => (
              <TankSlotCard
                key={slot.id}
                slot={slot}
                side="enemy"
                index={i}
                map={map}
                supplyBoost={state.supplyBoost}
                modulePct={state.modulePct}
                onChange={(next) => updateEnemy(i, next)}
                locked={false}
                effectiveDps={battle?.enemyEffectiveDpsPerTank[i]}
              />
            ))}
          </div>
        </section>

        {/* ALLY COLUMN */}
        <section className={`sim-team-col sim-col-ally ${!enemyReady ? "is-gated" : ""}`} aria-label="Kolom tim sekutu dan rekomendasi counter">
          <div className="sim-col-header">
            <div>
              <span className="sim-col-eyebrow">LANGKAH 2 · COUNTER OTOMATIS</span>
              <h2>Tim Sekutu ({allyCompleteCount}/6)</h2>
            </div>
            <div className="sim-col-actions">
              {battle && (
                <span className="sim-col-total is-ally">{battle.allyTotalEffDps.toLocaleString("id-ID")} DPS</span>
              )}
              {enemyReady && (
                <button type="button" className="sim-apply-all-btn" onClick={applyAllRecommendations}>
                  <Icon name="sparkles" size={16} />
                  <span>Terapkan Semua Rekomendasi</span>
                </button>
              )}
            </div>
          </div>

          {!enemyReady && (
            <div className="sim-lock-overlay">
              <div className="sim-lock-card">
                <Icon name="shield" size={32} />
                <h3>Kolom Tim Terkunci</h3>
                <p>
                  Lengkapi seluruh <strong>6 slot Tim Musuh</strong> terlebih dahulu agar sistem dapat menganalisis komposisi lawan dan memunculkan rekomendasi counter serta potensi kerusakan yang akurat.
                </p>
                <span className="sim-lock-missing">Tersisa: {missingEnemies.join(", ")}</span>
              </div>
            </div>
          )}

          <div className="sim-slots-stack">
            {state.allies.map((slot, i) => (
              <TankSlotCard
                key={slot.id}
                slot={slot}
                side="ally"
                index={i}
                map={map}
                supplyBoost={state.supplyBoost}
                modulePct={state.modulePct}
                onChange={(next) => updateAlly(i, next)}
                recommendation={counterPlan?.recommendations[i]}
                onApplyRecommendation={() => applySingleRecommendation(i)}
                locked={!enemyReady}
                effectiveDps={battle?.allyEffectiveDpsPerTank[i]}
              />
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
