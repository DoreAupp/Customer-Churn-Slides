import React from "react";
import SlideLayout from "../components/SlideLayout";
import DataTable from "../components/DataTable";
import PipelineDiagram from "../components/PipelineDiagram";
import { models } from "../data/modelResults";

export const meta = {
  title: "K-nearest neighbors",
  seconds: 33,
  notes:
    "K-nearest neighbors | 1:57–2:30\n\nKNN predicts a customer’s class using nearby customers in the transformed feature space. Scaling matters because it uses distances. We compare four neighborhood sizes and two weighting methods. The best configuration uses eleven neighbors and uniform weights. It achieves precision of about eighty percent, but recall is only thirty-seven point five percent. In other words, its alerts are relatively reliable, but many actual churners are missed. Tuning only slightly improves F1.",
};

export default function Slide16() {
  return (
    <SlideLayout
      kicker="Machine learning · D / K-nearest neighbors"
      title="A neighborhood vote favors precision over recall"
      takeaway="Tuning raised mean precision to 0.8046, while F1 increased only from 0.5095 to 0.5114."
    >
      <PipelineDiagram classifier="KNN classifier" />
      <DataTable
        headers={["Model", "Accuracy", "Precision", "Recall", "F1", "ROC-AUC"]}
        rows={["kNN Default", "kNN Tuned"].map((n) =>
          models.find((r) => r[0] === n).slice(0, 6),
        )}
      />
      <div className="two slim">
        <div>
          <h3>Neighborhood search</h3>
          <p>
            Compare k = 5, 11, 21 or 31 with uniform or distance weighting. The
            default uses five neighbors.
          </p>
        </div>
        <div>
          <h3>Selected: 11 uniform neighbors</h3>
          <p>
            Majority voting can miss churners in mixed neighborhoods. Only
            37.49% were identified on average.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}
