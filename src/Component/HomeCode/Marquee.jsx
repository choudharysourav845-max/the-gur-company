import React from "react";
import "./Marquee.css";
import layer2 from "../../assets/layer2.png";

const logos = [
  "VOGUE INDIA",
  "BETTER HOMES",
  "ECONOMIC TIMES",
  "FORBES INDIA",
  "VOGUE INDIA",
  "VOGUE INDIA EGG",
];

function LogoMarquee() {
  return (
    <section className="logo-marquee">
      <div className="marquee-track">

        {[...logos, ...logos].map((logo, index) => (
          <div className="marquee-item" key={index}>

            <img
              src={layer2}
              alt="Logo"
              className="marquee-logo"
            />

            <h3>{logo}</h3>

          </div>
        ))}

      </div>
    </section>
  );
}

export default LogoMarquee;