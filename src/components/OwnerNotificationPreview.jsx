import SummaryRows, { buildSummary } from "./SummaryRows";

export default function OwnerNotificationPreview({ formData, estimate }) {
  const rows = buildSummary(formData, estimate);

  return (
    <section className="owner-preview" aria-labelledby="owner-preview-title">
      <div className="owner-preview-header">
        <span>Owner email preview</span>
        <h2 id="owner-preview-title">What the Business Owner Receives</h2>
        <p>This is the structured lead the business could receive by email or another integration.</p>
      </div>

      <div className="email-preview">
        <div className="email-subject">
          <span>New Booking Request</span>
          <strong>{formData.name || "New customer"}</strong>
        </div>
        <SummaryRows rows={rows} />
      </div>

      <p className="helper-copy">
        In a live version, this request can be sent to the business by email or connected to another
        lead system.
      </p>
    </section>
  );
}
