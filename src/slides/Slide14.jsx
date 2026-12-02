import React from "react";
import SlideLayout from "../components/SlideLayout";
import MetricCard from "../components/MetricCard";
import PipelineDiagram from "../components/PipelineDiagram";

export const meta = {
  title: "Split & preprocessing",
  seconds: 43,
  notes:
    "Split and preprocessing | 0:34–1:17\n\nAfter descriptive EDA, we separate the predictors and target and use an eighty-twenty stratified split with random seed forty-two. This gives us thirty-nine thousand seven hundred thirty-nine training customers and nine thousand nine hundred thirty-five test customers. The numerical pipeline uses median imputation and standard scaling; the categorical pipeline uses most-frequent imputation and one-hot encoding. These transformations are fitted inside each training fold. We compare models using five-fold stratified cross-validation and tune parameters with GridSearchCV based on mean F1. Full-data EDA before splitting remains a limitation because it can indirectly influence our modeling decisions.",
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
