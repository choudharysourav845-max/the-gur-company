
import React from "react";
import "./HeroSection.css";

import syrupProductImage from "../../../assets/right-bg.png";

function JaggerySyrupHero() {
  return (
    <section className="syrup-hero">
      <div className="syrup-hero-glow" aria-hidden="true" />
      <img className="syrup-hero-product" src={syrupProductImage} alt="" />
      <div className="syrup-hero-container">

        <div className="syrup-hero-content">

          <span className="syrup-label">
            GUR COLLECTION
          </span>

          <h1>
            Jaggery
            <span>Syrup</span>
          </h1>

          <h3>Pure Goodness. Natural Sweetness.</h3>

          <p>
            Experience the rich and traditional sweetness
            of natural jaggery syrup. Perfect for your
            favourite drinks, desserts and everyday recipes.
          </p>

          <a href="#" className="syrup-shop-btn">
            Shop Now
            <span>→</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default JaggerySyrupHero;
