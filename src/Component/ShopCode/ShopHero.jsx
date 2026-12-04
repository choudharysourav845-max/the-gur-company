
import { Link } from "react-router-dom";
import "./ShopHero.css";

const ShopHero = () => {
  return (
    <section className="shop-hero">
      <div className="shop-hero-content">
        <span>THE GUR COMPANY</span>

        <h1>Shop All Products</h1>

        <p>
          Discover the natural goodness of jaggery
          with our carefully crafted collection.
        </p>

        <div className="shop-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Shop</span>
        </div>
      </div>
    </section>
  );
};

export default ShopHero;
