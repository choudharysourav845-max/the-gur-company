import { Link } from "react-router-dom";
import "./PrivacyHero.css";

const PrivacyHero = () => {
  return (
    <section className="privacy-hero">
      <div className="privacy-hero-content">
        <span>THE GUR COMPANY</span>
        <h1>Privacy Policy</h1>
        <p>
          Your privacy matters to us. Learn how we collect,
          use and protect your personal information.
        </p>

        <div className="privacy-breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Privacy Policy</span>
        </div>
      </div>
    </section>
  );
};

export default PrivacyHero;