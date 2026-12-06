import { FORM_CONFIG, isFormEndpointConfigured } from "../config/formConfig";

/**
 * Removes empty strings, nullish values, and empty nested objects
 * so only populated booking details are transmitted.
 */
function pruneEmptyFields(value) {
  if (Array.isArray(value)) {
    return value.filter((item) => item !== undefined && item !== null && item !== "");
  }

  if (value && typeof value === "object") {
    const cleaned = {};
    for (const [key, entry] of Object.entries(value)) {
      const pruned = pruneEmptyFields(entry);
      if (
        pruned !== undefined &&
        pruned !== null &&
        pruned !== "" &&
        !(Array.isArray(pruned) && pruned.length === 0) &&
        !(typeof pruned === "object" && !Array.isArray(pruned) && Object.keys(pruned).length === 0)
      ) {
        cleaned[key] = pruned;
      }
    }
    return cleaned;
  }

  return typeof value === "string" ? value.trim() : value;
}

/**
 * Builds the structured SendMyForm appointment request payload
 * from the validated booking form state.
 */
export function buildBookingPayload(formData) {
  const resolvedLocality =
    formData.locality === "Other Patna Locality" && formData.customLocality.trim()
      ? `Other (${formData.customLocality.trim()})`
      : formData.locality;

  const rawPayload = {
    formType: FORM_CONFIG.formType,
    submissionStatus: FORM_CONFIG.submissionStatus,
    // Standard top-level summary fields help SendMyForm notifications read cleanly
    name: formData.fullName,
    email: formData.email,
    phone: formData.phone,
    subject: `SAJNA Appointment Request — ${formData.occasion} (${formData.preferredDate})`,
    customer: {
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
    },
    booking: {
      services: formData.services,
      occasion: formData.occasion,
      numberOfPeople: Number(formData.numberOfPeople) || 1,
      preferredDate: formData.preferredDate,
      preferredTime: formData.preferredTime,
      alternativeTime: formData.alternativeTime,
      locationType: formData.locationType,
      locality: resolvedLocality,
      fullAddress: formData.fullAddress,
      additionalInstructions: formData.additionalInstructions,
    },
  };

  return pruneEmptyFields(rawPayload);
}

/**
 * Converts a structured payload into multipart/form-data as a documented
 * compatibility fallback if a JSON fetch encounters a CORS preflight block.
 */
function buildMultipartFallbackBody(payload) {
  const formData = new FormData();
  formData.append("formType", payload.formType);
  formData.append("submissionStatus", payload.submissionStatus);
  formData.append("name", payload.customer.fullName);
  formData.append("phone", payload.customer.phone);
  if (payload.customer.email) {
    formData.append("email", payload.customer.email);
  }
  formData.append("services", payload.booking.services.join(", "));
  formData.append("occasion", payload.booking.occasion);
  formData.append("numberOfPeople", String(payload.booking.numberOfPeople));
  formData.append("preferredDate", payload.booking.preferredDate);
  formData.append("preferredTime", payload.booking.preferredTime);
  if (payload.booking.alternativeTime) {
    formData.append("alternativeTime", payload.booking.alternativeTime);
  }
  formData.append("locationType", payload.booking.locationType);
  formData.append("locality", payload.booking.locality);
  formData.append("fullAddress", payload.booking.fullAddress);
  if (payload.booking.additionalInstructions) {
    formData.append("additionalInstructions", payload.booking.additionalInstructions);
  }
  formData.append("payloadJson", JSON.stringify(payload));
  return formData;
}

/**
 * Submits an appointment request payload to the configured SendMyForm endpoint.
 * Note: A successful submission records the request for manual review and
 * confirmation by the SAJNA team; it does not confirm an appointment slot.
 */
export async function submitBooking(payload) {
  const endpoint = FORM_CONFIG.sendMyFormEndpoint;

  if (!endpoint || !isFormEndpointConfigured()) {
    throw new Error(
      "Appointment request endpoint is not configured yet. Please set VITE_SENDMYFORM_ENDPOINT with your SendMyForm ID."
    );
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let errorDetail = "";
      try {
        const errorJson = await response.json();
        errorDetail = errorJson?.message || errorJson?.error || "";
      } catch {
        // Response body was not JSON
      }
      throw new Error(
        errorDetail || "Unable to submit your appointment request right now. Please try again."
      );
    }

    return response;
  } catch (error) {
    // Only attempt multipart/form-data fallback on browser network/CORS TypeErrors
    if (error instanceof TypeError) {
      const fallbackResponse = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: buildMultipartFallbackBody(payload),
      });

      if (!fallbackResponse.ok) {
        throw new Error(
          "Unable to submit your appointment request right now. Please check your connection and try again.",
          { cause: error }
        );
      }

      return fallbackResponse;
    }

    throw error;
  }
}
