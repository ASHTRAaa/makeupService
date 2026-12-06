import { WhatsAppIcon } from "../Icons/Icons";
import "./WhatsAppButton.css";

const WHATSAPP_NUMBER = "918228946317";

export default function WhatsAppButton({ selectedServices = [] }) {
  const message =
    selectedServices.length > 0
      ? `Hello SAJNA, I would like to inquire about these beauty services: ${selectedServices.join(", ")}.`
      : "Hello SAJNA, I would like to inquire about your beauty services and request an appointment.";

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with SAJNA on WhatsApp (+91 8228946317)"
    >
      <span className="whatsapp-float-icon">
        <WhatsAppIcon size={24} />
      </span>
      <span className="whatsapp-float-label">WhatsApp Us</span>
    </a>
  );
}
