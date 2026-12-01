import React, { useRef, useLayoutEffect, useState } from "react";
import { motion } from "deck-transition";
import { slides, sectionFor } from "../data/slideConfig";
import SlideFooter from "./SlideFooter";
export default function Stage({ index }) {
  const frame = useRef(null),
    [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const fit = () => setScale(frame.current.clientWidth / 1280);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);
  const Slide = slides[index].Component;
  return (
    <div className="stage" ref={frame}>
      <div className="canvas" style={{ transform: "scale(" + scale + ")" }}>
        <motion.div
          className="page"
          key={index}
          initial={{ opacity: 0.65 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18 }}
        >
          <Slide />
        </motion.div>
        <SlideFooter
          number={index + 1}
          total={slides.length}
          section={sectionFor(index).label}
        />
      </div>
    </div>
  );
}
