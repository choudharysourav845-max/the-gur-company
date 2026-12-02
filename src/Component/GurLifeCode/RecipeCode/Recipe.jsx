
import React from "react";
import { Link } from "react-router-dom";
import "./Recipe.css";

const RecipeHero = () => {
  return (
    <section className="recipe-hero">
      <div className="recipe-hero-container">

        <div className="recipe-hero-content">
          <span>THE GUR COMPANY</span>

          <h1>Recipes</h1>

          <p>
            Discover delicious recipes made with
            the natural sweetness of jaggery.
          </p>

          <div className="recipe-hero-line"></div>

          <div className="recipe-breadcrumb">
            <Link to="/">Home</Link> / Gur Life / Recipes
          </div>
        </div>

      </div>
    </section>
  );
};

export default RecipeHero;
