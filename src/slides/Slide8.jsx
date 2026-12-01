import React from "react";
import SlideLayout from "../components/SlideLayout";
import MetricCard from "../components/MetricCard";
import { intervals } from "../data/edaResults";
const features = [
  ["Cart_Abandonment_Rate", "Cart abandonment"],
  ["Customer_Service_Calls", "Service calls"],
  ["Email_Open_Rate", "Email open rate"],
  ["Login_Frequency", "Login frequency"],
  ["Session_Duration_Avg", "Session duration"],
  ["Mobile_App_Usage", "Mobile app usage"],
  ["Total_Purchases", "Total purchases"],
];

export const meta = {
  title: "Churn across numerical intervals",
  seconds: 30,
  notes:
    "For each feature, the notebook computes churn rates in quartile groups, excluding that feature’s missing values. Compare the minimum and maximum observed rates, which need not occur in the first and fourth quartiles. The highest abandonment quartile is especially distinct.",
};

export default function Slide8() {
  return (
    <SlideLayout
      kicker="Exploratory data analysis · B / Bivariate"
      title="Churn rates diverge across behavioral intervals"
      takeaway="Intervals reveal jumps and uneven patterns that a single linear correlation can obscure."
    >
      <div className="two wide-left">
        <div>
          <h3>Lowest and highest churn rates across quartiles</h3>
          <div className="dumbbell">
            {features.map(([key, label]) => {
              const values = intervals[key].map((r) => Number(r[3]));
              const lo = Math.min(...values),
                hi = Math.max(...values);
              return (
                <div className="dumb-row" key={key}>
                  <span>{label}</span>
                  <b>{lo.toFixed(2)}%</b>
                  <div className="dumb-axis">
                    <i
                      style={{
                        left: (lo / 60) * 100 + "%",
                        width: ((hi - lo) / 60) * 100 + "%",
                      }}
                    />
                  </div>
                  <b>{hi.toFixed(2)}%</b>
                </div>
              );
            })}
          </div>
          <div className="chart-key">
            Steelblue dot · lowest rate　 /　 Coral dot · highest rate
          </div>
        </div>
        <div className="insight">
          <MetricCard
            value="52.63%"
            label="Churn in the highest abandonment quartile"
          />
          <p>Customers in the lowest abandonment quartile churned at 18.57%.</p>
        </div>
      </div>
    </SlideLayout>
  );
}
