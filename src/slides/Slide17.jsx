import React from "react";
import SlideLayout from "../components/SlideLayout";
import MetricCard from "../components/MetricCard";
import DataTable from "../components/DataTable";
import PipelineDiagram from "../components/PipelineDiagram";

export const meta = {
  title: "Decision tree",
  seconds: 30,
  notes:
    "A tree partitions the feature space by thresholds. Depth and leaf-size restrictions can control overfitting, while balanced class weights account for minority churn. Report the observed gain without attributing it to any undocumented learned split.",
};

export default function Slide17() {
  return (
    <SlideLayout
      kicker="Machine learning · E / Decision tree"
      title="Tuning the tree raised mean F1 by 0.0613"
      takeaway="Threshold-based decisions can represent nonlinear combinations of behaviors, a plausible reason for the tree’s stronger performance."
    >
      <PipelineDiagram classifier="Decision Tree classifier" />
      <div className="two">
        <div className="metric-pair">
          <MetricCard value="0.6827" label="Default CV F1" />
          <span>→</span>
          <MetricCard value="0.7440" label="Tuned CV F1" />
        </div>
        <div>
          <h3>Selected settings</h3>
          <DataTable
            compact
            headers={["Parameter", "Best value"]}
            rows={[
              ["Maximum depth", "10"],
              ["Minimum samples per leaf", "20"],
              ["Class weights", "Balanced"],
            ]}
          />
        </div>
      </div>
      <p>
        Grid search tested depths 3, 5, 10 and unlimited, leaf sizes 5, 20 and
        50, and two class-weight settings.
      </p>
    </SlideLayout>
  );
}
