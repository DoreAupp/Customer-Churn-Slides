import React from "react";
export default function DataTable({ headers, rows, compact = false }) {
  return (
    <table className={"data-table " + (compact ? "compact" : "")}>
      <thead>
        <tr>
          {headers.map((h) => (
            <th scope="col" key={h}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...vals], i) => (
          <tr key={i}>
            <th scope="row">{name}</th>
            {vals.map((v, j) => (
              <td key={j}>{v}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
