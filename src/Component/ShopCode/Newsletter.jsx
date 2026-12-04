import React, { useState } from "react";
import { FaPaperPlane } from "react-icons/fa6";
import "./Newsletter.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-content">

        <span className="newsletter-tag">A LITTLE BIT OF SWEETNESS</span>

        <h2>
          Stay Sweet, <span>Stay Connected.</span>
        </h2>

        <p>
          Subscribe to our newsletter for sweet updates, new arrivals,
          recipes and exclusive offers from The Gur Company.
        </p>

        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage("");
            }}
            required
          />

          <button type="submit">
            Subscribe <FaPaperPlane aria-hidden="true" />
          </button>
        </form>

        {message && (
          <div className="newsletter-message" role="status" aria-live="polite">
            {message}
          </div>
        )}

        <small>No spam, just natural sweetness in your inbox.</small>

      </div>
    </section>
  );
};

export default Newsletter;