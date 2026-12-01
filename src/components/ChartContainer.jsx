import React, { useRef, useEffect } from "react";
const charts = import.meta.glob("../assets/charts/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});
export default function ChartContainer({ name, label, height = 285 }) {
  const dialog = useRef(null);
  const url = charts["../assets/charts/" + name + ".png"];
  return (
    <figure className="chart">
      <button
        type="button"
        title={"Enlarge " + label}
        onClick={() => dialog.current.showModal()}
      >
        <img src={url} alt={label} style={{ height }} />
      </button>
      <dialog
        ref={dialog}
        className="figure-dialog"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button autoFocus onClick={() => dialog.current.close()}>
          Close figure ×
        </button>
        <img src={url} alt={label} />
      </dialog>
    </figure>
  );
}
let plotlyPromise;
function loadPlotly() {
  if (!plotlyPromise)
    plotlyPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = import.meta.env.BASE_URL + "vendor/plotly.min.js";
      script.onload = () => resolve(window.Plotly);
      script.onerror = reject;
      document.head.appendChild(script);
    });
  return plotlyPromise;
}
export function Plot({ traces, layout = {}, label, height = 325 }) {
  const ref = useRef(null);
  useEffect(() => {
    let active = true;
    const el = ref.current;
    let lib;
    loadPlotly().then((p) => {
      if (!active) return;
      lib = p;
      p.react(
        el,
        traces,
        {
          width: el.clientWidth,
          height,
          margin: { l: 165, r: 55, t: 12, b: 40 },
          font: {
            family: "Inter, Arial, sans-serif",
            size: 15,
            color: "#243950",
          },
          paper_bgcolor: "transparent",
          plot_bgcolor: "transparent",
          showlegend: false,
          ...layout,
        },
        { displayModeBar: false, scrollZoom: false, staticPlot: false },
      );
    });
    return () => {
      active = false;
      lib?.purge(el);
    };
  }, [traces, layout, height]);
  return (
    <div
      role="img"
      aria-label={label}
      ref={ref}
      style={{ width: "100%", height }}
    />
  );
}
