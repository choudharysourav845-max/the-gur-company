
import React from "react";
import { Link } from "react-router-dom";
import "./BlogHero.css";

const BlogHero = () => {
  return (
    <section className="blog-hero">
      <div className="blog-hero-overlay">
        <span>THE GUR COMPANY JOURNAL</span>

        <h1>Our Blogs</h1>

        <p>
          Stories, Recipes & Natural Goodness
        </p>

        <div className="blog-hero-line"></div>

        <div className="blog-breadcrumb">
          <Link to="/">Home</Link> / Blogs
        </div>
      </div>
    </section>
  );
};

export default BlogHero;
