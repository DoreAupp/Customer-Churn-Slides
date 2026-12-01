import React from "react";
import SlideLayout from "../components/SlideLayout";

export const meta = {
  title: "Target distribution & study design",
  seconds: 29,
  notes:
    "Only about three in ten customers churn. This creates a misleading accuracy benchmark. Stress that the exploratory analysis covers all cleaned customers, followed by a stratified split and fold-specific preprocessing.",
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
