import React from "react";
import SlideLayout from "../components/SlideLayout";
import ChartContainer from "../components/ChartContainer";
import { correlations } from "../data/edaResults";

export const meta = {
  title: "Correlation & redundancy",
  seconds: 34,
  notes:
    "Correlation and redundancy | 0:00–0:34\n\nThank you. We next use Pearson correlation to examine linear relationships. Customer service calls and cart abandonment have the strongest positive numerical associations with churn, while engagement variables have negative associations. The matrix also shows overlap between predictors: session duration and pages per session have a correlation of zero point seven five seven, and session duration and mobile usage have a similar correlation. We retain these predictors rather than automatically removing them. Their redundancy motivates our later PCA experiment.",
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
