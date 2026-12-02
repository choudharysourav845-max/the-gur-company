
import React, { useState } from "react";
import "./testimonial.css";
import { FiArrowUpRight } from "react-icons/fi";
import author1 from "../../assets/author1.png";
import author2 from "../../assets/author2.png";

const testimonials = [
  {
    id: 1,
    name: "Delphi, Todd's Bakery",
    title: "Variety of flavors",
    text: "The taste reminded me of my grandmother's kitchen. There's no comparison to what you find in supermarkets.",
    image: author1,
  },
  {
    id: 2,
    name: "Michael, GreenBite",
    title: "Amazing quality",
    text: "Every product tastes fresh and delicious. I really love the quality and the amazing variety of flavors.",
    image: author2,
  },
];

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const visibleCards = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
  ];

  return (
    <section className="testimonial-section">

    

      <div className="container-fluid">

        {/* HEADER */}
        <div className="testimonial-header">

          <div className="testimonial-heading">
            <h2>
              What Our
              <br />
              Customers Say
            </h2>
          </div>

          <div className="testimonial-intro">
            <p>
              At GreenBite, we believe that real wellness begins with
              mindful eating. Food isn't just about satisfying hunger —
              it's about nourishing your body, mind, and soul.
            </p>

            <a href="#shop" className="testimonial-shop-btn">
              <span>Shop Now<FiArrowUpRight /></span>
              
            </a>
          </div>

        </div>

        {/* TESTIMONIAL SLIDER */}
        <div className="testimonial-cards" key={currentIndex}>

          {visibleCards.map((item) => (

            <div className="testimonial-card" key={item.id}>

              <div className="testimonial-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="testimonial-content">

                <div className="testimonial-stars">
                  ★★★★★
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>

                <h4>{item.name}</h4>

              </div>

            </div>

          ))}

        </div>

        {/* SLIDER CONTROLS */}
        <div className="testimonial-controls">

          <button
            className="testimonial-arrow"
            onClick={prevSlide}
            aria-label="Previous testimonial"
          >
            ‹
          </button>

          <div className="testimonial-page">
            0{currentIndex + 1}
          </div>

          <button
            className="testimonial-arrow"
            onClick={nextSlide}
            aria-label="Next testimonial"
          >
            ›
          </button>

        </div>

      </div>

      {/* BOTTOM WAVE */}
      <svg
        className="testimonial-wave testimonial-wave-bottom"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
      >
        <path
          d="M0 48 C40 25 55 55 100 35 S160 15 210 38 S270 55 320 32 S390 20 440 35 S500 55 550 35 S620 22 670 40 S730 55 780 34 S850 20 900 40 S970 55 1020 32 S1090 18 1140 38 S1200 55 1250 32 S1320 18 1370 40 S1410 35 1440 30 L1440 70 L0 70 Z"
          fill="#ffffff"
        />
      </svg>

    </section>
  );
}

export default Testimonials;
