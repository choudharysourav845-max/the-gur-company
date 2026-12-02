
import React, { useState } from "react";
import "./CustomerReviews.css";

const reviews = [
  {
    name: "Priya Sharma",
    location: "California, USA",
    rating: 5,
    title: "Amazing Natural Taste!",
    message: "The quality and taste are amazing. It reminds me of traditional homemade jaggery.",
    initials: "PS",
  },
  {
    name: "Rahul Mehta",
    location: "New York, USA",
    rating: 5,
    title: "Excellent Quality",
    message: "Loved the product quality and packaging. Definitely worth trying!",
    initials: "RM",
  },
  {
    name: "Ananya Verma",
    location: "Texas, USA",
    rating: 5,
    title: "Simply Wonderful!",
    message: "A wonderful experience. The natural taste makes it special.",
    initials: "AV",
  },
  {
    name: "Aarav Singh",
    location: "Florida, USA",
    rating: 5,
    title: "Highly Recommended",
    message: "Beautiful packaging and a lovely traditional taste.",
    initials: "AS",
  },
  {
    name: "Neha Kapoor",
    location: "Chicago, USA",
    rating: 5,
    title: "Loved It!",
    message: "A great product with authentic taste. Will order again!",
    initials: "NK",
  },
];

const CustomerReviews = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const visibleReviews = [0, 1, 2].map(
    (offset) => reviews[(current + offset) % reviews.length]
  );

  return (
    <section className="customer-reviews">

      <div className="customer-heading">
        <span>HAPPY CUSTOMERS</span>
        <h2>What Our Customers Say</h2>
        <p>Real experiences and sweet words from our customers.</p>
      </div>

      <div className="customer-slider">

        <button className="slider-arrow" onClick={prevSlide}>
          &#10094;
        </button>

        <div className="customer-grid" key={current}>
          {visibleReviews.map((review) => (
            <div className="customer-card" key={review.name}>

              <div className="customer-profile">
                <div className="customer-avatar">
                  {review.initials}
                </div>

                <div>
                  <h4>{review.name}</h4>
                  <span>{review.location}</span>
                </div>
              </div>

              <div className="customer-stars">
                {"★".repeat(review.rating)}
              </div>

              <h3>{review.title}</h3>
              <p>{review.message}</p>

              <div className="verified-review">
                ✓ Customer Review
              </div>

            </div>
          ))}
        </div>

        <button className="slider-arrow" onClick={nextSlide}>
          &#10095;
        </button>

      </div>

    </section>
  );
};

export default CustomerReviews;
