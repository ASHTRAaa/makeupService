import { ArrowRightIcon, CalendarIcon, ShieldIcon, SparkleIcon } from "../../components/Icons/Icons";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="section-eyebrow">
            <SparkleIcon size={15} />
            Patna&apos;s Bespoke Beauty Concierge
          </span>

          <h1 className="hero-title">
            Graceful Bridal &amp; Occasion Artistry, <em>Delivered to Your Doorstep</em>
          </h1>

          <p className="hero-lead">
            From luminous bridal glam and organic mehendi to crisp saree draping and calming
            skincare rituals—explore our services, share your preferred date and location in Patna,
            and let our team personally coordinate everything for your celebration.
          </p>

          <div className="hero-actions">
            <a href="#booking" className="btn btn-primary">
              Request an Appointment
              <ArrowRightIcon size={16} />
            </a>
            <a href="#services" className="btn btn-secondary">
              Explore Services
            </a>
          </div>

          <div className="hero-assurances" aria-label="Service assurances">
            <div className="hero-assurance-item">
              <CalendarIcon size={18} />
              <div>
                <strong>Preference-Based Requests</strong>
                <span>Choose your ideal date &amp; time window</span>
              </div>
            </div>
            <div className="hero-assurance-item">
              <ShieldIcon size={18} />
              <div>
                <strong>Personal Owner Confirmation</strong>
                <span>Every request is reviewed &amp; confirmed manually</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-frame">
            <img
              src="/images/hero-bridal.jpg"
              alt="Indian bride with soft radiant bridal makeup and traditional crimson lehenga"
              className="hero-image"
            />
          </div>
          <div className="hero-floating-card">
            <span className="hero-floating-label">At Home or Venue &bull; Patna</span>
            <p className="hero-floating-text">
              Bridal &bull; Party &bull; Mehendi &bull; Hair &bull; Draping &bull; Skincare
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
