import React from "react";
import { Link } from "react-router-dom";
import "./PrivacyContent.css";

const policies = [
  {
    title: "1. Information We Collect",
    text: "We may collect personal information such as your name, email address, phone number, billing address and shipping address when you place an order or contact us.",
  },
  {
    title: "2. How We Use Your Information",
    text: "Your information may be used to process orders, arrange deliveries, respond to enquiries, improve our website and provide customer support.",
  },
  {
    title: "3. Cookies",
    text: "Our website may use cookies and similar technologies to improve your browsing experience and understand how visitors use our website.",
  },
  {
    title: "4. Data Security",
    text: "We take reasonable measures to protect the personal information shared with us from unauthorized access, misuse or disclosure.",
  },
  {
    title: "5. Third-Party Services",
    text: "We may use trusted third-party services for payment processing, shipping and website operations. These services may handle information as needed to provide their services.",
  },
  {
    title: "6. Your Privacy Choices",
    text: "You may contact us to ask about your personal information, request corrections or raise privacy-related concerns.",
  },
  {
    title: "7. Changes to This Policy",
    text: "We may update this Privacy Policy from time to time. Any updates will be published on this page.",
  },
  {
    title: "8. Contact Us",
  },
];

const PrivacyContent = () => {
  return (
    <section className="privacy-content-section">
      <div className="privacy-content-wrapper">
        <div className="privacy-intro">
          <span>YOUR TRUST, OUR PRIORITY</span>
          <h2>Your Privacy Is Important To Us</h2>
          <p>
            At The Gur Company, we respect your privacy and are
            committed to handling your personal information responsibly.
            This policy explains our general practices.
          </p>
        </div>

        <div className="privacy-last-updated">
          <strong>Last Updated:</strong> 2 December 2026
        </div>

        <div className="privacy-policy-list">
          {policies.map((policy, index) => (
            <div className="privacy-policy-item" key={index}>
              <h3>{policy.title}</h3>
              {policy.text ? (
                <p>{policy.text}</p>
              ) : (
                <p>
                  If you have any questions about this Privacy Policy, please
                  contact The Gur Company through our{" "}
                  <Link to="/contact-us">Contact Us page</Link>.
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrivacyContent;