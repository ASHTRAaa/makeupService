import { ArrowRightIcon, CheckIcon, SparkleIcon } from "../../components/Icons/Icons";
import BookingSteps from "./BookingSteps";
import BookingSuccess from "./BookingSuccess";
import BookingSummary from "./BookingSummary";
import "./Booking.css";

const STEP_LABELS = [
  { step: 1, title: "Select Services" },
  { step: 2, title: "Preferences" },
  { step: 3, title: "Customer Info" },
  { step: 4, title: "Review & Submit" },
];

export default function Booking({ booking }) {
  const {
    currentStep,
    formData,
    errors,
    submissionState,
    submitError,
    submittedSummary,
    updateField,
    toggleService,
    goToStep,
    handleNext,
    handlePrevious,
    handleSubmit,
    resetBooking,
  } = booking;

  const isSubmitting = submissionState === "submitting";
  const isSuccess = submissionState === "success";

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (currentStep < 4) {
      handleNext();
      return;
    }
    handleSubmit();
  };

  return (
    <section id="booking" className="booking-section">
      <div className="container">
        <div className="booking-header">
          <span className="section-eyebrow">
            <SparkleIcon size={15} />
            Appointment Request
          </span>
          <h2 className="section-title">Request Your SAJNA Appointment</h2>
          <p className="section-subtitle">
            Share your services, occasion, preferred date and time, and Patna address. Our team
            manually reviews every request and contacts you to confirm.
          </p>
        </div>

        <div className="booking-shell">
          {isSuccess ? (
            <BookingSuccess summary={submittedSummary} onReturnHome={resetBooking} />
          ) : (
            <>
              <nav className="booking-stepper-bar" aria-label="Booking request progress">
                {STEP_LABELS.map((item) => {
                  const isActive = currentStep === item.step;
                  const isCompleted = currentStep > item.step;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      disabled={isSubmitting || item.step > currentStep}
                      className={`stepper-tab ${isActive ? "is-active" : ""} ${
                        isCompleted ? "is-completed" : ""
                      }`}
                      onClick={() => goToStep(item.step)}
                    >
                      <span className="stepper-index">
                        {isCompleted ? <CheckIcon size={13} /> : item.step}
                      </span>
                      <span className="stepper-label">{item.title}</span>
                    </button>
                  );
                })}
              </nav>

              <form onSubmit={handleFormSubmit} noValidate>
                {currentStep < 4 ? (
                  <BookingSteps
                    currentStep={currentStep}
                    formData={formData}
                    errors={errors}
                    onUpdateField={updateField}
                    onToggleService={toggleService}
                  />
                ) : (
                  <BookingSummary formData={formData} onEditStep={goToStep} />
                )}

                {submissionState === "error" && submitError && (
                  <div className="booking-submit-error" role="alert">
                    <div>
                      <strong>Unable to submit request</strong>
                      <p>{submitError}</p>
                    </div>
                  </div>
                )}

                <div className="booking-footer-bar">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handlePrevious}
                      disabled={isSubmitting}
                    >
                      {currentStep === 4 ? "Edit Booking Details" : "Previous Step"}
                    </button>
                  ) : (
                    <span className="booking-step-hint">Step 1 of 4 &bull; Multiple services allowed</span>
                  )}

                  {currentStep < 4 ? (
                    <button type="submit" className="btn btn-primary">
                      Continue
                      <ArrowRightIcon size={16} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="btn btn-primary booking-submit-btn"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="booking-spinner" aria-hidden="true" />
                          Submitting Request...
                        </>
                      ) : submissionState === "error" ? (
                        "Retry Appointment Request"
                      ) : (
                        "Submit Appointment Request"
                      )}
                    </button>
                  )}
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
