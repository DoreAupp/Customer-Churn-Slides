import React from "react";
import SlideLayout from "../components/SlideLayout";
import MetricCard from "../components/MetricCard";
import DataTable from "../components/DataTable";
import ChartContainer from "../components/ChartContainer";
import { evaluation } from "../data/modelResults";

export const meta = {
  title: "Held-out evaluation",
  seconds: 45,
  notes:
    "Held-out evaluation | 4:13–4:58\n\nOn the test set, the tree achieves eighty-five point zero nine percent accuracy, seventy-four point nine seven percent F1, and an ROC-AUC of zero point eight eight four eight. The confusion matrix shows that of two thousand eight hundred seventy-one actual churners, the model correctly identifies two thousand two hundred eighteen and misses six hundred fifty-three. Recall is therefore seventy-seven point two six percent. Precision is seventy-two point eight two percent, meaning roughly seven out of ten alerts are correct. The close cross-validation and test F1 values are encouraging, although they do not guarantee performance on future customers.",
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
