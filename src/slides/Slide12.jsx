import React from "react";
import SlideLayout from "../components/SlideLayout";
import MetricCard from "../components/MetricCard";
import { rates, counts } from "../data/edaResults";

export const meta = {
  title: "Combined customer friction",
  seconds: 42,
  notes:
    "Read the corners of the matrix. Service calls are grouped as zero through four, five through seven and eight or more. Abandonment is divided into thirds among customers with both measurements available. Contrast the overall churn rate of 28.90% with the high-high segment.",
};

export default function Slide12() {
  return (
    <SlideLayout
      kicker="Exploratory data analysis · C / Multivariate"
      title="Churn reaches 58.77% when both friction signals are high"
      takeaway="The joint pattern is descriptive. A controlled retention test would be needed to establish an intervention effect."
    >
      <div className="two wide-left">
        <div>
          <h3>Churn rate by cart abandonment level</h3>
          <table className="heat">
            <thead>
              <tr>
                {["Service calls", "Low", "Medium", "High"].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rates.map(([group, ...values], i) => (
                <tr key={group}>
                  <th>{group}</th>
                  {values.map((v, j) => (
                    <td
                      key={j}
                      style={{
                        background:
                          "hsl(12 76% " + (98 - Number(v) * 0.77) + "%)",
                      }}
                    >
                      <strong>{Number(v).toFixed(2)}%</strong>
                      <span>
                        n = {Number(counts[i][j + 1]).toLocaleString()}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="insight">
          <MetricCard
            value="49.61 pp"
            label="Gap between the highest- and lowest-risk groups"
          />
          <p>
            Overall churn was <b>28.90%</b>. Repeated support calls and high
            abandonment identify a segment worth testing for outreach.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}
