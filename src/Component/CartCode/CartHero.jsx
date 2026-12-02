
import React from "react";
import { Link } from "react-router-dom";
import { FaBagShopping } from "react-icons/fa6";
import "./CartHero.css";

const CartHero = () => {
  return (
    <section className="cart-hero">
      <div className="cart-hero-container">
        <div className="cart-hero-content">
          <span>THE GUR COMPANY</span>
          <h1>My Shopping Cart</h1>
          <p>Goodness you've picked, all in one place.</p>
          <div className="cart-breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Shopping Cart</span>
          </div>
        </div>
        <div className="cart-hero-mark" aria-hidden="true">
          <FaBagShopping />
        </div>
      </div>
    </section>
  );
};

export default CartHero;
