/**
 * SendMyForm endpoint configuration.
 * Reads the form submission URL strictly from Vite environment variables.
 */
export const FORM_CONFIG = {
  sendMyFormEndpoint: import.meta.env.VITE_SENDMYFORM_ENDPOINT?.trim() || "",
  formType: "SAJNA_APPOINTMENT_REQUEST",
  submissionStatus: "PENDING_MANUAL_CONFIRMATION",
};

/**
 * Checks whether a usable SendMyForm endpoint is configured.
 * Rejects empty values or the unedited placeholder template.
 */
export function isFormEndpointConfigured() {
  const endpoint = FORM_CONFIG.sendMyFormEndpoint;
  return Boolean(endpoint) && !endpoint.includes("YOUR_FORM_ID");
}
