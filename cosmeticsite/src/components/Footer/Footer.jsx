import { MapPinIcon, ShieldIcon } from "../Icons/Icons";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <div className="footer-brand-head">
            <span className="footer-logo-mark">स</span>
            <div>
              <strong className="footer-brand-name">SAJNA</strong>
              <p className="footer-tagline">Curated Bridal &amp; Occasion Beauty Services</p>
            </div>
          </div>
          <p className="footer-description">
            Thoughtfully coordinated doorstep and venue beauty appointments across Patna. Every
            request is personally reviewed and confirmed by our management team before a specialist
            is assigned.
          </p>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li>
              <a href="#services">Available Services</a>
            </li>
            <li>
              <a href="#occasions">Occasions We Serve</a>
            </li>
            <li>
              <a href="#how-it-works">How Booking Works</a>
            </li>
            <li>
              <a href="#booking">Request Appointment</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Service Region &amp; Policy</h4>
          <p className="footer-meta-item">
            <MapPinIcon size={16} />
            <span>Serving homes, hotels &amp; wedding venues across Patna, Bihar</span>
          </p>
          <p className="footer-meta-item">
            <ShieldIcon size={16} />
            <span>Manual owner review &amp; confirmation on every appointment request</span>
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>&copy; {currentYear} SAJNA Beauty Services, Patna. All rights reserved.</span>
        <span>Appointments are confirmed manually after team review.</span>
      </div>
    </footer>
  );
}
