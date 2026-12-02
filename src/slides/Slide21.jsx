import React from "react";
import SlideLayout from "../components/SlideLayout";

export const meta = {
  title: "Retention actions & limitations",
  seconds: 39,
  notes:
    "Retention actions and limitations | 4:58–5:37\n\nBased on our findings, we propose a retention experiment for customers with high cart abandonment and repeated service calls. Randomly assign eligible customers to cart recovery messages with proactive support, or to usual service. Compare subsequent churn and the cost per customer retained over a defined period. We could also test personalized re-engagement and win-back offers. Our limitations are that associations do not establish causality, full-data EDA preceded splitting, feature timing needs verification, and the tree still misses some customers. A controlled experiment is needed before claiming outreach is effective.",
};

export default function Slide21() {
  return (
    <SlideLayout
      kicker="Conclusion · Business application"
      title="Test cart recovery with proactive customer support"
      takeaway="Real-world validation is needed to establish whether outreach improves retention."
    >
      <div className="two">
        <div className="quote">
          <small>PROPOSED RETENTION TEST</small>
          <h3>Start with the high-friction group.</h3>
          <p>
            Randomly assign eligible customers to a cart recovery message with
            support follow-up, or to usual service.
          </p>
          <p>Compare subsequent churn and the cost per customer retained.</p>
        </div>
        <div>
          <h3>Other actions to test</h3>
          <p>
            Personalize re-engagement for declining activity. Test win-back
            offers for inactive customers.
          </p>
          <h3>Limits on interpretation</h3>
          <ul>
            <li>Observational patterns cannot establish causality.</li>
            <li>Full-data EDA preceded splitting.</li>
            <li>Verify feature timing before scoring customers.</li>
            <li>The tree missed 653 test-set churners.</li>
          </ul>
        </div>
      </div>
    </SlideLayout>
  );
}
