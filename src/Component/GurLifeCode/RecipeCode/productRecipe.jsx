
import React from "react";
import "./productrecipe.css";

import recipe1 from "../../../assets/recipe-1.jpg";
import recipe2 from "../../../assets/recipe-2.jpg";
import recipe3 from "../../../assets/recipe-3.jpg";
import recipe4 from "../../../assets/recipe-4.jpg";

const recipes = [
  {
    image: recipe1,
    category: "TRADITIONAL SWEET",
    title: "Gur Til Ladoo",
    description:
      "A delicious traditional treat made with jaggery and sesame seeds.",
    time: "20 Minutes"
  },
  {
    image: recipe2,
    category: "DESSERT",
    title: "Jaggery Kheer",
    description:
      "A creamy and delicious dessert with the goodness of jaggery.",
    time: "30 Minutes"
  },
  {
    image: recipe3,
    category: "SWEET TREATS",
    title: "Gur Coconut Barfi",
    description:
      "A delightful combination of coconut and natural sweetness.",
    time: "25 Minutes"
  },
  {
    image: recipe4,
    category: "BREAKFAST",
    title: "Jaggery Pancakes",
    description:
      "Soft and fluffy pancakes with a touch of natural sweetness.",
    time: "15 Minutes"
  }
];

const FeaturedRecipes = () => {
  return (
    <section className="featured-recipes">
      <div className="featured-recipes-container">

        <div className="featured-recipes-heading">
          <span>MADE WITH LOVE & GUR</span>
          <h2>Explore Our Recipes</h2>
          <p>
            Discover delightful recipes made with the
            natural sweetness of jaggery.
          </p>
        </div>

        <div className="recipes-grid">
          {recipes.map((recipe, index) => (
            <div className="recipe-card" key={index}>

              <div className="recipe-card-image">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                />
              </div>

              <div className="recipe-card-content">
                <span className="recipe-category">
                  {recipe.category}
                </span>

                <h3>{recipe.title}</h3>

                <p>{recipe.description}</p>

                <div className="recipe-card-bottom">
                  <span>⏱ {recipe.time}</span>
                  <button type="button">
                    View Recipe →
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedRecipes;