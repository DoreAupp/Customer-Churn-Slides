import React from "react";
import SlideLayout from "../components/SlideLayout";
import MetricCard from "../components/MetricCard";
import DataTable from "../components/DataTable";
import ChartContainer from "../components/ChartContainer";
import { evaluation } from "../data/modelResults";

export const meta = {
  title: "Held-out evaluation",
  seconds: 43,
  notes:
    "Read the real confusion matrix. Of 2,871 churners, the tree found 2,218 and missed 653. Of 3,046 alerts, 2,218 were correct. The ROC curve summarizes ranking over thresholds; the confusion matrix describes the selected classifier’s predictions.",
};

export default function Slide20() {
  return (
    <SlideLayout
      kicker="Model evaluation · Held-out test"
      title="The tree found 77.26% of churners in the test set"
      takeaway="Recall: 77.26% of actual churners were flagged. Precision: 72.82% of flagged customers actually churned."
    >
      <div className="evaluation">
        <div>
          <MetricCard value="0.7497" label="Held-out F1 score" />
          <DataTable
            compact
            headers={["Metric", "Mean CV", "Test"]}
            rows={evaluation}
          />
        </div>
        <div>
          <h3>Confusion matrix</h3>
          <ChartContainer
            name="matrix"
            label="Test confusion matrix with true labels on rows and predicted labels on columns"
            height={278}
          />
        </div>
        <div>
          <h3>ROC curve</h3>
          <ChartContainer
            name="roc"
            label="Held-out ROC curve for the tuned decision tree"
            height={278}
          />
        </div>
      </div>
    </SlideLayout>
  );
}
