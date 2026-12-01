import React from "react";
import SlideLayout from "../components/SlideLayout";
import DataTable from "../components/DataTable";
import PipelineDiagram from "../components/PipelineDiagram";
import { models } from "../data/modelResults";

export const meta = {
  title: "Baseline & logistic regression",
  seconds: 35,
  notes:
    "The most-frequent dummy predicts no churn for everyone. It gets the majority class right but finds no churners. In logistic regression, balancing the classes raises the cost of missing churners and roughly doubles recall. Tuning C adds very little beyond balancing.",
};

export default function Slide15() {
  return (
    <SlideLayout
      kicker="Machine learning · B–C / Baseline and logistic regression"
      title="71.10% accuracy can hide zero churn detection"
      takeaway="Balancing roughly doubled logistic recall at a cost in accuracy. Tuning added only 0.0004 to F1."
    >
      <PipelineDiagram classifier="Dummy (most frequent) or Logistic Regression" />
      <div className="two">
        <DataTable
          compact
          headers={["Model", "Accuracy", "Recall", "F1"]}
          rows={[
            "Baseline",
            "Logistic Default",
            "Logistic Balanced",
            "Logistic Tuned",
          ].map((n) => {
            const r = models.find((m) => m[0] === n);
            return [n, r[1], r[3], r[4]];
          })}
        />
        <div>
          <h3>Mean churn recall</h3>
          <div className="bar-list">
            {[
              "Baseline",
              "Logistic Default",
              "Logistic Balanced",
              "Logistic Tuned",
            ].map((n) => {
              const r = models.find((m) => m[0] === n);
              return (
                <div key={n}>
                  <span>{n}</span>
                  <div>
                    <i style={{ width: r[3] * 100 + "%" }} />
                  </div>
                  <b>{r[3]}</b>
                </div>
              );
            })}
          </div>
          <p>Best fit: C = 0.1, balanced class weights.</p>
        </div>
      </div>
    </SlideLayout>
  );
}
