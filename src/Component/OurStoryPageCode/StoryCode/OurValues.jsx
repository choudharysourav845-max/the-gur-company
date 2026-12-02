
import React from "react";
import {
  FaLeaf,
  FaHeart,
  FaSeedling
} from "react-icons/fa";
import valuesImage from "../../../assets/ourvalue.jpg";
import "./OurValues.css";

const OurValues = () => {
  return (
    <section className="our-values-section">
      <div className="our-values-container">

        <div className="our-values-image">
          <img
            src={valuesImage}
            alt="Natural jaggery products"
          />
        </div>

        <div className="our-values-content">
          <span>WHAT WE BELIEVE</span>
          <h2>Our Values</h2>

          <p className="values-intro">
            Everything we do is inspired by nature,
            tradition and our love for authentic sweetness.
          </p>

          <div className="value-item">
            <div className="value-icon">
              <FaLeaf />
            </div>
            <div>
              <h3>Natural Goodness</h3>
              <p>Celebrating the natural sweetness of jaggery.</p>
            </div>
          </div>

          <div className="value-item">
            <div className="value-icon">
              <FaHeart />
            </div>
            <div>
              <h3>Made with Care</h3>
              <p>Bringing warmth and care into every product.</p>
            </div>
          </div>

          <div className="value-item">
            <div className="value-icon">
              <FaSeedling />
            </div>
            <div>
              <h3>Traditional Roots</h3>
              <p>Keeping the charm of traditional flavours alive.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurValues;
