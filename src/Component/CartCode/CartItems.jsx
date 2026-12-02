
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./CartItems.css";
import powderImage from "../../assets/Jaggery-powder.jpg";
import cubesImage from "../../assets/Jaggery-cubes.jpg";
import blockImage from "../../assets/Jaggery-block.jpg";

const initialItems = [
  {
    id: 1,
    name: "Pure Jaggery Powder",
    price: 199,
    image: powderImage,
    quantity: 1,
  },
  {
    id: 2,
    name: "Organic Jaggery Cubes",
    price: 249,
    image: cubesImage,
    quantity: 1,
  },
  {
    id: 3,
    name: "Natural Jaggery Block",
    price: 149,
    image: blockImage,
    quantity: 1,
  },
];

const CartItems = () => {
  const [items, setItems] = useState(initialItems);

  const updateQuantity = (id, amount) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <section className="cart-items-section">
      <div className="cart-items-container">
        <div className="cart-items-left">
          <div className="cart-items-heading">
            <h2>Your Cart</h2>
            <span>{itemCount} {itemCount === 1 ? "Item" : "Items"}</span>
          </div>

          {items.length > 0 ? (
            items.map((item) => (
              <div className="cart-product" key={item.id}>
                <div className="cart-product-image">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="cart-product-details">
                  <h3>{item.name}</h3>
                  <p className="cart-product-price">₹{item.price}</p>

                  <div className="cart-product-actions">
                    <div className="quantity-control">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        −
                      </button>
                      <span aria-live="polite">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="cart-line-total">
                  ₹{item.price * item.quantity}
                </div>
              </div>
            ))
          ) : (
            <div className="cart-items-empty">
              <h3>Your Cart is Empty</h3>
              <p>Add some natural goodness to your cart!</p>
              <Link to="/jaggery-powder">Continue Shopping</Link>
            </div>
          )}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>₹{subtotal}</strong>
          </div>

          <button className="checkout-btn" disabled={!items.length}>
            Proceed to Checkout
          </button>

          <Link to="/jaggery-powder" className="continue-shopping">
            ← Continue Shopping
          </Link>
        </aside>
      </div>
    </section>
  );
};

export default CartItems;
