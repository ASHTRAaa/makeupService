import { CalendarIcon, CheckIcon, ClockIcon, MapPinIcon } from "../../components/Icons/Icons";

function formatSuccessDate(dateStr) {
  if (!dateStr) return "—";
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return dateStr;
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BookingSuccess({ summary, onReturnHome }) {
  return (
    <div className="booking-success-card" role="status" aria-live="polite">
      <div className="success-icon-ring">
        <CheckIcon size={28} />
      </div>

      <span className="success-status-pill">Request Submitted &bull; Pending Confirmation</span>

      <h3 className="success-title">Your appointment request has been received!</h3>

      <p className="success-message">
        Thank you for choosing SAJNA. Our team will review your request and contact you to confirm
        your appointment.
      </p>

      {summary && (
        <div className="success-summary-box">
          <div className="success-summary-row">
            <span className="success-summary-label">Requested Services</span>
            <div className="success-services-pills">
              {summary.services.map((service) => (
                <span key={service} className="summary-service-pill">
                  {service}
                </span>
              ))}
            </div>
          </div>

          <div className="success-meta-grid">
            <div className="success-meta-item">
              <CalendarIcon size={16} />
              <div>
                <small>Preferred Date</small>
                <strong>{formatSuccessDate(summary.preferredDate)}</strong>
              </div>
            </div>

            <div className="success-meta-item">
              <ClockIcon size={16} />
              <div>
                <small>Preferred Time</small>
                <strong>{summary.preferredTime}</strong>
              </div>
            </div>

            <div className="success-meta-item">
              <MapPinIcon size={16} />
              <div>
                <small>Patna Locality</small>
                <strong>{summary.locality}</strong>
              </div>
            </div>
          </div>

          <p className="success-contact-note">
            We will reach out to <strong>{summary.fullName}</strong> at{" "}
            <strong>{summary.phone}</strong> once our owner reviews team availability for your{" "}
            <strong>{summary.occasion}</strong> request.
          </p>
        </div>
      )}

      <div className="success-actions">
        <a href="#top" className="btn btn-primary" onClick={onReturnHome}>
          Return to Home
        </a>
      </div>
    </div>
  );
}
