import React from "react";
import "./TermsContent.css";

const terms = [
  {
    title: "1. Acceptance of Terms",
    text: "By accessing and using The Gur Company website, you agree to follow these Terms & Conditions. Please read them carefully before using our services.",
  },
  {
    title: "2. Products & Descriptions",
    text: "We make reasonable efforts to display accurate product descriptions, images and prices. Actual product appearance and packaging may vary slightly.",
  },
  {
    title: "3. Orders & Payments",
    text: "All orders are subject to acceptance and product availability. Orders and payments will be processed through the payment methods made available on our website.",
  },
  {
    title: "4. Pricing & Offers",
    text: "Product prices and promotional offers may change from time to time. Any applicable charges will be displayed during checkout.",
  },
  {
    title: "5. Shipping & Delivery",
    text: "Delivery timelines may vary depending on the delivery location and courier services. We will share available shipping information when your order is processed.",
  },
  {
    title: "6. Returns & Refunds",
    text: "Returns, replacements and refunds are subject to our applicable Return & Refund Policy. Please review that policy before placing an order.",
  },
  {
    title: "7. Website Usage",
    text: "You agree not to misuse this website, interfere with its operation or use its content for unlawful purposes.",
  },
  {
    title: "8. Intellectual Property",
    text: "Website content, branding, photographs, graphics and designs may be protected by intellectual property laws. They must not be copied or used without permission.",
  },
  {
    title: "9. Changes to Terms",
    text: "The Gur Company may update these Terms & Conditions when necessary. Updated terms will be published on this page.",
  },
  {
    title: "10. Contact Us",
    text: "For questions about these Terms & Conditions, please contact us through our Contact Us page.",
  },
];

const TermsContent = () => {
  return (
    <section className="terms-content-section">
      <div className="terms-content-wrapper">

        <div className="terms-intro">
          <span>PLEASE READ CAREFULLY</span>
          <h2>Terms of Use</h2>
          <p>
            Welcome to The Gur Company. These terms explain the
            conditions that apply when you browse our website
            and use our services.
          </p>
        </div>

        <div className="terms-updated">
          <strong>Last Updated:</strong> 2 December 2026
        </div>

        <div className="terms-list">
          {terms.map((item, index) => (
            <div className="terms-item" key={index}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TermsContent;