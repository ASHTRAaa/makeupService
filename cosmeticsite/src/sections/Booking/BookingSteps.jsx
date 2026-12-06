import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  ShieldIcon,
} from "../../components/Icons/Icons";
import {
  LOCATION_PREFERENCES,
  PATNA_LOCALITIES,
  PREFERRED_TIME_OPTIONS,
} from "../../data/localitiesData";
import { OCCASION_NAMES } from "../../data/occasionsData";
import { SERVICE_NAMES } from "../../data/servicesData";
import { getTodayDateString } from "./BookingValidation";

export default function BookingSteps({
  currentStep,
  formData,
  errors,
  onUpdateField,
  onToggleService,
}) {
  const today = getTodayDateString();

  if (currentStep === 1) {
    return (
      <div className="booking-step-panel">
        <div className="booking-panel-head">
          <h3>Step 1 — Select Services &amp; Occasion</h3>
          <p>
            Choose one or more beauty services, tell us the occasion, and let us know how many
            people will be getting ready.
          </p>
        </div>

        <div className="booking-field-group">
          <label className="booking-label">
            Beauty Services <span className="required-mark">*</span>
            <span className="booking-label-hint">Select one or multiple</span>
          </label>

          <div className="booking-services-grid" role="group" aria-label="Select beauty services">
            {SERVICE_NAMES.map((service) => {
              const selected = formData.services.includes(service);
              return (
                <button
                  key={service}
                  type="button"
                  className={`booking-chip-card ${selected ? "is-selected" : ""}`}
                  onClick={() => onToggleService(service)}
                  aria-pressed={selected}
                >
                  <span className="booking-chip-check">{selected && <CheckIcon size={13} />}</span>
                  <span>{service}</span>
                </button>
              );
            })}
          </div>
          {errors.services && <p className="booking-error">{errors.services}</p>}
        </div>

        <div className="booking-two-col">
          <div className="booking-field-group">
            <label htmlFor="booking-occasion" className="booking-label">
              Occasion <span className="required-mark">*</span>
            </label>
            <select
              id="booking-occasion"
              className={`booking-input ${errors.occasion ? "has-error" : ""}`}
              value={formData.occasion}
              onChange={(event) => onUpdateField("occasion", event.target.value)}
            >
              <option value="">Select occasion...</option>
              {OCCASION_NAMES.map((occasion) => (
                <option key={occasion} value={occasion}>
                  {occasion}
                </option>
              ))}
            </select>
            {errors.occasion && <p className="booking-error">{errors.occasion}</p>}
          </div>

          <div className="booking-field-group">
            <label htmlFor="booking-people" className="booking-label">
              Number of People Receiving Services <span className="required-mark">*</span>
            </label>
            <div className="booking-stepper">
              <button
                type="button"
                className="stepper-btn"
                aria-label="Decrease number of people"
                onClick={() =>
                  onUpdateField("numberOfPeople", Math.max(1, Number(formData.numberOfPeople) - 1))
                }
              >
                -
              </button>
              <input
                id="booking-people"
                type="number"
                min="1"
                max="50"
                className={`booking-input stepper-input ${errors.numberOfPeople ? "has-error" : ""}`}
                value={formData.numberOfPeople}
                onChange={(event) => {
                  const val = event.target.value === "" ? "" : parseInt(event.target.value, 10);
                  onUpdateField("numberOfPeople", Number.isNaN(val) ? 1 : val);
                }}
              />
              <button
                type="button"
                className="stepper-btn"
                aria-label="Increase number of people"
                onClick={() =>
                  onUpdateField("numberOfPeople", Math.min(50, Number(formData.numberOfPeople) + 1))
                }
              >
                +
              </button>
            </div>
            {errors.numberOfPeople && <p className="booking-error">{errors.numberOfPeople}</p>}
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 2) {
    return (
      <div className="booking-step-panel">
        <div className="booking-panel-head">
          <h3>Step 2 — Appointment Preferences</h3>
          <p>
            Share your preferred date, timing, and Patna service address. These represent your
            preferences and are not automatically confirmed slots.
          </p>
        </div>

        <div className="booking-preference-note">
          <ShieldIcon size={18} />
          <span>
            Selected date and time indicate your preference only. Our team checks availability and
            contacts you directly to confirm your appointment.
          </span>
        </div>

        <div className="booking-three-col">
          <div className="booking-field-group">
            <label htmlFor="booking-date" className="booking-label">
              <CalendarIcon size={15} />
              Preferred Appointment Date <span className="required-mark">*</span>
            </label>
            <input
              id="booking-date"
              type="date"
              min={today}
              className={`booking-input ${errors.preferredDate ? "has-error" : ""}`}
              value={formData.preferredDate}
              onChange={(event) => onUpdateField("preferredDate", event.target.value)}
            />
            {errors.preferredDate && <p className="booking-error">{errors.preferredDate}</p>}
          </div>

          <div className="booking-field-group">
            <label htmlFor="booking-time" className="booking-label">
              <ClockIcon size={15} />
              Preferred Time <span className="required-mark">*</span>
            </label>
            <select
              id="booking-time"
              className={`booking-input ${errors.preferredTime ? "has-error" : ""}`}
              value={formData.preferredTime}
              onChange={(event) => onUpdateField("preferredTime", event.target.value)}
            >
              <option value="">Select preferred time...</option>
              {PREFERRED_TIME_OPTIONS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errors.preferredTime && <p className="booking-error">{errors.preferredTime}</p>}
          </div>

          <div className="booking-field-group">
            <label htmlFor="booking-alt-time" className="booking-label">
              Alternative Preferred Time
              <span className="booking-label-hint">Optional</span>
            </label>
            <select
              id="booking-alt-time"
              className="booking-input"
              value={formData.alternativeTime}
              onChange={(event) => onUpdateField("alternativeTime", event.target.value)}
            >
              <option value="">No alternative specified</option>
              {PREFERRED_TIME_OPTIONS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="booking-field-group">
          <label className="booking-label">
            <MapPinIcon size={15} />
            Service Location Preference <span className="required-mark">*</span>
          </label>
          <div className="booking-radio-grid">
            {LOCATION_PREFERENCES.map((option) => {
              const selected = formData.locationType === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  className={`booking-radio-card ${selected ? "is-selected" : ""}`}
                  onClick={() => onUpdateField("locationType", option.value)}
                  aria-pressed={selected}
                >
                  <strong>{option.label}</strong>
                  <span>{option.description}</span>
                </button>
              );
            })}
          </div>
          {errors.locationType && <p className="booking-error">{errors.locationType}</p>}
        </div>

        <div className="booking-two-col">
          <div className="booking-field-group">
            <label htmlFor="booking-locality" className="booking-label">
              Patna Locality <span className="required-mark">*</span>
            </label>
            <select
              id="booking-locality"
              className={`booking-input ${errors.locality ? "has-error" : ""}`}
              value={formData.locality}
              onChange={(event) => onUpdateField("locality", event.target.value)}
            >
              <option value="">Select locality in Patna...</option>
              {PATNA_LOCALITIES.map((locality) => (
                <option key={locality} value={locality}>
                  {locality}
                </option>
              ))}
            </select>
            {errors.locality && <p className="booking-error">{errors.locality}</p>}
          </div>

          {formData.locality === "Other Patna Locality" && (
            <div className="booking-field-group">
              <label htmlFor="booking-custom-locality" className="booking-label">
                Specify Patna Area / Colony <span className="required-mark">*</span>
              </label>
              <input
                id="booking-custom-locality"
                type="text"
                placeholder="e.g., Shastri Nagar or Kurji"
                className={`booking-input ${errors.customLocality ? "has-error" : ""}`}
                value={formData.customLocality}
                onChange={(event) => onUpdateField("customLocality", event.target.value)}
              />
              {errors.customLocality && <p className="booking-error">{errors.customLocality}</p>}
            </div>
          )}
        </div>

        <div className="booking-field-group">
          <label htmlFor="booking-address" className="booking-label">
            Complete Service Address <span className="required-mark">*</span>
          </label>
          <textarea
            id="booking-address"
            rows={3}
            placeholder="House/Flat No., Building or Hotel Name, Street, and nearest Landmark in Patna"
            className={`booking-input booking-textarea ${errors.fullAddress ? "has-error" : ""}`}
            value={formData.fullAddress}
            onChange={(event) => onUpdateField("fullAddress", event.target.value)}
          />
          {errors.fullAddress && <p className="booking-error">{errors.fullAddress}</p>}
        </div>
      </div>
    );
  }

  if (currentStep === 3) {
    return (
      <div className="booking-step-panel">
        <div className="booking-panel-head">
          <h3>Step 3 — Customer Information</h3>
          <p>
            Provide your contact details so the SAJNA team can reach out to review and confirm your
            appointment request.
          </p>
        </div>

        <div className="booking-two-col">
          <div className="booking-field-group">
            <label htmlFor="booking-name" className="booking-label">
              Customer Full Name <span className="required-mark">*</span>
            </label>
            <input
              id="booking-name"
              type="text"
              autoComplete="name"
              placeholder="e.g., Ananya Verma"
              className={`booking-input ${errors.fullName ? "has-error" : ""}`}
              value={formData.fullName}
              onChange={(event) => onUpdateField("fullName", event.target.value)}
            />
            {errors.fullName && <p className="booking-error">{errors.fullName}</p>}
          </div>

          <div className="booking-field-group">
            <label htmlFor="booking-phone" className="booking-label">
              Indian Mobile Number <span className="required-mark">*</span>
            </label>
            <input
              id="booking-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              className={`booking-input ${errors.phone ? "has-error" : ""}`}
              value={formData.phone}
              onChange={(event) => onUpdateField("phone", event.target.value)}
            />
            <span className="booking-field-note">
              Enter a 10-digit Indian mobile number (with or without +91).
            </span>
            {errors.phone && <p className="booking-error">{errors.phone}</p>}
          </div>
        </div>

        <div className="booking-field-group">
          <label htmlFor="booking-email" className="booking-label">
            Email Address
            <span className="booking-label-hint">Optional</span>
          </label>
          <input
            id="booking-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={`booking-input ${errors.email ? "has-error" : ""}`}
            value={formData.email}
            onChange={(event) => onUpdateField("email", event.target.value)}
          />
          {errors.email && <p className="booking-error">{errors.email}</p>}
        </div>

        <div className="booking-field-group">
          <label htmlFor="booking-notes" className="booking-label">
            Additional Instructions
            <span className="booking-label-hint">Optional</span>
          </label>
          <textarea
            id="booking-notes"
            rows={3}
            placeholder="Share outfit colors, skin sensitivities, sari/lehenga draping notes, or specific ceremony timing..."
            className="booking-input booking-textarea"
            value={formData.additionalInstructions}
            onChange={(event) => onUpdateField("additionalInstructions", event.target.value)}
          />
        </div>
      </div>
    );
  }

  return null;
}
