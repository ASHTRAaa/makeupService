import { useState, useCallback, useRef } from "react";
import { buildBookingPayload, submitBooking } from "../services/sendMyForm";
import {
  normalizeIndianPhone,
  validateAllSteps,
  validateStep,
} from "../sections/Booking/BookingValidation";

const INITIAL_FORM_DATA = {
  services: [],
  occasion: "",
  numberOfPeople: 1,
  preferredDate: "",
  preferredTime: "",
  alternativeTime: "",
  locationType: "At my home",
  locality: "",
  customLocality: "",
  fullAddress: "",
  fullName: "",
  phone: "",
  email: "",
  additionalInstructions: "",
};

/**
 * Manages multi-step appointment request state, step transitions,
 * validation errors, and SendMyForm submission lifecycle.
 */
export function useBooking() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [submissionState, setSubmissionState] = useState("idle"); // idle | submitting | success | error
  const [submitError, setSubmitError] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState(null);
  const isSubmittingRef = useRef(false);

  const clearFieldError = useCallback((field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const updateField = useCallback(
    (field, value) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      clearFieldError(field);
      if (submissionState === "error") {
        setSubmissionState("idle");
        setSubmitError("");
      }
    },
    [clearFieldError, submissionState]
  );

  const toggleService = useCallback(
    (serviceName) => {
      setFormData((prev) => {
        const exists = prev.services.includes(serviceName);
        const services = exists
          ? prev.services.filter((item) => item !== serviceName)
          : [...prev.services, serviceName];
        return { ...prev, services };
      });
      clearFieldError("services");
    },
    [clearFieldError]
  );

  const preselectServiceAndOccasion = useCallback(
    ({ serviceName, occasionName, servicesList } = {}) => {
      setSubmissionState((prevStatus) => (prevStatus === "success" ? "idle" : prevStatus));
      setSubmitError("");
      setCurrentStep(1);
      setFormData((prev) => {
        const nextServices = new Set(prev.services);
        if (serviceName) nextServices.add(serviceName);
        if (Array.isArray(servicesList)) {
          servicesList.forEach((item) => nextServices.add(item));
        }
        return {
          ...prev,
          services: Array.from(nextServices),
          occasion: occasionName || prev.occasion,
        };
      });
      setErrors({});
    },
    []
  );

  const goToStep = useCallback(
    (targetStep) => {
      if (targetStep < 1 || targetStep > 4) return;
      if (targetStep <= currentStep) {
        setErrors({});
        setCurrentStep(targetStep);
        return;
      }

      // Validate intermediate steps when jumping forward
      for (let step = currentStep; step < targetStep; step += 1) {
        const stepErrors = validateStep(step, formData);
        if (Object.keys(stepErrors).length > 0) {
          setErrors(stepErrors);
          setCurrentStep(step);
          return;
        }
      }

      setErrors({});
      setCurrentStep(targetStep);
    },
    [currentStep, formData]
  );

  const handleNext = useCallback(() => {
    const stepErrors = validateStep(currentStep, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return false;
    }
    setErrors({});
    setCurrentStep((prev) => Math.min(prev + 1, 4));
    return true;
  }, [currentStep, formData]);

  const handlePrevious = useCallback(() => {
    setErrors({});
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  }, []);

  const handleSubmit = useCallback(async () => {
    if (isSubmittingRef.current) return;

    const allErrors = validateAllSteps(formData);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      if (allErrors.services || allErrors.occasion || allErrors.numberOfPeople) {
        setCurrentStep(1);
      } else if (
        allErrors.preferredDate ||
        allErrors.preferredTime ||
        allErrors.locationType ||
        allErrors.locality ||
        allErrors.customLocality ||
        allErrors.fullAddress
      ) {
        setCurrentStep(2);
      } else {
        setCurrentStep(3);
      }
      return;
    }

    isSubmittingRef.current = true;
    setSubmissionState("submitting");
    setSubmitError("");

    const normalizedData = {
      ...formData,
      phone: normalizeIndianPhone(formData.phone),
    };

    try {
      const payload = buildBookingPayload(normalizedData);
      await submitBooking(payload);

      setSubmittedSummary({
        services: [...normalizedData.services],
        occasion: normalizedData.occasion,
        numberOfPeople: normalizedData.numberOfPeople,
        preferredDate: normalizedData.preferredDate,
        preferredTime: normalizedData.preferredTime,
        locality: payload.booking.locality,
        fullName: normalizedData.fullName.trim(),
        phone: normalizedData.phone,
      });
      setSubmissionState("success");
    } catch (error) {
      setSubmissionState("error");
      setSubmitError(
        error?.message ||
          "We could not submit your appointment request right now. Please try again."
      );
    } finally {
      isSubmittingRef.current = false;
    }
  }, [formData]);

  const resetBooking = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setCurrentStep(1);
    setSubmissionState("idle");
    setSubmitError("");
    setSubmittedSummary(null);
  }, []);

  return {
    currentStep,
    formData,
    errors,
    submissionState,
    submitError,
    submittedSummary,
    updateField,
    toggleService,
    preselectServiceAndOccasion,
    goToStep,
    handleNext,
    handlePrevious,
    handleSubmit,
    resetBooking,
  };
}
