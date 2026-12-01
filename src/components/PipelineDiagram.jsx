import React from "react";
export default function PipelineDiagram({ classifier, pca = false }) {
  return (
    <div className="pipeline" aria-label="Model pipeline">
      <div className="branches">
        <div>
          <b>Numerical</b> Median imputation → StandardScaler
        </div>
        <div>
          <b>Categorical</b> Mode imputation → One-hot encoding
        </div>
      </div>
      <div className="merge" />
      <b className="pipe-node">ColumnTransformer</b>
      <span>→</span>
      {pca && (
        <>
          <b className="pipe-node">PCA</b>
          <span>→</span>
        </>
      )}
      <b className="pipe-end">{classifier}</b>
    </div>
  );
}
