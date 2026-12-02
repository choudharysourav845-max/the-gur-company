import React from "react";
import "./ContactMap.css";

const ContactMap = () => {
  return (
    <section className="contact-map">
      <iframe
        title="Location Map"
        src="https://www.google.com/maps?q=United%20States&output=embed"
        width="100%"
        height="400"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
      />
    </section>
  );
};

export default ContactMap;