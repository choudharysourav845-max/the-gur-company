
import React from "react";
import recipeImage from "../../../assets/Blog-recipe.jpg";
import journeyImage from "../../../assets/Blog-production.jpg";
import jaggeryImage from "../../../assets/Blog-Jaggery.jpg";
import "./LatestBlogs.css";

const blogs = [
  {
    image: recipeImage,
    category: "RECIPES",
    date: "01 December 2026",
    title: "Sweeten Your Moments with Jaggery Recipes",
    description:
      "Discover delicious traditional recipes made with the natural sweetness of jaggery."
  },
  {
    image: journeyImage,
    category: "OUR PROCESS",
    date: "02 December 2026",
    title: "From Sugarcane to Pure Jaggery",
    description:
      "Explore the traditional journey behind the making of this natural sweetener."
  },
  {
    image: jaggeryImage,
    category: "HEALTH & WELLNESS",
    date: "03 December 2026",
    title: "Discover the Goodness of Natural Jaggery",
    description:
      "Learn about jaggery, its traditional uses and its place in everyday food."
  }
];

const LatestBlogs = () => {
  return (
    <section className="latest-blogs-section">
      <div className="latest-blogs-container">

        <div className="latest-blogs-heading">
          <span>EXPLORE OUR JOURNAL</span>
          <h2>Latest Blogs</h2>
          <p>
            Stories, traditions and inspiration from
            the world of natural sweetness.
          </p>
        </div>

        <div className="latest-blogs-grid">
          {blogs.map((blog, index) => (
            <div className="latest-blog-card" key={index}>

              <div className="latest-blog-image">
                <img src={blog.image} alt={blog.title} />
              </div>

              <div className="latest-blog-content">
                <div className="latest-blog-meta">
                  <span>{blog.category}</span>
                  <small>{blog.date}</small>
                </div>

                <h3>{blog.title}</h3>

                <p>{blog.description}</p>

                <a href="#">
                  Read More <span>→</span>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LatestBlogs;
