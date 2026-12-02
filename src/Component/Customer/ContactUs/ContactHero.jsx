
import React from "react";
import { Link } from "react-router-dom";
import "./ContactHero.css";

const ContactHero = () => {
  return (
    <section className="contact-hero">
      <span>WE'RE HERE FOR YOU</span>

      <h1>Contact Us</h1>

      <p>
        Have a question or need assistance?
        We'd love to hear from you.
      </p>

      <div className="contact-breadcrumb">
        <Link to="/">Home</Link> / Contact Us
      </div>
    </section>
  );
};

export default ContactHero;
