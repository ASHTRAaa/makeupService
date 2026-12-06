import { ShieldIcon } from "../../components/Icons/Icons";
import { normalizeIndianPhone } from "./BookingValidation";

function formatDisplayDate(dateStr) {
  if (!dateStr) return "—";
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return dateStr;
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BookingSummary({ formData, onEditStep }) {
  const resolvedLocality =
    formData.locality === "Other Patna Locality" && formData.customLocality.trim()
      ? `Other (${formData.customLocality.trim()})`
      : formData.locality;

  return (
    <div className="booking-step-panel">
      <div className="booking-panel-head">
        <h3>Step 4 — Review &amp; Submit Request</h3>
        <p>
          Please review every detail carefully before submitting your appointment request to our
          team.
        </p>
      </div>

      <div className="summary-sections">
        <div className="summary-card">
          <div className="summary-card-head">
            <h4>Services &amp; Occasion</h4>
            <button type="button" className="summary-edit-btn" onClick={() => onEditStep(1)}>
              Edit Services
            </button>
          </div>
          <dl className="summary-dl">
            <div>
              <dt>Selected Services</dt>
              <dd className="summary-services-list">
                {formData.services.map((service) => (
                  <span key={service} className="summary-service-pill">
                    {service}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Occasion</dt>
              <dd>{formData.occasion}</dd>
            </div>
            <div>
              <dt>Number of People</dt>
              <dd>
                {formData.numberOfPeople}{" "}
                {Number(formData.numberOfPeople) === 1 ? "Person" : "People"}
              </dd>
            </div>
          </dl>
        </div>

        <div className="summary-card">
          <div className="summary-card-head">
            <h4>Appointment Preferences</h4>
            <button type="button" className="summary-edit-btn" onClick={() => onEditStep(2)}>
              Edit Preferences
            </button>
          </div>
          <dl className="summary-dl">
            <div>
              <dt>Preferred Date</dt>
              <dd>{formatDisplayDate(formData.preferredDate)}</dd>
            </div>
            <div>
              <dt>Preferred Time</dt>
              <dd>{formData.preferredTime}</dd>
            </div>
            <div>
              <dt>Alternative Time</dt>
              <dd>{formData.alternativeTime || "Not specified"}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>
                {formData.locationType} &bull; {resolvedLocality}
              </dd>
            </div>
            <div>
              <dt>Full Address</dt>
              <dd>{formData.fullAddress}</dd>
            </div>
          </dl>
        </div>

        <div className="summary-card">
          <div className="summary-card-head">
            <h4>Customer Details</h4>
            <button type="button" className="summary-edit-btn" onClick={() => onEditStep(3)}>
              Edit Contact Info
            </button>
          </div>
          <dl className="summary-dl">
            <div>
              <dt>Customer Name</dt>
              <dd>{formData.fullName}</dd>
            </div>
            <div>
              <dt>Contact Number</dt>
              <dd>{normalizeIndianPhone(formData.phone)}</dd>
            </div>
            {formData.email.trim() && (
              <div>
                <dt>Email Address</dt>
                <dd>{formData.email.trim()}</dd>
              </div>
            )}
            <div>
              <dt>Additional Instructions</dt>
              <dd>{formData.additionalInstructions.trim() || "None provided"}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="summary-confirmation-notice">
        <ShieldIcon size={18} />
        <div>
          <strong>Manual Confirmation Process</strong>
          <p>
            Submitting this form sends an appointment request—it does not confirm a slot
            automatically. The SAJNA team will review availability and contact you to confirm your
            appointment.
          </p>
        </div>
      </div>
    </div>
  );
}
