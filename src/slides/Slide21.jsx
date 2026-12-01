import React from "react";
import SlideLayout from "../components/SlideLayout";

export const meta = {
  title: "Retention actions & limitations",
  seconds: 37,
  notes:
    "Prioritize the segment with both high cart abandonment and repeated calls. Randomly assign eligible customers to outreach or usual care. Compare churn over a prespecified follow-up window and consider the cost of false positives. Win-back and re-engagement are additional tests.",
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
