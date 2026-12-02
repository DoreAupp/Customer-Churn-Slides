import React from "react";
import SlideLayout from "../components/SlideLayout";
import DataTable from "../components/DataTable";
import PipelineDiagram from "../components/PipelineDiagram";
import ChartContainer from "../components/ChartContainer";
import { models } from "../data/modelResults";

export const meta = {
  title: "PCA + KNN",
  seconds: 39,
  notes:
    "PCA and KNN | 3:06–3:45\n\nPCA transforms correlated features into a smaller set of principal components. After preprocessing, we have seventy-four transformed features. Our selected PCA configuration reduces these to fifteen components while retaining eighty point nine three percent of the variance. That is almost eighty percent fewer dimensions. With five neighbors and distance weighting, PCA plus KNN improves mean F1 to zero point five four eight eight, compared with zero point five one one four for tuned KNN. However, accuracy and ROC-AUC are higher without PCA, so compression offers a trade-off rather than improvement on every metric.",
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
