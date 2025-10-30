import React from "react";
import "../style.css";

const Steps: React.FC = () => {
  return (
    <section className="steps-section" id="steps">
      <h2 className="steps-main-title">How to Begin Your EchoShelf Journey</h2>

      {/* Step 1 */}
      <div className="step-container">
        <div className="step-text">
          <h4 className="step-id">01</h4>
          <h5 className="step-title">Create capsule</h5>
          <h6 className="step-subtitle">Begin</h6>
          <h2 className="step-heading">Upload your first memory</h2>
          <p className="step-description">
            Select content and choose a future unlock date. Your memory waits
            silently, ready to surprise you.
          </p>
          <button className="cta-btn">Start creating</button>
        </div>
        <div className="step-image">
          <img src="/images/step1.jpg" alt="Step 1" />
        </div>
      </div>

      {/* Step 2 */}
      <div className="step-container reverse">
        <div className="step-text">
          <h4 className="step-id">02</h4>
          <h5 className="step-title">Set privacy</h5>
          <h6 className="step-subtitle">Protect</h6>
          <h2 className="step-heading">Control who can view your capsule</h2>
          <p className="step-description">
            Decide between private storage or shared memories with selected
            friends. You’re in control of your moments.
          </p>
          <button className="cta-btn">Set privacy</button>
        </div>
        <div className="step-image">
          <img src="/images/step2.jpg" alt="Step 2" />
        </div>
      </div>

      {/* Step 3 */}
      <div className="step-container">
        <div className="step-text">
          <h4 className="step-id">03</h4>
          <h5 className="step-title">Unlock moment</h5>
          <h6 className="step-subtitle">Anticipate</h6>
          <h2 className="step-heading">Experience your preserved memories</h2>
          <p className="step-description">
            When the time arrives, open your capsule and relive the emotion of
            your preserved moments.
          </p>
          <button className="cta-btn">Unlock memories</button>
        </div>
        <div className="step-image">
          <img src="/images/step3.jpg" alt="Step 3" />
        </div>
      </div>
    </section>
  );
};

export default Steps;
