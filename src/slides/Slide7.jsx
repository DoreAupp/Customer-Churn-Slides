import React from "react";
import SlideLayout from "../components/SlideLayout";
import DataTable from "../components/DataTable";
import ChartContainer from "../components/ChartContainer";

export const meta = {
  title: "Numerical predictors by churn",
  seconds: 26,
  notes:
    "Compare medians within each outcome. Churned customers log in less often, spend less time per session and make fewer purchases. The boxes overlap, so a single measure cannot reliably classify every shopper.",
};

export default function Slide7() {
  return (
    <SlideLayout
      kicker="Exploratory data analysis · B / Bivariate"
      title="Customers who churn engage less and abandon more"
      takeaway="Lower engagement and higher friction are associated with churn, with substantial overlap between groups."
    >
      <div className="two">
        <div>
          <h3>Median by customer status</h3>
          <DataTable
            headers={["Behavior", "No churn", "Churn"]}
            rows={[
              ["Login frequency", "12", "8"],
              ["Session duration", "28.2", "22.0"],
              ["Total purchases", "13", "10"],
              ["Cart abandonment (%)", "55.5", "66.6"],
              ["Service calls", "5", "7"],
            ]}
          />
        </div>
        <div>
          <h3>Cart abandonment by churn status</h3>
          <ChartContainer
            name="box-cart"
            label="Boxplots of cart abandonment rates by churn status"
            height={310}
          />
        </div>
      </div>
    </SlideLayout>
  );
}
