import { FaArrowRight, FaLeaf } from "react-icons/fa6";
import blockImage from "../../../assets/block-bg.png";
import "./JaggerBlock.css";
import blockImageProduct from "../../../assets/Jaggery-block.jpg";
import { useCart } from "../../../context/CartContext";

function BlockHero() {
  const { addItem } = useCart();
  const product = {
    id: "jaggery-block",
    name: "Natural Jaggery Block",
    price: 149,
    image: blockImageProduct,
  };

  return (
    <section className="block-hero">
      <img className="block-hero-image" src={blockImage} alt="" aria-hidden="true" />
      <div className="block-hero-container">
        <div className="block-hero-content">
          <div className="block-hero-kicker">
            <span className="block-hero-badge">
              <FaLeaf aria-hidden="true" />
              GUR COLLECTION
            </span>
            <span className="block-hero-kicker-line" aria-hidden="true" />
          </div>

          <h1>
            Jaggery
            <span>Blocks</span>
          </h1>

          <h2>Pure Goodness. Natural Sweetness.</h2>
          <p>
            Experience the rich, traditional sweetness of pure jaggery blocks.
            Perfect for everyday cooking, desserts, and your favourite recipes.
          </p>

          <button
            type="button"
            className="block-hero-button"
            onClick={() => addItem(product)}
          >
            Add to Cart
            <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default BlockHero;