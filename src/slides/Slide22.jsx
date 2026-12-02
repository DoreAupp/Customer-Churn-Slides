import React from "react";
import SlideLayout from "../components/SlideLayout";

export const meta = {
  title: "Conclusion & Q&A",
  seconds: 23,
  notes:
    "Conclusion and Q&A | 5:37–6:00\n\nIn conclusion, customer behavior and purchase history provide useful information for churn prediction. Class balancing improved logistic recall, PCA improved KNN F1, and the tuned decision tree performed best. Future work could explore ensembles, feature importance and external validation. Our next business step would be to test cart recovery with proactive support. Thank you for listening. We welcome your questions.",
};

export default function Slide22() {
  return (
    <SlideLayout
      kicker="Conclusion · Research answer"
      title="Behavioral history can guide retention outreach"
      takeaway="Possible future work includes ensemble learning, feature importance analysis and external validation."
    >
      <div className="two">
        <div>
          <h3>What the evidence supports</h3>
          <p>
            Low engagement, cart abandonment and repeated service calls mark
            higher observed churn. Customers who leave can still place
            high-value orders.
          </p>
          <p>
            Class balancing improved logistic recall. PCA improved KNN F1. The
            tuned tree achieved the highest CV F1 and a held-out F1 of{" "}
            <b>0.7497</b>.
          </p>
          <p>
            <b>Next test:</b> pair cart recovery with proactive support and
            measure its effect on retention.
          </p>
        </div>
        <div className="qa">
          <span>DISCUSSION</span>
          <strong>Q&amp;A</strong>
          <p>
            Buntha &amp; Dore
            <br />
            INS-605 · Data Analysis II
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}
