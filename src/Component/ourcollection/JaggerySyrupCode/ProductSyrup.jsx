import { FaLeaf } from "react-icons/fa6";
import sugarcaneImage from "../../../assets/syrup-1.jpg";
import storageImage from "../../../assets/syrup-2.jpg";
import textureImage from "../../../assets/syrup-3.jpg";
import productImage from "../../../assets/syrup-4.jpg";
import "./ProductSyrup.css";

const syrupDetails = [
  {
    image: sugarcaneImage,
    imageAlt: "Fresh sugarcane with green leaves",
    title: "Pure Ingredients",
    description: "Made from pure sugarcane juice.",
  },
  {
    image: storageImage,
    imageAlt: "Jaggery syrup stored in a traditional glass jar",
    title: "Available Pack Sizes",
    description: "500g / 1kg",
  },
  {
    image: textureImage,
    imageAlt: "Smooth jaggery syrup poured from a wooden spoon",
    title: "Natural Texture",
    description: "Fine & smooth",
  },
  {
    image: productImage,
    imageAlt: "Jaggery syrup bottle with jaggery and sugarcane leaves",
    title: "Storage Instructions",
    description: "Keep in a cool, dry place.",
  },
];

function ProductSyrup() {
  return (
    <section className="syrup-product-section" aria-labelledby="syrup-product-title">
      <div className="syrup-product-container">
        <div className="syrup-product-heading">
          <div className="syrup-product-eyebrow">
            <span className="syrup-product-heading-line" aria-hidden="true" />
            <span className="syrup-product-badge">
              <FaLeaf aria-hidden="true" />
              OUR PRODUCT
            </span>
            <span className="syrup-product-heading-line" aria-hidden="true" />
          </div>
          <h2 id="syrup-product-title">
            A Closer Look at Our
            <span>Jaggery Syrup</span>
          </h2>
          <p>Pure sweetness, naturally made for your everyday kitchen.</p>
        </div>

        <div className="syrup-product-grid">
          {syrupDetails.map((detail) => (
            <article className="syrup-product-card" key={detail.title}>
              <div className="syrup-product-image">
                <img src={detail.image} alt={detail.imageAlt} loading="lazy" />
              </div>
              <div className="syrup-product-card-content">
                <h3>{detail.title}</h3>
                <p>{detail.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductSyrup;