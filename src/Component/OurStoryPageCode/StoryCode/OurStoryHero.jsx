
import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import "./OurStoryHero.css";

const OurStoryHero = () => {
  return (
    <section className="our-story-hero">
      <div className="our-story-hero-content">
        <span>THE GUR COMPANY</span>
        <h1>Our Story</h1>
        <p>Rooted in Tradition, Sweetened by Nature.</p>
        <div className="story-line"></div>
        <Link className="story-cta" to="/jaggery-powder">
          Explore Our Collection
          <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};

export default OurStoryHero;
