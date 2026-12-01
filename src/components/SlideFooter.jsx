import React from "react";
export default function SlideFooter({ number, total, section }) {
  return (
    <div className="slide-footer">
      <span>
        <b className="tiny-mark" />
        INS-605 <em>/</em> DATA ANALYSIS II
      </span>
      <span>
        {section}
        <em>/</em>
        {String(number).padStart(2, "0")} — {String(total).padStart(2, "0")}
      </span>
    </div>
  );
}
