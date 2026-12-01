import React from "react";
import SlideLayout from "../components/SlideLayout";
import MetricCard from "../components/MetricCard";
import PipelineDiagram from "../components/PipelineDiagram";

export const meta = {
  title: "Split & preprocessing",
  seconds: 35,
  notes:
    "EDA took place before splitting and could indirectly inform decisions. The actual fitted transformations are fold-local. The held-out set contains 9,935 customers. Grid searches select parameters by mean churn F1 on the training folds.",
};

export default function Slide14() {
  return (
    <SlideLayout
      kicker="Machine learning · A / Preprocessing"
      title="Fit each transformation inside the training folds"
      takeaway="Because EDA preceded the split, exploratory findings could indirectly influence modeling decisions."
    >
      <div className="splitline">
        <b>49,674 cleaned</b>
        <span>→</span>
        <b>X (23 predictors) + y</b>
        <span>→</span>
        <b>Stratified 80/20 split</b>
      </div>
      <div className="metrics">
        <MetricCard value="39,739" label="Training customers" />
        <MetricCard value="9,935" label="Held-out customers" />
        <MetricCard value="42" label="Random seed" />
      </div>
      <PipelineDiagram classifier="Classifier" />
      <p>
        OneHotEncoder ignores unseen categories. Five-fold stratified CV and
        GridSearchCV select by mean F1. Imputation, scaling, encoding and
        optional PCA learn only from each training fold.
      </p>
    </SlideLayout>
  );
}
