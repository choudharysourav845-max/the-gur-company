
import React from "react";
import {
  FaLeaf,
  FaJar,
  FaHeartPulse,
  FaFaceSmile
} from "react-icons/fa6";

import "./WhyChooseus.css";

const benefits = [
  {
    icon: <FaLeaf />,
    title: "100% Natural",
    description: "Pure jaggery, nothing else."
  },
  {
    icon: <FaJar />,
    title: "Traditional Goodness",
    description: "A taste of our heritage."
  },
  {
    icon: <FaHeartPulse />,
    title: "A Natural Choice",
    description: "Simple sweetness for everyday use."
  },
  {
    icon: <FaFaceSmile />,
    title: "Everyday Delight",
    description: "Sweetness for every moment."
  }
];

function WhyChoose() {
  return (
    <section className="why-choose-section" id="why-choose-us">

      <div className="why-choose-container">

        {/* Heading */}
        <div className="why-heading">

          <div className="heading-line"></div>

          <div className="heading-content">
            <span>OUR GOODNESS</span>
            <h2>Why Choose Us?</h2>
            <p>Goodness in every spoon</p>
          </div>

          <div className="heading-line"></div>

        </div>

        {/* Benefits */}
        <div className="benefits-grid">

          {benefits.map((item, index) => (
            <div className="benefit-card" key={index}>

              <div className="benefit-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChoose;
