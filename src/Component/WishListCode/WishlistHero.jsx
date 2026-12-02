import React from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import "./WishlistHero.css";

const WishlistHero = () => {
  return (
    <section className="wishlist-hero">
      <div className="wishlist-hero-container">
        <div className="wishlist-hero-content">
          <span>THE GUR COMPANY</span>
          <h1>My Wishlist</h1>
          <p>Your favourite natural goodness, all saved in one place.</p>
          <div className="wishlist-breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Wishlist</span>
          </div>
        </div>
        <div className="wishlist-hero-mark" aria-hidden="true">
          <FaHeart />
        </div>
      </div>
    </section>
  );
};

export default WishlistHero;