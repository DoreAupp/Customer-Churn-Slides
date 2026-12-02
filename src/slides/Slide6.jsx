import React from "react";
import SlideLayout from "../components/SlideLayout";
import MetricCard from "../components/MetricCard";
import ChartContainer from "../components/ChartContainer";

export const meta = {
  title: "Numerical distributions",
  seconds: 28,
  notes:
    "The stretch\nHook: a few giant orders stretch the chart.\n\nHere we look at one variable at a time. Look at order value. A typical order is about 113, but the biggest one is over 9,600. A few huge orders stretch the chart, so we show only the bottom 99% to see the normal range. This only changes the picture. We still keep those customers in the data.",
};

export default function Slide6() {
  return (
    <SlideLayout
      kicker="Exploratory data analysis · A / Univariate"
      title="A long right tail changes the view of order value"
      takeaway="Limiting the histogram to the bottom 99% reveals the typical range. All valid observations remain in the dataset."
    >
      <div className="hist-row">
        {[
          ["hist-login", "Login frequency"],
          ["hist-calls", "Customer service calls"],
          ["hist-cart", "Cart abandonment rate"],
          ["hist-order", "Average order value · bottom 99%"],
        ].map(([name, label]) => (
          <div key={name}>
            <h3>{label}</h3>
            <ChartContainer name={name} label={label} height={208} />
          </div>
        ))}
      </div>
      <div className="metrics">
        <MetricCard value="112.92" label="Median order value" />
        <MetricCard value="252.30" label="99th percentile" />
        <MetricCard value="9,666.38" label="Maximum order value" />
      </div>
    </SlideLayout>
  );
}
