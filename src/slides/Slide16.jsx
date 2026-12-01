import React from "react";
import SlideLayout from "../components/SlideLayout";
import DataTable from "../components/DataTable";
import PipelineDiagram from "../components/PipelineDiagram";
import { models } from "../data/modelResults";

export const meta = {
  title: "K-nearest neighbors",
  seconds: 29,
  notes:
    "KNN classifies a customer by the votes of nearby training customers after preprocessing. Test four neighborhood sizes and two weighting choices. At eleven uniform neighbors, predicted positives are relatively precise, but many churners lie in majority no-churn neighborhoods.",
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
