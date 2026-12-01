import React, { useEffect, useRef } from "react";
import { sections, slides } from "../data/slideConfig";
export default function Overview({ index, go, close }) {
  const dialog = useRef(null);
  useEffect(() => {
    dialog.current.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      onCancel={close}
      className="overview"
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div className="overview-inner">
        <header>
          <div>
            <div className="eyebrow">Presentation navigation</div>
            <h2>Slide overview</h2>
          </div>
          <button onClick={close} aria-label="Close overview">
            ×
          </button>
        </header>
        <div className="overview-list">
          {sections.map((s, i) => (
            <section key={s.label}>
              <h3>{s.full}</h3>
              {slides.slice(s.start, sections[i + 1]?.start).map((slide, j) => (
                <button
                  key={slide.title}
                  aria-current={index === s.start + j ? "page" : undefined}
                  onClick={() => go(s.start + j)}
                >
                  <span>{String(s.start + j + 1).padStart(2, "0")}</span>
                  {slide.title}
                </button>
              ))}
            </section>
          ))}
        </div>
      </div>
    </dialog>
  );
}
