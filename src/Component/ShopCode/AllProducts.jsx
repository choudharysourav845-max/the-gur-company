import React, { useState } from "react";
import "./AllProducts.css";

import powder from "../../assets/jaggery-powder.png";
import cubes from "../../assets/jaggery-cubes.jpg";
import block from "../../assets/jaggery-block.jpg";

const products = [
  {
    id: 1,
    name: "Pure Jaggery Powder",
    category: "Powder",
    price: 199,
    image: powder,
    tag: "BESTSELLER",
  },
  {
    id: 2,
    name: "Organic Jaggery Cubes",
    category: "Cubes",
    price: 249,
    image: cubes,
    tag: "POPULAR",
  },
  {
    id: 3,
    name: "Natural Jaggery Block",
    category: "Block",
    price: 149,
    image: block,
    tag: "NATURAL",
  },
];

const AllProducts = () => {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  let filteredProducts =
    category === "All"
      ? [...products]
      : products.filter((item) => item.category === category);

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <section className="all-products">
      <div className="products-container">

        <div className="products-heading">
          <div>
            <span>OUR COLLECTION</span>
            <h2>Explore Our Products</h2>
            <p>Discover naturally sweet goodness in every bite.</p>
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort By: Default</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        <div className="products-layout">

          <aside className="product-sidebar">
            <h3>Categories</h3>

            {["All", "Powder", "Cubes", "Block"].map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item === "All" ? "All Products" : item}
              </button>
            ))}
          </aside>

          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-image">
                  <span>{product.tag}</span>
                  <img src={product.image} alt={product.name} />
                  <button className="quick-view">Quick View</button>
                </div>

                <div className="product-info">
                  <small>{product.category}</small>
                  <h3>{product.name}</h3>
                  <div className="product-bottom">
                    <strong>₹{product.price}</strong>
                    <button>Add +</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default AllProducts;