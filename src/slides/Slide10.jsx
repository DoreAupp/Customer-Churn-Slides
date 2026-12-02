import React from "react";
import SlideLayout from "../components/SlideLayout";
import ChartContainer from "../components/ChartContainer";

export const meta = {
  title: "Engagement & purchasing",
  seconds: 27,
  notes:
    "Together\nHook: more logins, longer sessions; more abandonment, fewer purchases.\n\nNow we look at two things at once. On the left, customers who log in more also stay longer in each session. On the right, customers who abandon more carts tend to buy less. The colors show churn status. To keep the plots readable, we used a sample of 3,000 customers. The medians use all the data.",
};

export default function Slide10() {
  return (
    <SlideLayout
      kicker="Exploratory data analysis · C / Multivariate"
      title="Purchasing and platform engagement move together"
      takeaway="Plots use a reproducible stratified sample of 3,000 customers. Medians use all available cleaned observations."
    >
      <div className="two">
        <div>
          <h3>Logins × session duration</h3>
          <ChartContainer
            name="engagement"
            label="Login frequency and session duration, sized by purchases, colored by churn status"
            height={290}
          />
          <p>Bubble size represents total purchases.</p>
        </div>
        <div>
          <h3>Cart abandonment × purchases</h3>
          <ChartContainer
            name="abandonment"
            label="Cart abandonment and total purchases by churn status"
            height={290}
          />
          <p>
            Median purchases were 13 for customers who stayed and 10 for
            customers who churned.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}
