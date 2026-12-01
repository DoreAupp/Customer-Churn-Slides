import React from "react";
import SlideLayout from "../components/SlideLayout";
import MetricCard from "../components/MetricCard";
import DataTable from "../components/DataTable";

export const meta = {
  title: "Dataset overview",
  seconds: 26,
  notes:
    "Each record describes one customer. Lifetime_Value may incorporate information collected after a prediction would be made. Its exclusion is precautionary. Verify measurement windows before deployment.",
};

export default function Slide3() {
  return (
    <SlideLayout
      kicker="Data exploration and preparation · Dataset"
      title="One record per customer, 23 candidate predictors"
      takeaway="We excluded the target and Lifetime_Value. The latter was a precaution against possible leakage."
    >
      <div className="metrics">
        <MetricCard value="50,000" label="Original customer records" />
        <MetricCard value="25" label="Original variables" />
        <MetricCard value="19 + 4" label="Numerical + categorical predictors" />
      </div>
      <div className="two">
        <DataTable
          compact
          headers={["Predictor group", "Representative fields"]}
          rows={[
            ["Demographics", "Age, country, city"],
            ["Purchasing behavior", "Total purchases, order value"],
            ["Platform engagement", "Logins, session duration"],
            ["Customer service", "Service calls"],
            ["Financial & payment", "Credit balance, payment diversity"],
          ]}
        />
        <div>
          <h3>Binary classification target</h3>
          <p>
            <b>Churned</b> encodes 0 for no churn and 1 for churn.
          </p>
          <h3>Dataset source</h3>
          <p>
            eCommerce-dataset.csv
            <br />
            <small>srisyra02/ecommerce-customer-behavior-dataset</small>
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}
