import React, { useEffect, useState, useRef, useCallback } from "react";
import { slides } from "./data/slideConfig";
import Navigation, { TopBar, SectionNav } from "./components/Navigation";
import ProgressBar from "./components/ProgressBar";
import PresenterView from "./components/PresenterView";
import Overview from "./components/Overview";
import Stage from "./components/Stage";

const clamp = (n) => Math.max(0, Math.min(slides.length - 1, n));
function hashIndex() {
  return clamp(
    Number(location.hash.match(/^#(?:slide-)?(\d+)$/)?.[1] ?? 1) - 1,
  );
}
export default function App() {
  const [index, setIndex] = useState(hashIndex),
    [mode, setMode] = useState("slides");
  const [full, setFull] = useState(false),
    [quiet, setQuiet] = useState(false),
    [message, setMessage] = useState("");
  const [started, setStarted] = useState(null),
    [elapsed, setElapsed] = useState(0);
  const touch = useRef(null);
  const go = useCallback((n) => {
    const next = clamp(n);
    if (hashIndex() !== next) location.hash = "slide-" + (next + 1);
    setIndex(next);
    setMode((m) => (m === "overview" ? "slides" : m));
  }, []);
  const present = useCallback(() => {
    setStarted((t) => t ?? Date.now());
    setMode((m) => (m === "presenter" ? "slides" : "presenter"));
  }, []);
  const fullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setMessage(
        "Fullscreen is unavailable in this browser. Open the deck in a standalone tab.",
      );
    }
  }, []);
  useEffect(() => {
    if (started === null) return;
    const tick = () => setElapsed(Math.floor((Date.now() - started) / 1000));
    tick();
    const timer = setInterval(tick, 500);
    return () => clearInterval(timer);
  }, [started]);
  useEffect(() => {
    const sync = () => setIndex(hashIndex());
    const change = () => setFull(!!document.fullscreenElement);
    window.addEventListener("hashchange", sync);
    document.addEventListener("fullscreenchange", change);
    return () => {
      window.removeEventListener("hashchange", sync);
      document.removeEventListener("fullscreenchange", change);
    };
  }, []);
  useEffect(() => {
    if (!full) {
      setQuiet(false);
      return;
    }
    let timer;
    const wake = () => {
      setQuiet(false);
      clearTimeout(timer);
      timer = setTimeout(() => setQuiet(true), 2300);
    };
    wake();
    window.addEventListener("pointermove", wake);
    window.addEventListener("pointerdown", wake);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("pointerdown", wake);
    };
  }, [full]);
  useEffect(() => {
    function key(e) {
      if (
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        document.querySelector("dialog[open]")
      )
        return;
      if (e.key === "Escape") {
        setMode("slides");
        return;
      }
      if (
        e.key === "ArrowRight" ||
        (e.key === " " && !e.target.closest?.("button,a,input"))
      ) {
        e.preventDefault();
        go(index + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(index - 1);
      } else if (e.key === "Home" || e.key === "End") {
        e.preventDefault();
        go(e.key === "Home" ? 0 : slides.length - 1);
      } else if (e.key.toLowerCase() === "o") setMode("overview");
      else if (e.key.toLowerCase() === "p") present();
      else if (e.key.toLowerCase() === "f") fullscreen();
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [index, go, present, fullscreen]);
  useEffect(() => {
    document.title = slides[index].title + " · Customer Churn Research Deck";
  }, [index]);
  return (
    <div className={"app " + (full ? "full " : "") + (quiet ? "quiet" : "")}>
      <TopBar
        overview={() => setMode("overview")}
        presenter={present}
        fullscreen={fullscreen}
      />
      <main
        className={"workspace " + (mode === "presenter" ? "presenting" : "")}
      >
        <SectionNav index={index} go={go} />
        {mode === "presenter" ? (
          <PresenterView
            index={index}
            elapsed={elapsed}
            close={() => setMode("slides")}
            reset={() => setStarted(Date.now())}
          />
        ) : (
          <div
            className="paper"
            onTouchStart={(e) => {
              const p = e.touches[0];
              touch.current = [p.clientX, p.clientY];
            }}
            onTouchEnd={(e) => {
              if (!touch.current || document.querySelector("dialog[open]"))
                return;
              const p = e.changedTouches[0],
                dx = p.clientX - touch.current[0],
                dy = p.clientY - touch.current[1];
              if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4)
                go(index + (dx < 0 ? 1 : -1));
              touch.current = null;
            }}
          >
            <Stage index={index} />
            <ProgressBar index={index} total={slides.length} />
          </div>
        )}
        <Navigation index={index} go={go} />
      </main>
      {mode === "overview" && (
        <Overview index={index} go={go} close={() => setMode("slides")} />
      )}
      {message && (
        <div className="status" role="status">
          {message}
          <button onClick={() => setMessage("")}>Dismiss</button>
        </div>
      )}
    </div>
  );
}
