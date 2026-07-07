import { useEffect, useState } from "react";
import OwnerNotificationPreview from "./OwnerNotificationPreview";

export default function SuccessScreen({ formData, estimate, onStartNewQuote, onBackToOverview }) {
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    if (!showToast) return undefined;

    const timer = window.setTimeout(() => {
      setShowToast(false);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [showToast]);

  return (
    <div className="success-card">
      {showToast ? (
        <div className="success-toast toast-enter" role="status" aria-live="polite">
          <span className="success-toast-icon">✓</span>
          <div className="success-toast-copy">
            <strong>Booking request received</strong>
            <p>Thank you. We will contact you shortly to confirm availability and final pricing.</p>
            <small>
              This is a booking request only. Your appointment is not confirmed until the business
              contacts you.
            </small>
          </div>
          <button
            className="success-toast-close"
            type="button"
            aria-label="Close success notification"
            onClick={() => setShowToast(false)}
          >
            ×
          </button>
        </div>
      ) : null}

      <div className="success-card-content">
        <OwnerNotificationPreview formData={formData} estimate={estimate} />
      </div>

      <div className="quote-card-footer">
        <div className="button-row">
          <button className="primary-button" type="button" onClick={onStartNewQuote}>
            Start New Quote
          </button>
          <button className="secondary-button" type="button" onClick={onBackToOverview}>
            Back to Demo Overview
          </button>
        </div>
      </div>
    </div>
  );
}
