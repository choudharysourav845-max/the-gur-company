
import React from "react";
import wishlistBag from "../../assets/wishlist-bag.png";
import "./WishlistHero.css";

const Wishlist = () => {
  return (
    <section className="wishlist-hero">
      <div className="wishlist-container">

        <div className="wishlist-content">
          <span className="wishlist-tag">THE GUR COMPANY</span>

          <h1>My Wishlist</h1>

          <p>
            Your favourite natural goodness, all saved in one place.
          </p>

          <div className="wishlist-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Wishlist</span>
          </div>
        </div>

        <div className="wishlist-image">
          <img
            src={wishlistBag}
            alt="Wishlist Shopping Bag"
          />
        </div>

      </div>
    </section>
  );
};

export default Wishlist;
