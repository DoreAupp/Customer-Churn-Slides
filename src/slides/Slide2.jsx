import React from "react";
import SlideLayout from "../components/SlideLayout";

export const meta = {
  title: "Business problem & objectives",
  seconds: 28,
  notes:
    "Churn is the positive class. Predicting it helps direct limited retention resources. We start with behavioral comparisons, compare classifiers on the same folds, then propose an experiment.",
};

export default function Slide2() {
  return (
    <SlideLayout
      kicker="Introduction · Research objectives"
      title="Which customers are at risk of leaving?"
      takeaway=""
    >
      <div className="two">
        <div className="quote">
          <small>RESEARCH QUESTION</small>
          <blockquote>
            How well can engagement and purchase history predict churn, and what
            retention action could the business test?
          </blockquote>
        </div>
        <div>
          <h3>Why retention matters</h3>
          <p>
            Churn means a customer stops doing business with the retailer.
            Losing a returning shopper puts future purchases at risk.
          </p>
          <h3>Research objectives</h3>
          <ol className="numbered">
            <li>Describe shopping and engagement patterns.</li>
            <li>Identify characteristics associated with churn.</li>
            <li>Compare models on churn detection.</li>
            <li>Design a retention action to test.</li>
          </ol>
        </div>
      </div>
    </SlideLayout>
  );
}
