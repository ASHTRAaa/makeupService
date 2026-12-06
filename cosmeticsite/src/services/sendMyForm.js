import { FORM_CONFIG, isFormEndpointConfigured } from "../config/formConfig";

/**
 * Removes empty strings and nullish values so only populated
 * booking details are transmitted as flat top-level fields.
 */
function pruneEmptyFields(record) {
  const cleaned = {};
  for (const [key, value] of Object.entries(record)) {
    if (value === undefined || value === null) continue;
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (!trimmed) continue;
      cleaned[key] = trimmed;
      continue;
    }
    cleaned[key] = value;
  }
  return cleaned;
}

/**
 * Builds a flat, SendMyForm-friendly appointment request payload containing
 * every field collected across Steps 1 to 4 (no nested objects that stringify
 * as [object Object]).
 */
export function buildBookingPayload(formData) {
  const resolvedLocality =
    formData.locality === "Other Patna Locality" && formData.customLocality.trim()
      ? `Other (${formData.customLocality.trim()})`
      : formData.locality;

  const servicesText = Array.isArray(formData.services)
    ? formData.services.filter(Boolean).join(", ")
    : String(formData.services || "");

  const peopleCount = Number(formData.numberOfPeople) || 1;
  const altTime = formData.alternativeTime?.trim();
  const email = formData.email?.trim();
  const instructions = formData.additionalInstructions?.trim();

  const summaryLines = [
    `Services: ${servicesText}`,
    `Occasion: ${formData.occasion}`,
    `Number of People: ${peopleCount}`,
    `Preferred Date: ${formData.preferredDate}`,
    `Preferred Time: ${formData.preferredTime}`,
    altTime ? `Alternative Time: ${altTime}` : null,
    `Location Preference: ${formData.locationType}`,
    `Patna Locality: ${resolvedLocality}`,
    `Full Address: ${formData.fullAddress.trim()}`,
    `Customer Name: ${formData.fullName.trim()}`,
    `Mobile Number: ${formData.phone.trim()}`,
    email ? `Email: ${email}` : null,
    instructions ? `Additional Instructions: ${instructions}` : null,
    `Status: ${FORM_CONFIG.submissionStatus}`,
  ].filter(Boolean);

  const rawPayload = {
    formType: FORM_CONFIG.formType,
    submissionStatus: FORM_CONFIG.submissionStatus,
    subject: `SAJNA Appointment Request — ${formData.occasion} (${formData.preferredDate})`,
    name: formData.fullName,
    phone: formData.phone,
    email: formData.email,
    services: servicesText,
    occasion: formData.occasion,
    numberOfPeople: peopleCount,
    preferredDate: formData.preferredDate,
    preferredTime: formData.preferredTime,
    alternativeTime: formData.alternativeTime,
    locationType: formData.locationType,
    locality: resolvedLocality,
    fullAddress: formData.fullAddress,
    additionalInstructions: formData.additionalInstructions,
    message: summaryLines.join("\n"),
  };

  return pruneEmptyFields(rawPayload);
}

/**
 * Converts a flat payload into multipart/form-data as a documented
 * compatibility fallback if a JSON fetch encounters a CORS preflight block.
 */
function buildMultipartFallbackBody(payload) {
  const formData = new FormData();
  for (const [key, value] of Object.entries(payload)) {
    formData.append(key, String(value));
  }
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
