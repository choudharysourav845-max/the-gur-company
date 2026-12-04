
import React from "react";
import "./HeroSection.css";

import syrupProductImage from "../../../assets/right-bg.png";
import syrupImage from "../../../assets/syrup.png";
import { useCart } from "../../../context/CartContext";

function JaggerySyrupHero() {
  const { addItem } = useCart();
  const product = {
    id: "jaggery-syrup",
    name: "Golden Jaggery Syrup",
    price: 299,
    image: syrupImage,
  };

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

          <button
            type="button"
            className="syrup-shop-btn"
            onClick={() => addItem(product)}
          >
            Add to Cart
            <span>→</span>
          </button>

        </div>

      </div>
    </section>
  );
}

export default JaggerySyrupHero;
