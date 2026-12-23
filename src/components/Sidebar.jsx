import React from "react";
import { NAV_ITEMS } from "../lib/catalog.js";

const ICONS = {
  sparkles: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" /></>,
  crosshair: <><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3" /></>,
  shield: <><path d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  zap: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />,
  orbit: <><circle cx="12" cy="12" r="2" /><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-35 12 12)" /><circle cx="19" cy="7" r="1" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="m21 15-5-5L5 20" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z" /><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20M8 7h8" /></>,
  scale: <><path d="M12 3v18m-7 0h14M5 7h14M7 7l-3 6h6L7 7Zm10 0-3 6h6l-3-6Z" /></>,
  bookmark: <><path d="M6 4h12v17l-6-4-6 4V4Z" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></>,
  close: <path d="m6 6 12 12M18 6 6 18" />,
};

export function Icon({ name, size = 20, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[name] || ICONS.sparkles}
    </svg>
  );
}

export default function Sidebar({ active, onNavigate, savedCount, compareCount }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
      <aside className="sidebar">
        <a className="brand" href="#main-content" onClick={() => onNavigate("augments")}>
          <span className="brand-mark"><Icon name="crosshair" size={22} /></span>
          <span className="brand-copy">
            <strong>TANKI<span>CODEX</span></strong>
            <small>ARSIP PERLENGKAPAN</small>
          </span>
        </a>

        <div className="sidebar-label">ENSIKLOPEDIA</div>
        <nav className="side-nav side-nav-catalog" aria-label="Navigasi katalog">
          {NAV_ITEMS.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`nav-item ${active === item.id ? "is-active" : ""}`}
              aria-current={active === item.id ? "page" : undefined}
              onClick={() => onNavigate(item.id)}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.id === "augments" && <span className="nav-count">336</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-label sidebar-label-tools">ALAT BANTU</div>
        <nav className="side-nav side-nav-tools" aria-label="Alat bantu">
          <button
            type="button"
            className={`nav-item ${active === "simulator" ? "is-active" : ""}`}
            aria-current={active === "simulator" ? "page" : undefined}
            onClick={() => onNavigate("simulator")}
          >
            <Icon name="crosshair" size={19} /><span>Simulasi 6v6</span>
            <span className="nav-count nav-count-hot">BARU</span>
          </button>
          <button type="button" className={`nav-item ${active === "guide" ? "is-active" : ""}`} onClick={() => onNavigate("guide")}>
            <Icon name="book" size={19} /><span>Panduan</span>
          </button>
          <button type="button" className={`nav-item ${active === "compare" ? "is-active" : ""}`} onClick={() => onNavigate("compare")}>
            <Icon name="scale" size={19} /><span>Perbandingan</span>
            {compareCount > 0 && <span className="nav-count">{compareCount}</span>}
          </button>
          <button type="button" className={`nav-item ${active === "saved" ? "is-active" : ""}`} onClick={() => onNavigate("saved")}>
            <Icon name="bookmark" size={19} /><span>Tersimpan</span>
            {savedCount > 0 && <span className="nav-count">{savedCount}</span>}
          </button>
        </nav>

        <div className="sidebar-bottom">
          <span className="status-dot" />
          <span>Basis data Tanki Online Wiki</span>
        </div>
      </aside>
    </>
  );
}
