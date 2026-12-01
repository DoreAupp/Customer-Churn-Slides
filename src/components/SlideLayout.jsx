import React, { useLayoutEffect, useRef, useState } from "react";
import SlideHeader from "./SlideHeader";

export default function SlideLayout({ kicker, title, children, takeaway }) {
  const available = useRef(null);
  const content = useRef(null);
  const [fit, setFit] = useState(1);
  useLayoutEffect(() => {
    function measure() {
      const natural = content.current.offsetHeight;
      if (natural)
        setFit(Math.min(1, available.current.clientHeight / natural));
    }
    const observer = new ResizeObserver(measure);
    observer.observe(available.current);
    observer.observe(content.current);
    measure();
    return () => observer.disconnect();
  }, []);
  return (
    <article className="slide content-slide">
      <SlideHeader kicker={kicker} title={title} />
      <div className="slide-body" ref={available}>
        <div
          className="body-flow"
          ref={content}
          style={{ transform: "translateY(-50%) scale(" + fit + ")" }}
        >
          {children}
        </div>
      </div>
      {takeaway && <aside className="takeaway">{takeaway}</aside>}
    </article>
  );
}
