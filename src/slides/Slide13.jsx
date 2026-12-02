import React from "react";
import SlideLayout from "../components/SlideLayout";
import ChartContainer from "../components/ChartContainer";
import { correlations } from "../data/edaResults";

export const meta = {
  title: "Correlation & redundancy",
  seconds: 34,
  notes:
    "The ranked coefficients measure linear association with the binary target. The matrix also shows relationships among predictors. Read the strongest pairs and keep all features for the models. PCA later tests whether compression helps KNN.",
};

export default function Slide13() {
  return (
    <SlideLayout
      kicker="Exploratory data analysis · D / Correlation"
      title="Engagement measures carry overlapping information"
      takeaway="We retained the correlated predictors and tested whether PCA could compress their shared information."
    >
      <div className="two">
        <div>
          <h3>Numerical correlation matrix</h3>
          <ChartContainer
            name="correlations"
            label="Full numerical Pearson correlation heatmap"
            height={310}
          />
        </div>
        <div>
          <h3>Strongest correlations with churn</h3>
          <div className="corr-list">
            {correlations.slice(0, 7).map(([name, r]) => (
              <div key={name}>
                <span>{name.replaceAll("_", " ")}</span>
                <div className="corr-axis">
                  <i
                    style={{
                      background: +r > 0 ? "var(--coral)" : "var(--steel)",
                      left: +r > 0 ? "50%" : 50 - Math.abs(r) * 150 + "%",
                      width: Math.abs(r) * 150 + "%",
                    }}
                  />
                </div>
                <b>
                  {+r > 0 ? "+" : ""}
                  {r}
                </b>
              </div>
            ))}
          </div>
        </div>
      </div>
      <small>
        Session duration with pages +0.757, mobile usage +0.756, logins +0.703
        and abandonment −0.702. Pages with mobile usage +0.724.
      </small>
    </SlideLayout>
  );
}
