import React from "react";
import "../style.css";

const Discover: React.FC = () => {
  return (
    <section className="discover-section">
      <div className="discover-header">
        <h2 className="discover-title">Discover</h2>
        <h3 className="discover-subtitle">How EchoShelf Works</h3>
        <p className="discover-description">
          Preserve memories with simple and powerful digital tools
        </p>
      </div>

      <div className="discover-grid">
        {/* Card 1 - Tall */}
        <div
          className="discover-card tall"
          style={{ backgroundImage: "url('/images/discover1.jpg')" }}
        >
          <div className="card-content">
            <h4>Create</h4>
            <p>Build your digital time capsule</p>
            <span>Upload photos, videos, and messages for future viewing</span>
          </div>
        </div>

        {/* Card 2 - Short */}
        <div
          className="discover-card short"
          style={{ backgroundImage: "url('/images/discover2.jpg')" }}
        >
          <div className="card-content">
            <h4>Explore</h4>
            <p>Countdown to memories</p>
            <span>Watch your capsule approach its unlock date</span>
          </div>
        </div>

        {/* Card 3 - Tall */}
        <div
          className="discover-card tall"
          style={{ backgroundImage: "url('/images/discover3.jpg')" }}
        >
          <div className="card-content">
            <h4>Themes</h4>
            <p>Design your capsule with unique styles</p>
            <span>Customize backgrounds and animations</span>
          </div>
        </div>

        {/* Card 4 - Short */}
        <div
          className="discover-card short"
          style={{ backgroundImage: "url('/images/discover4.jpg')" }}
        >
          <div className="card-content">
            <h4>Privacy</h4>
            <p>Control who sees your memories</p>
            <span>Choose private or shared capsules with custom settings</span>
          </div>
        </div>

        {/* Card 5 - Tall */}
        <div
          className="discover-card tall"
          style={{ backgroundImage: "url('/images/discover5.jpg')" }}
        >
          <div className="card-content">
            <h4>Community</h4>
            <p>Browse shared memories</p>
            <span>Explore public capsules from around the world</span>
          </div>
        </div>

        {/* Card 6 - Short */}
        <div
          className="discover-card short"
          style={{ backgroundImage: "url('/images/discover6.jpg')" }}
        >
          <div className="card-content">
            <h4>Endless Possibilities</h4>
            <p>Create memories that last forever</p>
            <span>Start now</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Discover;
