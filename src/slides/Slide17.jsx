import React from "react";
import SlideLayout from "../components/SlideLayout";
import MetricCard from "../components/MetricCard";
import DataTable from "../components/DataTable";
import PipelineDiagram from "../components/PipelineDiagram";

export const meta = {
  title: "Decision tree",
  seconds: 36,
  notes:
    "Decision tree | 2:30–3:06\n\nA decision tree classifies customers by repeatedly splitting features at thresholds. It can represent nonlinear patterns and combinations of behaviors. We tune maximum depth, minimum leaf size and class weights. The selected tree has maximum depth ten, at least twenty samples per leaf, and balanced class weights. These restrictions help control complexity. Mean cross-validation F1 increases from zero point six eight two seven to zero point seven four four. Nonlinear patterns may explain its stronger performance, but we have not analyzed individual learned splits here.",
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
