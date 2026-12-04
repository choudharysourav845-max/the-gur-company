import { Link } from "react-router-dom";
import "./GiftHero.css";

const GiftHero = () => {
  return (
    <section className="gift-hero">
      <div className="gift-hero-content">
        <span>THE GUR COMPANY</span>

        <h1>Celebrate Sweet Moments</h1>

        <p>
          Thoughtfully curated jaggery gift sets to make
          every occasion a little sweeter.
        </p>

        <div className="gift-breadcrumb">
          <Link to="/">Home</Link>
          <i>/</i>
          <span aria-current="page">Gift Sets</span>
        </div>
      </div>
    </section>
  );
};

export default GiftHero;