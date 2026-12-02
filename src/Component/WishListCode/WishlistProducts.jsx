
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./WishlistProducts.css";
import powderImage from "../../assets/Jaggery-powder.jpg";
import cubesImage from "../../assets/Jaggery-cubes.jpg";
import blockImage from "../../assets/Jaggery-block.jpg";

const initialProducts = [
  {
    id: 1,
    name: "Pure Jaggery Powder",
    price: 199,
    image: powderImage,
  },
  {
    id: 2,
    name: "Organic Jaggery Cubes",
    price: 249,
    image: cubesImage,
  },
  {
    id: 3,
    name: "Natural Jaggery Block",
    price: 149,
    image: blockImage,
  },
];

const WishlistProducts = () => {
  const [products, setProducts] = useState(initialProducts);

  const removeProduct = (id) => {
    setProducts(products.filter((item) => item.id !== id));
  };

  return (
    <section className="wishlist-products">
      <div className="wishlist-products-container">
        <div className="wishlist-heading">
          <span>YOUR COLLECTION</span>
          <h2>Saved With Love</h2>
          <p>{products.length} items in your wishlist</p>
        </div>

        {products.length > 0 ? (
          <div className="wishlist-grid">
            {products.map((product) => (
              <div className="wishlist-card" key={product.id}>
                <div className="wishlist-image">
                  <img src={product.image} alt={product.name} />

                  <button
                    type="button"
                    className="wishlist-remove"
                    onClick={() => removeProduct(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                  >
                    ×
                  </button>
                </div>

                <div className="wishlist-card-content">
                  <h3>{product.name}</h3>
                  <p>₹{product.price}</p>

                  <button className="wishlist-cart-btn" type="button">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="wishlist-empty">
            <span>♡</span>
            <h3>Your Wishlist is Empty</h3>
            <p>Save your favourite products and find them here.</p>
            <Link to="/jaggery-powder">Explore Products</Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default WishlistProducts;
