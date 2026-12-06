import { useState } from "react";
import { ChevronDownIcon, SparkleIcon } from "../../components/Icons/Icons";
import { FAQ_DATA } from "../../data/faqData";
import "./FAQ.css";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="faq-section">
      <div className="container faq-layout">
        <div className="faq-intro">
          <span className="section-eyebrow">
            <SparkleIcon size={15} />
            Good to Know
          </span>
          <h2 className="section-title">Appointment Request Questions</h2>
          <p className="section-subtitle">
            Clear answers about how our manual confirmation process, multi-person bookings, and
            Patna doorstep visits work.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span>{item.question}</span>
                  <ChevronDownIcon size={18} />
                </button>
                {isOpen && <div className="faq-answer">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
