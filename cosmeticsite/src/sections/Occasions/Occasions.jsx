import { ArrowRightIcon, SparkleIcon } from "../../components/Icons/Icons";
import { OCCASIONS_DATA } from "../../data/occasionsData";
import "./Occasions.css";

export default function Occasions({ selectedOccasion, onSelectOccasion }) {
  return (
    <section id="occasions" className="occasions-section">
      <div className="container">
        <div className="occasions-head">
          <span className="section-eyebrow">
            <SparkleIcon size={15} />
            Occasion Discovery
          </span>
          <h2 className="section-title">Designed Around Your Ceremony &amp; Calendar</h2>
          <p className="section-subtitle">
            Choose an occasion to pre-load matching services into your request form, then customize
            every detail for your household or venue.
          </p>
        </div>

        <div className="occasions-grid">
          {OCCASIONS_DATA.map((occasion) => {
            const isSelected = selectedOccasion === occasion.name;
            return (
              <div
                key={occasion.name}
                className={`occasion-card ${isSelected ? "is-selected" : ""}`}
              >
                <span className="occasion-subtitle">{occasion.subtitle}</span>
                <h3 className="occasion-title">{occasion.name}</h3>
                <p className="occasion-desc">{occasion.description}</p>

                <div className="occasion-tags">
                  {occasion.suggestedServices.map((item) => (
                    <span key={item} className="occasion-tag">
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href="#booking"
                  className="occasion-action"
                  onClick={() =>
                    onSelectOccasion({
                      occasionName: occasion.name,
                      servicesList: occasion.suggestedServices,
                    })
                  }
                >
                  <span>Start {occasion.name} Request</span>
                  <ArrowRightIcon size={15} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
