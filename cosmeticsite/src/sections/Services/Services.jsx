import { CheckIcon, SparkleIcon } from "../../components/Icons/Icons";
import { SERVICES_DATA } from "../../data/servicesData";
import "./Services.css";

export default function Services({ selectedServices = [], onToggleService, onRequestServices }) {
  const handleSelectAndScroll = (serviceName) => {
    if (!selectedServices.includes(serviceName)) {
      onToggleService(serviceName);
    }
    if (onRequestServices) {
      onRequestServices();
    }
  };

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="services-header">
          <div>
            <span className="section-eyebrow">
              <SparkleIcon size={15} />
              Curated Beauty Menu
            </span>
            <h2 className="section-title">Services Tailored for Every Celebration</h2>
            <p className="section-subtitle">
              Select one or multiple services below to pre-fill your appointment request. Every
              session is fulfilled with sanitized kits, premium products, and attentive care.
            </p>
          </div>

          {selectedServices.length > 0 && (
            <div className="services-selection-pill">
              <span>
                <strong>{selectedServices.length}</strong>{" "}
                {selectedServices.length === 1 ? "service" : "services"} added
              </span>
              <a href="#booking" className="btn btn-primary services-pill-btn">
                Continue to Request
              </a>
            </div>
          )}
        </div>

        <div className="services-editorial-strip">
          <div className="services-strip-media">
            <img
              src="/images/skincare-ritual.jpg"
              alt="Luxury skincare oils, jasmine gajra, silk drape, and makeup brushes"
            />
          </div>
          <div className="services-strip-copy">
            <span className="services-strip-tag">Skin-First Preparation</span>
            <h3>Calm, unhurried beauty rituals without salon travel</h3>
            <p>
              Whether you are preparing at home for an intimate haldi or coordinating a bridal suite
              across Patna, our team manages timing, staffing, and product curation seamlessly on
              your behalf.
            </p>
          </div>
          <div className="services-strip-media">
            <img
              src="/images/mehendi-festive.jpg"
              alt="Intricate Indian bridal mehendi with gold bangles and rose petals"
            />
          </div>
        </div>

        <div className="services-grid">
          {SERVICES_DATA.map((service) => {
            const isSelected = selectedServices.includes(service.name);
            return (
              <article
                key={service.id}
                className={`service-card ${isSelected ? "is-selected" : ""}`}
              >
                <div className="service-card-top">
                  <span className="service-category">{service.category}</span>
                  <span className="service-duration">{service.durationNote}</span>
                </div>

                <h3 className="service-name">{service.name}</h3>
                <p className="service-description">{service.description}</p>

                <ul className="service-highlights">
                  {service.highlights.map((item) => (
                    <li key={item}>
                      <CheckIcon size={14} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-card-actions">
                  <button
                    type="button"
                    className={`service-toggle-btn ${isSelected ? "is-active" : ""}`}
                    onClick={() => onToggleService(service.name)}
                    aria-pressed={isSelected}
                  >
                    {isSelected ? (
                      <>
                        <CheckIcon size={15} />
                        Selected for Request
                      </>
                    ) : (
                      "+ Add to Request"
                    )}
                  </button>

                  <a
                    href="#booking"
                    className="service-quick-link"
                    onClick={() => handleSelectAndScroll(service.name)}
                  >
                    Request Now
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
