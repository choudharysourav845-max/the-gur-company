import { FaBox, FaCube, FaDroplet, FaLeaf } from "react-icons/fa6";
import ingredientImage from "../../../assets/block-1.png";
import packImage from "../../../assets/block-2.png";
import textureImage from "../../../assets/block-3.jpg";
import storageImage from "../../../assets/block-4.jpg";
import "./ProductBlock.css";

const blockDetails = [
  {
    image: ingredientImage,
    imageAlt: "Fresh sugarcane with green leaves",
    title: "Pure Ingredients",
    description: "Made from pure sugarcane juice.",
    icon: FaLeaf,
    imageClass: "block-product-image--ingredients",
  },
  {
    image: packImage,
    imageAlt: "Traditional jaggery blocks",
    title: "Available Pack Sizes",
    description: "500g / 1kg",
    icon: FaCube,
    imageClass: "block-product-image--packs",
  },
  {
    image: textureImage,
    imageAlt: "Close-up of natural jaggery block texture",
    title: "Natural Texture",
    description: "Rich in taste & nutrients",
    icon: FaDroplet,
    imageClass: "block-product-image--texture",
  },
  {
    image: storageImage,
    imageAlt: "Jaggery blocks stored in a wooden bowl",
    title: "Storage Instructions",
    description: "Keep in a cool, dry place.",
    icon: FaBox,
    imageClass: "block-product-image--storage",
  },
];

function ProductBlock() {
  return (
    <section className="block-product-section" aria-labelledby="block-product-title">
      <div className="block-product-container">
        <div className="block-product-heading">
          <div className="block-product-eyebrow">
            <span className="block-product-heading-line" aria-hidden="true" />
            <span className="block-product-badge">
              <FaLeaf aria-hidden="true" />
              OUR PRODUCT
            </span>
            <span className="block-product-heading-line" aria-hidden="true" />
          </div>
          <h2 id="block-product-title">
            A Closer Look at Our
            <span>Jaggery Blocks</span>
          </h2>
          <p>Pure sweetness, naturally made for your everyday kitchen.</p>
        </div>

        <div className="block-product-grid">
          {blockDetails.map((detail) => {
            const Icon = detail.icon;

            return (
              <article className="block-product-card" key={detail.title}>
                <div className={`block-product-image ${detail.imageClass}`}>
                  <img src={detail.image} alt={detail.imageAlt} loading="lazy" />
                </div>
                <div className="block-product-card-content">
                  <span className="block-product-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{detail.title}</h3>
                  <span className="block-product-divider" aria-hidden="true">
                    <span />
                    <FaLeaf />
                    <span />
                  </span>
                  <p>{detail.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProductBlock;