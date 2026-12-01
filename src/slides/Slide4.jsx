import React from "react";
import SlideLayout from "../components/SlideLayout";
import { missing } from "../data/datasetSummary";

export const meta = {
  title: "Data quality & cleaning",
  seconds: 32,
  notes:
    "Check missingness in the raw predictors. Percentage rules apply to cart abandonment and discount usage. Exclude nonmissing ages outside 13–100. The filter sequence removes 326 rows. Keep missing predictors for fold-fitted imputation.",
};

export default function Slide4() {
  return (
    <SlideLayout
      kicker="Data exploration and preparation · Cleaning"
      title="Validity checks removed 326 customer records"
      takeaway="Missing predictor values remain available for imputation within the modeling pipeline."
    >
      <div className="two wide-left">
        <div>
          <h3>
            Missing predictor values <small>· original records</small>
          </h3>
          <div className="missing">
            {missing.map(([name, count, p]) => (
              <div key={name}>
                <span>{name.replaceAll("_", " ")}</span>
                <i style={{ width: (100 * Number(p)) / 12 + "%" }} />
                <b>{p}%</b>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3>Cleaning sequence</h3>
          <ol className="flow-list">
            {[
              ["50,000", "Original records"],
              ["49,960", "Removed 40 negative purchase counts"],
              ["49,723", "Removed 237 invalid percentages"],
              ["49,674", "Removed 49 questionable ages"],
            ].map(([v, l]) => (
              <li key={v}>
                <b>{v}</b>
                <span>{l}</span>
              </li>
            ))}
          </ol>
          <p>No exact duplicates or invalid or missing target labels.</p>
        </div>
      </div>
    </SlideLayout>
  );
}
