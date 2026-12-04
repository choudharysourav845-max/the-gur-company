
import React from "react";
import jaggeryPowderImage from "../../../assets/Jagger-powder-bg.jpg";
import "./JaggeryPowder.css";
import powderImage from "../../../assets/Jaggery-powder.jpg";
import { useCart } from "../../../context/CartContext";

const JaggeryPowderHero = () => {
  const { addItem } = useCart();
  const product = {
    id: "jaggery-powder",
    name: "Pure Jaggery Powder",
    price: 199,
    image: powderImage,
  };

  return (
    <section className="jaggery-powder-hero">
      <div className="jaggery-powder-container">

        <div className="jaggery-powder-content">
          <span>THE GUR COMPANY</span>

          <h1>
            Natural Sweetness,
            <br />
            <strong>Jaggery Powder</strong>
          </h1>

          <p>
            Bring home the traditional taste of jaggery
            in an easy-to-use powdered form.
            A simple way to add natural sweetness
            to your everyday recipes.
          </p>

          <div className="jaggery-powder-buttons">
            <button
              type="button"
              onClick={() => addItem(product)}
            >
              Add to Cart <span>→</span>
            </button>
          </div>

          <div className="jaggery-powder-breadcrumb">
            Home / Gur Collection / Jaggery Powder
          </div>
        </div>

        <div className="jaggery-powder-image">
          <img
            src={jaggeryPowderImage}
            alt="The Gur Company Jaggery Powder"
          />
        </div>

      </div>
    </section>
  );
};

export default JaggeryPowderHero;
