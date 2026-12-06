/**
 * Pure validation helpers for SAJNA's multi-step appointment request form.
 */

export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Validates Indian mobile numbers:
 * Accepts 10 digits starting with 6-9, optionally prefixed with +91, 91, or 0,
 * with spaces or hyphens ignored.
 */
export function isValidIndianPhone(rawPhone) {
  if (!rawPhone || typeof rawPhone !== "string") return false;
  const cleaned = rawPhone.replace(/[\s\-()]/g, "");
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(cleaned);
}

export function normalizeIndianPhone(rawPhone) {
  const cleaned = (rawPhone || "").replace(/[\s\-()]/g, "");
  const match = cleaned.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return match ? `+91 ${match[1]}` : rawPhone.trim();
}

export function isValidOptionalEmail(email) {
  if (!email || !email.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateStep(step, formData) {
  const errors = {};

  if (step === 1) {
    if (!Array.isArray(formData.services) || formData.services.length === 0) {
      errors.services = "Please select at least one beauty service.";
    }
    if (!formData.occasion) {
      errors.occasion = "Please choose the occasion for your request.";
    }
    const count = Number(formData.numberOfPeople);
    if (!Number.isInteger(count) || count < 1 || count > 50) {
      errors.numberOfPeople = "Please enter between 1 and 50 people.";
    }
  }

  if (step === 2) {
    const today = getTodayDateString();
    if (!formData.preferredDate) {
      errors.preferredDate = "Please select your preferred appointment date.";
    } else if (formData.preferredDate < today) {
      errors.preferredDate = "Preferred date cannot be in the past.";
    }

    if (!formData.preferredTime) {
      errors.preferredTime = "Please choose your preferred time window.";
    }

    if (!formData.locationType) {
      errors.locationType = "Please choose your preferred service location.";
    }

    if (!formData.locality) {
      errors.locality = "Please select your Patna locality.";
    } else if (
      formData.locality === "Other Patna Locality" &&
      (!formData.customLocality || formData.customLocality.trim().length < 2)
    ) {
      errors.customLocality = "Please specify your locality in Patna.";
    }

    if (!formData.fullAddress || formData.fullAddress.trim().length < 10) {
      errors.fullAddress =
        "Please enter your complete address (house/flat number, street, and landmark).";
    }
  }

  if (step === 3) {
    if (!formData.fullName || formData.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }

    if (!formData.phone || !isValidIndianPhone(formData.phone)) {
      errors.phone =
        "Please enter a valid 10-digit Indian mobile number (e.g., 9876543210 or +91 9876543210).";
    }

    if (!isValidOptionalEmail(formData.email)) {
      errors.email = "Please enter a valid email address or leave it blank.";
    }
  }

  return errors;
}

export function validateAllSteps(formData) {
  return {
    ...validateStep(1, formData),
    ...validateStep(2, formData),
    ...validateStep(3, formData),
  };
}
