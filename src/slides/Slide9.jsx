import React, { useRef, useState } from "react";
import SlideLayout from "../components/SlideLayout";
import DataTable from "../components/DataTable";
import { categories } from "../data/edaResults";
const gaps = {
  City: "6.50",
  Country: "2.62",
  Gender: "2.48",
  Signup_Quarter: "1.51",
};

export const meta = {
  title: "Categorical predictors",
  seconds: 24,
  notes:
    "The small gaps\nHook: who they are matters less than what they do.\n\nFor categories like city, country, gender and signup quarter, the gaps are small. The biggest is city, with 6.5 percentage points between Melbourne and Toulouse. But the groups have very different sizes, and we did not run significance tests. So we can't say these features don't matter. We can only say the gaps look smaller than the behavior gaps.",
};

export default function Slide9() {
  const [category, setCategory] = useState("City");
  const detail = useRef(null);
  return (
    <SlideLayout
      kicker="Exploratory data analysis · B / Bivariate"
      title="Demographic and signup groups show smaller gaps"
      takeaway="These comparisons describe the observed groups. Statistical significance was not tested."
    >
      <DataTable
        headers={[
          "Grouping",
          "Lowest churn rate",
          "Highest churn rate",
          "Gap (pp)",
        ]}
        rows={Object.entries(gaps).map(([key, gap]) => {
          const rows = categories[key],
            low = rows.at(-1),
            high = rows[0];
          return [
            <button
              className="detail-link"
              title={"Inspect all groups for " + key}
              onClick={() => {
                setCategory(key);
                detail.current.showModal();
              }}
            >
              {key.replace("_", " ")} ↗
            </button>,
            low[0] + " · " + low[3] + "%",
            high[0] + " · " + high[3] + "%",
            gap,
          ];
        })}
      />
      <dialog ref={detail} className="category-dialog">
        <header>
          <h3>Churn by {category.replace("_", " ").toLowerCase()}</h3>
          <button autoFocus onClick={() => detail.current.close()}>
            Close ×
          </button>
        </header>
        <DataTable
          compact
          headers={["Group", "Customers", "Churned", "Churn rate"]}
          rows={categories[category].map(([label, n, churn, rate]) => [
            label,
            Number(n).toLocaleString(),
            Number(churn).toLocaleString(),
            rate + "%",
          ])}
        />
      </dialog>
      <div className="two slim">
        <div>
          <h3>Different denominators</h3>
          <p>
            The gender category “Other” contains 929 customers, compared with
            24,963 in the female group.
          </p>
        </div>
        <div>
          <h3>Interpretation</h3>
          <p>
            These descriptive ranges are smaller than several behavioral gaps.
            Group sizes affect their precision.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}
