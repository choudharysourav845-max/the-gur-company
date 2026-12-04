
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ProductSlider.css";

// Product Images
import syrup from "../../assets/syrup.png";
import powder from "../../assets/powder.png";
import cubes from "../../assets/cubes.png";
import syrupImage from "../../assets/syrup.png";
import powderImage from "../../assets/powder.png";
import cubesImage from "../../assets/cubes.png";
import { useCart } from "../../context/CartContext";

// Products
const products = [
  {
    id: 1,
    name: "Golden Jaggery Syrup",
    price: 299,
    imagePath: syrupImage,
    role: "Business Program",
    image: syrup,
    theme: "dark",
  },
  {
    id: 2,
    name: "Organic Jaggery Powder",
    price: 199,
    imagePath: powderImage,
    role: "Lead Nutrition Specialist",
    image: powder,
    theme: "cream",
  },
  {
    id: 3,
    name: "Classic Jaggery Cubes",
    price: 249,
    imagePath: cubesImage,
    role: "Head Culinary Designer",
    image: cubes,
    theme: "cream",
  },
];

function ProductSection() {
  const [active, setActive] = useState(1);
  const [favorites, setFavorites] = useState([]);
  const { addItem } = useCart();

  // Next Slide
  const nextSlide = () => {
    setActive((prev) => (prev + 1) % products.length);
  };

  // Previous Slide
  const prevSlide = () => {
    setActive(
      (prev) => (prev - 1 + products.length) % products.length
    );
  };

  // Select Slide
  const selectSlide = (index) => {
    setActive(index);
  };

  // Favourite
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="product-section">

      {/* Heading */}
      <div className="product-heading">

        <h2>Curated For Discerning Palates</h2>

        <p>
          At GreenBite, every meal is a result of teamwork.
          Our chefs, nutritionists, and wellness specialists
          collaborate to bring you food that's not only
          delicious but also deeply nourishing. We believe
          in combining creativity, science, and compassion
          — so you can enjoy food that fits fuels happiness.
        </p>

        {/* View All Button */}
        <Link className="view-btn" to="/shop">
          View All Products

          <span className="view-icon">
            <svg viewBox="0 0 24 24">
              <path d="M7 17L17 7M7 7H17V17" />
            </svg>
          </span>
        </Link>

      </div>

      {/* Product Slider */}
      <div className="product-slider">

        {[-2, -1, 0, 1, 2].map((offset) => {

          const index =
            (active + offset + products.length) % products.length;

          const product = products[index];
          const selected = offset === 0;

          return (
            <div
              key={offset}
              className={`product-card ${
                selected ? "selected" : product.theme
              }`}
              style={{
                "--offset": offset,
              }}
            >

              {/* Top Right Arrow */}
              <button
                className="product-arrow"
                onClick={() => selectSlide(index)}
                aria-label="Select product"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M7 7H17V17" />
                </svg>
              </button>

              {/* Product Image */}
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    console.error(
                      "Image not found:",
                      product.image
                    );
                  }}
                />
              </div>

              {/* Product Details */}
              <div className="product-info">

                <div className="product-text">
                  <h3>{product.name}</h3>
                  <p>{product.role}</p>
                </div>

                {selected && (
                  <button
                    type="button"
                    className="product-cart-btn"
                    onClick={() =>
                      addItem({
                        id: `slider-${product.id}`,
                        name: product.name,
                        price: product.price,
                        image: product.imagePath,
                      })
                    }
                  >
                    Add to Cart
                  </button>
                )}

                {/* Heart Icon */}
                <button
                  className={`heart-btn ${
                    favorites.includes(product.id) ? "liked" : ""
                  }`}
                  onClick={() => toggleFavorite(product.id)}
                  aria-label="Add to favorites"
                >
                  {favorites.includes(product.id) ? "♥" : "♡"}
                </button>

              </div>

            </div>
          );
        })}

      </div>

      {/* Bottom Slider Controls */}
      <div className="slider-controls">

        <button
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <svg viewBox="0 0 24 24">
            <path d="M15 18L9 12L15 6" />
          </svg>
        </button>

        <span>
          {String(active + 1).padStart(2, "0")}
        </span>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <svg viewBox="0 0 24 24">
            <path d="M9 18L15 12L9 6" />
          </svg>
        </button>

      </div>

    </section>
  );
}

export default ProductSection;
