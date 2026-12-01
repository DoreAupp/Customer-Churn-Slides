import React from "react";
export default function ProgressBar({ index, total }) {
  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-label="Presentation progress"
      aria-valuenow={index + 1}
      aria-valuemin={0}
      aria-valuemax={total}
    >
      <div style={{ width: ((index + 1) / total) * 100 + "%" }} />
    </div>
  );
}
