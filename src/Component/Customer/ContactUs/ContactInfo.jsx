
import React from "react";
import "./ContactInfo.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaYoutube
} from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";

const ContactInfo = () => {
  return (
    <section className="contact-main">

      {/* Left Content */}

      <div className="contact-left">

        <span>GET IN TOUCH</span>

        <h2>Let's Start a Conversation</h2>

        <p className="contact-description">
          Have questions about our products or need assistance?
          We're always happy to hear from you.
          Feel free to reach out to us.
        </p>

        <div className="contact-detail">
          <div className="contact-detail-icon">
            <FaEnvelope />
          </div>
          <div>
            <h4>Email Us</h4>
            <p>hello@thegurcompany.com</p>
          </div>
        </div>

        <div className="contact-detail">
          <div className="contact-detail-icon">
            <FaPhoneAlt />
          </div>
          <div>
            <h4>Call Us</h4>
            <p>+1 (800) 123-4567</p>
          </div>
        </div>

        <div className="contact-detail">
          <div className="contact-detail-icon">
            <FaMapMarkerAlt />
          </div>
          <div>
            <h4>Our Location</h4>
            <p>United States</p>
          </div>
        </div>

        <div className="contact-social">
          <h4>Follow Us</h4>
          <div>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>

      </div>

      {/* Right Form */}

      <div className="contact-right">

        <h3>Send Us a Message</h3>
        <p>Fill out the form below and we'll get back to you.</p>

        <form className="contact-form">

          <div className="contact-input-group">
            <label>Your Name</label>
            <input type="text" placeholder="Enter your name" required />
          </div>

          <div className="contact-input-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />
          </div>

          <div className="contact-input-group">
            <label>Subject</label>
            <input type="text" placeholder="Enter subject" required />
          </div>

          <div className="contact-input-group">
            <label>Your Message</label>
            <textarea placeholder="Write your message..." required />
          </div>

          <button type="submit">
            <span>Send Message</span>
            <FaArrowRight aria-hidden="true" />
          </button>

        </form>

      </div>

    </section>
  );
};

export default ContactInfo;
