import { CheckIcon, ShieldIcon, SparkleIcon } from "../../components/Icons/Icons";
import "./WhySajna.css";

const PILLARS = [
  {
    title: "Curated Specialist Assignment",
    description:
      "You never have to compare profiles or guess who to pick—our management team assigns the right in-house specialist for your look and occasion.",
  },
  {
    title: "Sanitized & Single-Use Hygiene",
    description:
      "Fresh disposable applicators, disinfected brushes, and authentic skin-safe cosmetics prepared specifically for home and venue visits.",
  },
  {
    title: "Group & Family Readiness",
    description:
      "Booking for a bride plus sisters, mother, or guests? Specify the headcount once and we coordinate the right support seamlessly.",
  },
  {
    title: "Local Patna Punctuality",
    description:
      "From Boring Road and Kankarbagh to Bailey Road and Danapur, our team plans travel buffers carefully around Patna traffic and muhurat timings.",
  },
];

export default function WhySajna() {
  return (
    <section id="why-sajna" className="why-section">
      <div className="container why-grid">
        <div className="why-intro">
          <span className="section-eyebrow">
            <SparkleIcon size={15} />
            Customer Trust
          </span>
          <h2 className="section-title">Calm Coordination, Thoughtful Standards</h2>
          <p className="why-lead">
            Instead of an overwhelming marketplace, SAJNA operates as a single accountable service.
            One team handles quality, scheduling, and confirmation from your first request to final
            touch-up.
          </p>

          <div className="why-notice-box">
            <ShieldIcon size={20} />
            <div>
              <strong>Important Appointment Policy</strong>
              <p>
                Dates and times selected in our form represent your preference. Every appointment is
                manually verified and confirmed by the SAJNA team before scheduling.
              </p>
            </div>
          </div>
        </div>

        <div className="why-pillars">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="why-card">
              <div className="why-card-icon">
                <CheckIcon size={16} />
              </div>
              <div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
