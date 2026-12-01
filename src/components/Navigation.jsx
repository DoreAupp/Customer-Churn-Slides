import React from "react";
import {
  Grid2X2,
  Presentation,
  Maximize,
  ArrowLeft,
  ArrowRight,
} from "deck-icons";
import { sections, sectionFor, slides } from "../data/slideConfig";
export function TopBar({ overview, presenter, fullscreen }) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark">
          <i />
          <i />
          <i />
        </span>
        Research Deck
        <span className="brand-divider" />{" "}
        <span className="brand-course">INS-605</span>
      </div>
      <div className="tools">
        <button onClick={overview} title="Slide overview (O)">
          <Grid2X2 size={16} />
          <span>Overview</span>
        </button>
        <button onClick={presenter} title="Presenter view (P)">
          <Presentation size={17} />
          <span>Presenter view</span>
        </button>
        <button
          className="screen"
          aria-label="Toggle fullscreen"
          title="Fullscreen (F)"
          onClick={fullscreen}
        >
          <Maximize size={17} />
        </button>
      </div>
    </header>
  );
}
export function SectionNav({ index, go }) {
  return (
    <nav className="sections" aria-label="Research sections">
      {sections.map((s, i) => (
        <button
          key={s.label}
          className={s === sectionFor(index) ? "active" : ""}
          onClick={() => go(s.start)}
          title={s.full}
        >
          <small>{String(i + 1).padStart(2, "0")}</small>
          {s.label}
        </button>
      ))}
    </nav>
  );
}
export default function Navigation({ index, go }) {
  return (
    <div className="controls">
      <div className="counter">
        <b>{String(index + 1).padStart(2, "0")}</b>
        <span>/ {String(slides.length).padStart(2, "0")}</span>
      </div>
      <div className="current-title">{slides[index].title}</div>
      <div className="arrows">
        <button
          aria-label="Previous slide"
          disabled={!index}
          onClick={() => go(index - 1)}
        >
          <ArrowLeft size={18} />
        </button>
        <button
          aria-label="Next slide"
          disabled={index === slides.length - 1}
          onClick={() => go(index + 1)}
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
