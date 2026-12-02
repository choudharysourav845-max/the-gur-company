
import React from "react";
import journeyImage from "../../../assets/OurJurney.jpg";
import "./OurJourney.css";

const OurJourney = () => {
  return (
    <section className="our-journey-section">
      <div className="our-journey-container">

        <div className="our-journey-image">
          <img
            src={journeyImage}
            alt="Traditional jaggery making"
          />
        </div>

        <div className="our-journey-content">
          <span>OUR JOURNEY</span>

          <h2>A Sweet Journey Rooted in Tradition</h2>

          <p>
            Every great story begins with a simple idea.
            Our journey celebrates the goodness of nature,
            the richness of tradition and the sweetness
            of authentic jaggery.
          </p>

          <p>
            We believe that natural sweetness brings
            people closer to the flavours and traditions
            that make every moment special.
          </p>

          <div className="journey-highlight">
            Pure Goodness. Traditional Taste. Natural Sweetness.
          </div>
        </div>

      </div>
    </section>
  );
};

export default OurJourney;
