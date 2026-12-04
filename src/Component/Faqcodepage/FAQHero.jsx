
import { Link } from "react-router-dom";
import "./FAQHero.css";

const FAQHero = () => {
  return (
    <section className="faq-hero">
      <div className="faq-hero-content">
        <span className="faq-hero-subtitle">
          THE GUR COMPANY
        </span>

        <h1>Frequently Asked Questions</h1>

        <p>
          Find answers to common questions about our products,
          orders, shipping and more.
        </p>

        <div className="faq-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>FAQ</span>
        </div>
      </div>
    </section>
  );
};

export default FAQHero;
