import { SparkleIcon } from "../../components/Icons/Icons";
import "./HowItWorks.css";

const STEPS = [
  {
    number: "01",
    title: "Select Services & Occasion",
    description:
      "Pick one or more beauty services, tell us your occasion, and specify how many people need styling.",
  },
  {
    number: "02",
    title: "Share Preferred Timing & Patna Address",
    description:
      "Indicate your preferred date, time window, and whether you want service at home or another Patna venue.",
  },
  {
    number: "03",
    title: "Manual Review by SAJNA",
    description:
      "Our owner reviews your request, checks specialist schedules, and assigns the best-fit team for your event.",
  },
  {
    number: "04",
    title: "Personal Confirmation Call",
    description:
      "We reach out directly to confirm your final appointment details—no guesswork or automated overbooking.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="how-section">
      <div className="container">
        <div className="how-header">
          <span className="section-eyebrow">
            <SparkleIcon size={15} />
            Appointment Process
          </span>
          <h2 className="section-title">How SAJNA Coordinates Your Request</h2>
          <p className="section-subtitle">
            Every booking begins as a curated request. We keep coordination personal so your
            celebration day runs smoothly without scheduling conflicts.
          </p>
        </div>

        <div className="how-grid">
          {STEPS.map((step) => (
            <div key={step.number} className="how-card">
              <span className="how-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
