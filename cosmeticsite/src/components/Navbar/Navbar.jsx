import { useEffect, useState } from "react";
import {
  CalendarIcon,
  CelebrateIcon,
  HomeIcon,
  ShieldIcon,
  SparkleIcon,
} from "../Icons/Icons";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Occasions", href: "#occasions" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why SAJNA", href: "#why-sajna" },
  { label: "FAQ", href: "#faq" },
];

const MOBILE_TABS = [
  { id: "top", label: "Home", href: "#top", Icon: HomeIcon },
  { id: "services", label: "Services", href: "#services", Icon: SparkleIcon },
  { id: "occasions", label: "Occasions", href: "#occasions", Icon: CelebrateIcon },
  { id: "how-it-works", label: "Process", href: "#how-it-works", Icon: ShieldIcon },
  { id: "booking", label: "Request", href: "#booking", Icon: CalendarIcon, isPrimary: true },
];

export default function Navbar({ selectedCount = 0 }) {
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sectionIds = ["top", "services", "occasions", "how-it-works", "why-sajna", "booking", "faq"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          // Map secondary sections to nearest mobile tab for crisp active highlight
          if (id === "why-sajna" || id === "faq") {
            setActiveSection("how-it-works");
          } else {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="navbar-brand" aria-label="SAJNA Home">
            <span className="navbar-logo-mark">स</span>
            <span className="navbar-brand-text">
              <strong>SAJNA</strong>
              <small>Patna Beauty Studio &amp; Home Visits</small>
            </span>
          </a>

          <nav className="navbar-links" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="navbar-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="navbar-actions">
            <a href="#booking" className="btn btn-primary navbar-cta">
              Request Appointment
              {selectedCount > 0 && <span className="navbar-badge">{selectedCount}</span>}
            </a>

            <a href="#faq" className="navbar-mobile-faq">
              FAQ
            </a>
          </div>
        </div>
      </header>

      <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
        {MOBILE_TABS.map((tab) => {
          const TabIcon = tab.Icon;
          const isActive = activeSection === tab.id;
          return (
            <a
              key={tab.id}
              href={tab.href}
              className={`mobile-nav-item ${isActive ? "is-active" : ""} ${
                tab.isPrimary ? "is-primary" : ""
              }`}
              aria-current={isActive ? "page" : undefined}
              onClick={() => setActiveSection(tab.id)}
            >
              <span className="mobile-nav-icon-wrap">
                <TabIcon size={19} />
                {tab.isPrimary && selectedCount > 0 && (
                  <span className="mobile-nav-badge" aria-label={`${selectedCount} services selected`}>
                    {selectedCount}
                  </span>
                )}
              </span>
              <span className="mobile-nav-label">{tab.label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
