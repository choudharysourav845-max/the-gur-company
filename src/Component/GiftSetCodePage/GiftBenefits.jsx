import React from "react";
import { FaLeaf, FaGift, FaHeart } from "react-icons/fa";
import "./GiftBenefits.css";

const benefits = [
  {
    icon: <FaLeaf />,
    title: "Naturally Good",
    description:
      "Made with natural jaggery goodness for a thoughtful and wholesome gift.",
  },
  {
    icon: <FaGift />,
    title: "Beautifully Presented",
    description:
      "Every gift set is thoughtfully curated and beautifully packed.",
  },
  {
    icon: <FaHeart />,
    title: "Made to Share",
    description:
      "Share happiness, sweetness and meaningful moments with your loved ones.",
  },
];

const GiftBenefits = () => {
  return (
    <section className="gift-benefits">
      <div className="gift-benefits-heading">
        <span>THE GUR DIFFERENCE</span>
        <h2>Why Gift Our Gur?</h2>
        <p>
          More than just a gift, it's a little sweetness
          wrapped with love.
        </p>
      </div>

      <div className="gift-benefits-grid">
        {benefits.map((item, index) => (
          <div className="gift-benefit-card" key={index}>
            <div className="gift-benefit-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GiftBenefits;