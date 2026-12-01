import React from "react";
import Stage from "./Stage";
import { slides } from "../data/slideConfig";
export default function PresenterView({ index, elapsed, close, reset }) {
  const slide = slides[index];
  return (
    <section className="presenter">
      <header>
        <h2>Presenter view</h2>
        <button onClick={close}>Return to slides ×</button>
      </header>
      <div className="presenter-grid">
        <div>
          <h3>Current slide</h3>
          <Stage index={index} />
        </div>
        <div>
          <h3>Up next</h3>
          {index < slides.length - 1 ? (
            <Stage index={index + 1} />
          ) : (
            <p>End of presentation</p>
          )}
        </div>
      </div>
      <div className="notes">
        <div>
          <h3>Speaker notes · {slide.seconds}s</h3>
          <p>{slide.notes}</p>
        </div>
        <div>
          <h3>Elapsed time</h3>
          <strong>
            {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")}
          </strong>
          <button onClick={reset}>Reset timer</button>
        </div>
      </div>
    </section>
  );
}
