import React from "react";
export default function MetricCard({ value, label, detail }) {
  return (
    <div className="metric">
      <strong>{value}</strong>
      <b>{label}</b>
      {detail && <p>{detail}</p>}
    </div>
  );
}
