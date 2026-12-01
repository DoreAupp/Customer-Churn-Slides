import React from "react";
import SlideLayout from "../components/SlideLayout";
import DataTable from "../components/DataTable";
import PipelineDiagram from "../components/PipelineDiagram";
import ChartContainer from "../components/ChartContainer";
import { models } from "../data/modelResults";

export const meta = {
  title: "PCA + KNN",
  seconds: 34,
  notes:
    "The dense-encoded PCA pipeline tested variance targets of 80, 90, 95 and 99 percent alongside the KNN settings. The selected 80 percent target retained 15 components and 80.93 percent variance. Accuracy and AUC remain higher for tuned KNN without PCA.",
};

export default function Slide18() {
  return (
    <SlideLayout
      kicker="Machine learning · F / Principal component analysis"
      title="15 components retain 80.93% of the variance"
      takeaway="PCA improved KNN recall and F1. Tuned KNN without PCA kept higher accuracy and ROC-AUC."
    >
      <PipelineDiagram pca classifier="KNN classifier" />
      <div className="two">
        <div>
          <ChartContainer
            name="variance"
            label="Cumulative explained variance across 15 retained principal components"
            height={243}
          />
        </div>
        <div>
          <DataTable
            compact
            headers={["Configuration", "Recall", "CV F1"]}
            rows={[
              "kNN Default",
              "kNN Tuned",
              "PCA + kNN (90%)",
              "PCA + kNN Tuned",
            ].map((n) => {
              const r = models.find((m) => m[0] === n);
              return [n, r[3], r[4]];
            })}
          />
          <p>
            74 → 15 dimensions (79.73% reduction). Best: 80% variance target, k
            = 5, distance weights.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}
