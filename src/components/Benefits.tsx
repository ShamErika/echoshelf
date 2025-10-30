import React from "react";
import "../style.css";

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: "/images/benefit1.jpg",
      label: "Preserve",
      title: "Keep memories alive forever",
      description: "Store moments that matter most in a secure digital space",
    },
    {
      icon: "/images/benefit2.jpg",
      label: "Connect",
      title: "Share memories across time and distance",
      description: "Send messages to future generations or distant friends",
    },
    {
      icon: "/images/benefit3.jpg",
      label: "Surprise",
      title: "Create unexpected moments of joy",
      description:
        "Design capsules that will delight and surprise your future self",
    },
  ];

  return (
    <section className="benefits-section" id="benefits">
      <div className="benefits-container">
        <p className="benefits-label">Benefits</p>
        <h2 className="benefits-title">Why choose EchoShelf</h2>
        <p className="benefits-subtitle">
          Transform how you preserve and experience memories
        </p>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div className="benefit-card" key={index}>
              <div className="benefit-icon">
                <img
                  src={benefit.icon}
                  alt={benefit.title}
                  className="benefit-image"
                />
              </div>
              <div className="card-content">
                <p className="benefit-label">{benefit.label}</p>
                <h3 className="benefit-heading">{benefit.title}</h3>
                <p className="benefit-description">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
