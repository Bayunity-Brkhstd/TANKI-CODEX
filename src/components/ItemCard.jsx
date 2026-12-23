import React from "react";
import { getFacts, imageUrl, itemDescription, labelClass } from "../lib/catalog.js";
import { Icon } from "./Sidebar.jsx";

export default function ItemCard({
  item,
  section,
  isSaved,
  isCompared,
  onOpen,
  onSave,
  onCompare,
}) {
  const facts = getFacts(section, item).slice(0, 2);
  const image = imageUrl(item);
  const description = itemDescription(section, item);
  const typeLabel =
    section === "augments"
      ? `${labelClass(item.category)} · ${labelClass(item.type)}`
      : section === "turrets"
        ? labelClass(item.rangeClass)
        : section === "hulls"
          ? labelClass(item.weightClass)
          : section === "drones"
            ? labelClass(item.category)
            : section === "skins"
              ? `${labelClass(item.equipType)} · ${item.series}`
              : section === "overdrives"
                ? `${item.hull} · OVERDRIVE`
                : section === "modules"
                  ? `PERLINDUNGAN · ${item.rank}`
                  : "SUPPLY GRANAT";
  const title =
    section === "overdrives"
      ? `${item.hull} · ${item.name}`
      : section === "modules"
        ? item.name
        : item.name;

  return (
    <article className={`item-card item-card-${section}`}>
      <button className="card-open" type="button" onClick={() => onOpen(item)} aria-label={`Buka detail ${title}`}>
        <div className="card-media">
          <span className="media-fallback"><Icon name="crosshair" size={30} /></span>
          {image ? (
            <img src={image} alt="" loading="lazy" decoding="async" onError={(event) => { event.currentTarget.style.display = "none"; }} />
          ) : null}
          <span className="card-index">{section === "augments" ? item.category.slice(0, 2).toUpperCase() : typeLabel.slice(0, 2).toUpperCase()}</span>
          {section === "augments" && item.statuses.length > 0 && (
            <span className="effect-badge">{item.statuses.map(labelClass).join(" · ")}</span>
          )}
        </div>
        <div className="card-main">
          <div className="card-kicker">{typeLabel}</div>
          <h2>{title}</h2>
          {description && <p className="card-description">{description}</p>}
        </div>
      </button>

      {facts.length > 0 && (
        <div className="card-facts">
          {facts.map((fact, index) => (
            <div className={`fact-row fact-${fact.tone}`} key={`${fact.label}-${index}`}>
              <span>{fact.label}</span>
              <strong>{fact.value}</strong>
            </div>
          ))}
        </div>
      )}

      <div className="card-actions">
        {section === "augments" && (
          <>
            <button type="button" className={`quiet-action ${isCompared ? "selected" : ""}`} onClick={() => onCompare(item)} aria-pressed={isCompared}>
              <Icon name="scale" size={16} />{isCompared ? "Dibandingkan" : "Bandingkan"}
            </button>
            <button type="button" className={`icon-action ${isSaved ? "selected" : ""}`} onClick={() => onSave(item)} aria-label={isSaved ? "Hapus dari tersimpan" : "Simpan augmen"} aria-pressed={isSaved}>
              <Icon name="bookmark" size={17} />
            </button>
          </>
        )}
        {section !== "augments" && <span className="card-data-source">DATA WIKI</span>}
        <button type="button" className="open-detail" onClick={() => onOpen(item)}>Detail <span aria-hidden="true">↗</span></button>
      </div>
    </article>
  );
}
