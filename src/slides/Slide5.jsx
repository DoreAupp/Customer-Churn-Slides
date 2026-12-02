import React from "react";
import SlideLayout from "../components/SlideLayout";

export const meta = {
  title: "Target distribution & study design",
  seconds: 29,
  notes:
    "The split\nHook: 7 stay, 3 leave.\n\nIn our data, about 7 out of 10 customers stayed, and about 3 out of 10 churned. This matters because a lazy model that always says 'no churn' would be right 71% of the time, but it would catch zero churners. So we don't judge models by accuracy alone. Our plan is simple: clean the data, explore it, then split it and build models.",
};

export default function Slide5() {
  return (
    <SlideLayout
      kicker="Data exploration and preparation · Methodology"
      title="Churn affects nearly three in ten customers"
      takeaway="Descriptive EDA used the entire cleaned dataset before the train-test split."
    >
      <div className="distribution">
        <div>
          <strong>71.1%</strong>
          <span>No churn · 35,320</span>
        </div>
        <div>
          <strong>28.9%</strong>
          <span>Churn · 14,354</span>
        </div>
      </div>
      <div className="stacked">
        <i />
        <i />
      </div>
      <h3>Research sequence</h3>
      <div className="workflow">
        <div>
          <small>PREPARE</small>
          <p>Load data → Clean records</p>
        </div>
        <div>
          <small>EXPLORE ALL 49,674 CUSTOMERS</small>
          <p>Univariate → Bivariate → Multivariate → Correlation</p>
        </div>
        <div>
          <small>MODEL AND EVALUATE</small>
          <p>
            Train-test split → Preprocessing → Model development → Evaluation
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}
