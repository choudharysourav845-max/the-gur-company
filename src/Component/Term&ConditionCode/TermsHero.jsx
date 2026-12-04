import React from "react";
import { Link } from "react-router-dom";
import "./TermsHero.css";

const TermsHero = () => {
  return (
    <section className="terms-hero">
      <div className="terms-hero-content">
        <span>THE GUR COMPANY</span>

        <h1>Terms & Conditions</h1>

        <p>
          Please read our terms carefully to understand
          the guidelines for using our website and services.
        </p>

        <div className="terms-breadcrumb">
          <Link to="/">Home</Link>
          <i>/</i>
          <span aria-current="page">Terms & Conditions</span>
        </div>
      </div>
    </section>
  );
};

export default TermsHero;