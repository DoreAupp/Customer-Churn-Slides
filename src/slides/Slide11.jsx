import React from "react";
import SlideLayout from "../components/SlideLayout";
import ChartContainer from "../components/ChartContainer";

export const meta = {
  title: "Spending & mobile engagement",
  seconds: 27,
  notes:
    "Point out the surprising result. Churners have higher order values alongside fewer purchases and lower engagement. The spending plot also limits its display to the dataset’s 99th percentile. An order-value association does not imply causation.",
};

export default function Slide11() {
  return (
    <SlideLayout
      kicker="Exploratory data analysis · C / Multivariate"
      title="Customers who churn place larger orders less often"
      takeaway="A larger typical order can coexist with less frequent shopping. Order value alone is a poor guide to loyalty."
    >
      <div className="two">
        <div>
          <h3>Discount usage × average order value</h3>
          <ChartContainer
            name="spending"
            label="Discount usage versus average order value through the 99th percentile"
            height={230}
          />
          <p>
            Median discount usage <b>41.5% / 36.2%</b>
            <br />
            Median order value <b>108.90 / 124.26</b>
          </p>
        </div>
        <div>
          <h3>Mobile app usage × login frequency</h3>
          <ChartContainer
            name="mobile"
            label="Mobile app usage versus login frequency by churn status"
            height={230}
          />
          <p>
            Median mobile usage <b>20.0 / 14.7</b>
            <br />
            Median login frequency <b>12 / 8</b>
          </p>
        </div>
      </div>
      <small>
        Median pairs show no churn / churn for the full cleaned dataset.
        Scatterplots use the stratified visualization sample.
      </small>
    </SlideLayout>
  );
}
