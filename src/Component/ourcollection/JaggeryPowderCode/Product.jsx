import ingredientImage from "../../../assets/img-1.jpg";
import packImage from "../../../assets/img-2.jpg";
import textureImage from "../../../assets/img-3.jpg";
import storageImage from "../../../assets/img-4.jpg";
import "./Product.css";

const productDetails = [
  {
    image: ingredientImage,
    title: "Pure Ingredients",
    description: <>Made from pure<br />sugarcane juice</>,
    imageClass: "product-detail-image--ingredient",
  },
  {
    image: packImage,
    title: "Available Pack Sizes",
    description: "500g / 1kg",
    imageClass: "product-detail-image--pack",
  },
  {
    image: textureImage,
    title: "Natural Texture",
    description: "Fine & Smooth",
    imageClass: "product-detail-image--texture",
  },
  {
    image: storageImage,
    title: "Storage Instructions",
    description: "Keep in a cool, dry place",
    imageClass: "product-detail-image--storage",
  },
];

function Product() {
  return (
    <section className="product-details-section" aria-labelledby="product-details-title">
      <div className="product-details-container">
        <div className="product-details-heading">
          <span className="product-details-heading-line" aria-hidden="true" />
          <div className="product-details-title">
            <h2 id="product-details-title">
              Product Details
            </h2>
          </div>
          <span className="product-details-heading-line" aria-hidden="true" />
        </div>

        <div className="product-details-grid">
          {productDetails.map((detail) => (
            <article className="product-detail-card" key={detail.title}>
              <div className={`product-detail-image ${detail.imageClass}`}>
                <img src={detail.image} alt="" />
              </div>
              <h3>{detail.title}</h3>
              <p>{detail.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Product;