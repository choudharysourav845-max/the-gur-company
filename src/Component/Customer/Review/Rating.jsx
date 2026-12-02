
import React from "react";
import "./Rating.css";

const Rating = () => {
  return (
    <section className="rating-section">

      <div className="rating-left">
        <h2>4.9<span>/5</span></h2>

        <div className="rating-stars">
          ★★★★★
        </div>

        <p>Based on 250+ Happy Customers</p>
      </div>

      <div className="rating-divider"></div>

      <div className="rating-right">
        <span className="rating-tag">CUSTOMER LOVE</span>

        <h3>Sweetness That Speaks For Itself!</h3>

        <p>
          Your love and trust inspire us to bring
          authentic traditional sweetness to every home.
        </p>
      </div>

    </section>
  );
};

export default Rating;
