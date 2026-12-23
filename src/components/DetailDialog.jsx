import React, { useEffect, useRef, useState } from "react";
import { COPY, getFacts, imageUrl, itemDescription, labelClass, translateStat } from "../lib/catalog.js";
import { loadEquipmentArchive } from "../lib/archiveDocuments.js";
import { Icon } from "./Sidebar.jsx";

function ArchivedCharacteristics({ section, itemName }) {
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState("idle");
  const [archive, setArchive] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!expanded || status !== "idle") return undefined;
    let active = true;
    setStatus("loading");
    loadEquipmentArchive(section, itemName)
      .then((result) => {
        if (!active) return;
        setArchive(result);
        setStatus(result ? "loaded" : "missing");
      })
      .catch((reason) => {
        if (!active) return;
        setError(reason instanceof Error ? reason.message : "Dokumen arsip gagal dibaca.");
        setStatus("error");
      });
    return () => {
      active = false;
    };
  }, [expanded, itemName, section]);

  return (
    <details className="archive-characteristics" onToggle={(event) => event.currentTarget.open && setExpanded(true)}>
      <summary>Statistik lengkap dari arsip <span>BUKA TABEL</span></summary>
      {status === "loading" && <p className="archive-message" role="status">Memuat statistik arsip…</p>}
      {status === "error" && <p className="archive-message archive-error" role="alert">{error}</p>}
      {status === "missing" && <p className="archive-message">Dokumen statistik untuk item ini belum tersedia di arsip lokal.</p>}
      {status === "loaded" && archive?.rows.length > 0 && (
        <>
          <div className="table-scroll archive-table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Parameter</th>
                  {(archive.columns.length === archive.rows[0].values.length
                    ? archive.columns
                    : archive.rows[0].values.map((_, index) => `Nilai ${index + 1}`)
                  ).map((column, index) => <th scope="col" key={`${column}-${index}`}>{column}</th>)}
                </tr>
              </thead>
              <tbody>
                {archive.rows.map((row, rowIndex) => (
                  <tr key={`${row.label}-${rowIndex}`}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((value, index) => <td key={`${row.label}-${index}`}>{value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="archive-message">Angka disarikan dari tabel karakteristik arsip Wiki. Buka tautan Wiki untuk konteks dan pembaruan terbaru.</p>
        </>
      )}
      {status === "loaded" && archive?.rows.length === 0 && (
        <p className="archive-message">Tabel karakteristik terstruktur tidak ditemukan pada dokumen arsip ini. Gunakan tautan Wiki untuk melihat sumber.</p>
      )}
    </details>
  );
}

export default function DetailDialog({ item, section, onClose, isSaved, isCompared, onSave, onCompare }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!item) return undefined;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  const image = imageUrl(item);
  const description = itemDescription(section, item);
  const facts = section === "augments" ? [] : getFacts(section, item);
  const title = section === "overdrives" ? `${item.hull} · ${item.name}` : item.name;
  const wikiUrl = item.wikiUrl;
  const extraLines = section === "hulls" ? item.details : section === "overdrives" ? [...item.behavior, ...item.additional] : [];
  const sectionName = COPY[section]?.title || ({ drones: "Drone", modules: "Modul", grenades: "Granat", skins: "Skin" })[section] || section;

  return (
    <div className="dialog-scrim" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <div className="dialog-top">
          <div className="dialog-image">
            <Icon name="crosshair" size={30} />
            {image && <img src={image} alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} />}
          </div>
          <div className="dialog-heading">
            <p className="eyebrow">{sectionName.toUpperCase()} / DETAIL PERLENGKAPAN</p>
            <h2 id="dialog-title">{title}</h2>
            <p>{item.category ? labelClass(item.category) : item.rangeClass ? labelClass(item.rangeClass) : item.weightClass ? labelClass(item.weightClass) : item.series || item.rank || item.hull || "Tanki Online"}</p>
          </div>
          <button ref={closeRef} type="button" className="dialog-close" onClick={onClose} aria-label="Tutup detail">
            <Icon name="close" size={18} />
          </button>
        </div>

        {description && <p className="dialog-description">{description}</p>}
        {facts.length > 0 && (
          <div className="dialog-facts">
            {facts.map((fact, index) => (
              <div className={`dialog-fact fact-${fact.tone}`} key={`${fact.label}-${index}`}>
                <span>{fact.label}</span>
                <p>{fact.value}</p>
              </div>
            ))}
          </div>
        )}
        {section === "augments" && (
          <div className="dialog-facts">
            {item.advantages.length > 0 && (
              <div className="dialog-fact fact-good">
                <span>KELEBIHAN</span>
                <ul>{item.advantages.map((value) => <li key={value}>{translateStat(value)}</li>)}</ul>
              </div>
            )}
            {item.disadvantages.length > 0 && (
              <div className="dialog-fact fact-bad">
                <span>KEKURANGAN</span>
                <ul>{item.disadvantages.map((value) => <li key={value}>{translateStat(value)}</li>)}</ul>
              </div>
            )}
          </div>
        )}
        {extraLines.length > 0 && (
          <div className="dialog-extra">
            <h3>{section === "hulls" ? "Informasi hull" : "Interaksi & catatan"}</h3>
            {extraLines.map((value) => <p key={value}>{section === "overdrives" ? translateStat(value) : value}</p>)}
          </div>
        )}
        {section === "overdrives" && item.specs?.length > 0 && (
          <div className="dialog-extra">
            <h3>Spesifikasi Overdrive</h3>
            <ul>{item.specs.map((value) => <li key={value}>{translateStat(value)}</li>)}</ul>
          </div>
        )}
        {(section === "hulls" || section === "turrets") && (
          <ArchivedCharacteristics key={`${section}-${item.name}`} section={section} itemName={item.name} />
        )}

        <div className="dialog-actions">
          {section === "augments" && (
            <>
              <button type="button" className="button-primary" onClick={() => onSave(item)}>
                <Icon name="bookmark" size={17} />{isSaved ? "Tersimpan" : "Simpan augmen"}
              </button>
              <button type="button" className="button-secondary" onClick={() => onCompare(item)}>
                <Icon name="scale" size={17} />{isCompared ? "Hapus perbandingan" : "Bandingkan"}
              </button>
            </>
          )}
          {wikiUrl && <a className="button-secondary" href={wikiUrl} target="_blank" rel="noreferrer">Buka Wiki <span aria-hidden="true">↗</span></a>}
          <button type="button" className="dialog-done" onClick={onClose}>Tutup</button>
        </div>
      </section>
    </div>
  );
}
