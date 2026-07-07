import SummaryRows, { buildSummary } from "./SummaryRows";

export default function FormStepSummary({ formData, estimate }) {
  const rows = buildSummary(formData, estimate);

  return (
    <div className="step-content">
      <div className="step-heading">
        <h3>Review your booking request</h3>
        <p>Please review the details before submitting your request.</p>
      </div>

      <div className="estimate-highlight">
        <span>Estimated price range</span>
        <strong>{estimate.label}</strong>
        <p>This is an estimate only. Final pricing and availability are confirmed by the business.</p>
      </div>

      <SummaryRows rows={rows} />
    </div>
  );
}
