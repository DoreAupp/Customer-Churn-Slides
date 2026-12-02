import React from "react";
import SlideLayout from "../components/SlideLayout";
import { useState } from "react";
import { models } from "../data/modelResults";
import DataTable from "../components/DataTable";
import { Plot } from "../components/ChartContainer";
function Comparison() {
  const [table, setTable] = useState(false);
  return (
    <>
      <div className="chart-toolbar">
        <h3>Mean cross-validation scores</h3>
        <div className="segmented">
          <button aria-pressed={!table} onClick={() => setTable(false)}>
            F1 ranking
          </button>
          <button aria-pressed={table} onClick={() => setTable(true)}>
            Complete table
          </button>
        </div>
      </div>
      {table ? (
        <DataTable
          compact
          headers={[
            "Model",
            "Accuracy",
            "Precision",
            "Recall",
            "F1",
            "ROC-AUC",
            "F1 SD",
          ]}
          rows={models}
        />
      ) : (
        <Plot
          label="Horizontal bar chart of ten models ranked by mean cross-validation F1"
          height={350}
          traces={[
            {
              type: "bar",
              orientation: "h",
              y: models.map((r) => r[0]),
              x: models.map((r) => +r[4]),
              text: models.map((r) => r[4]),
              textposition: "outside",
              cliponaxis: false,
              marker: {
                color: models.map((r, i) => (i === 0 ? "#258254" : "#70b291")),
              },
            },
          ]}
          layout={{
            margin: { l: 175, r: 70, t: 6, b: 37 },
            yaxis: { autorange: "reversed" },
            xaxis: {
              range: [0, 1],
              title: { text: "Mean CV F1" },
              gridcolor: "#c8dcd2",
            },
            bargap: 0.33,
          }}
        />
      )}
    </>
  );
}

export const meta = {
  title: "Model comparison",
  seconds: 28,
  notes:
    "Model comparison | 3:45–4:13\n\nHere we rank all ten configurations using mean cross-validation F1. The tuned decision tree clearly leads, followed by the default tree. Balanced logistic regression and PCA with KNN improve over their respective alternatives but remain behind the tree. We selected the tuned tree using training cross-validation, not the held-out test results. We then fit the chosen configuration on all training records before final evaluation.",
};

export default function Slide19() {
  return (
    <SlideLayout
      kicker="Model evaluation · Cross-validation"
      title="The tuned decision tree leads all ten configurations"
      takeaway="Model selection used mean five-fold CV F1 on the training set, before the final test evaluation."
    >
      <Comparison />
    </SlideLayout>
  );
}
