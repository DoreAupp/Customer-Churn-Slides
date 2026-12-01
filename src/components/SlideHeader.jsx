import React from "react";
export default function SlideHeader({ kicker, title }) {
  return (
    <header className="slide-heading">
      <div className="eyebrow">
        <i />
        {kicker}
      </div>
      <h2>{title}</h2>
    </header>
  );
}
