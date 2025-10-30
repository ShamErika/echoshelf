import React from "react";
import "../style.css";

const EndSection: React.FC = () => {
  return (
    <section className="end-section" aria-labelledby="end-cta-title">
      <div className="end-media">
        <img
          src="/images/endsection.jpg"
          alt="Memory journey visual"
          className="end-media__img"
        />
        <div className="end-media__overlay" />
        <div className="end-content">
          <h2 id="end-cta-title" className="end-title">
            Start your memory
            <br />
            journey today
          </h2>
          <p className="end-subtitle">
            Create digital time capsules that preserve your most meaningful
            moments and connect you with your future self.
          </p>
          <div className="end-actions">
            <button className="btn btn--primary" aria-label="Create capsule">
              Create capsule
            </button>
            <button className="btn btn--ghost" aria-label="Learn more">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EndSection;
