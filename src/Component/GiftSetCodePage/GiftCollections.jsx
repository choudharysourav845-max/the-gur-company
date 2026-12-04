import { Link } from "react-router-dom";
import { FaGift } from "react-icons/fa6";
import giftBox1 from "../../assets/gift-box-1.jpg";
import giftBox2 from "../../assets/gift-box-2.jpg";
import giftBox3 from "../../assets/gift-box-3.jpg";
import "./GiftCollections.css";

const gifts = [
  {
    id: 1,
    image: giftBox1,
    tag: "BESTSELLER",
    name: "The Sweet Beginnings",
    description: "A thoughtful collection of natural jaggery goodness.",
  },
  {
    id: 2,
    image: giftBox2,
    tag: "SPECIAL EDITION",
    name: "Traditional Delight",
    description: "Celebrate traditions with our handpicked treats.",
  },
  {
    id: 3,
    image: giftBox3,
    tag: "PERFECT FOR GIFTING",
    name: "The Festive Hamper",
    description: "A beautiful gift for your sweetest celebrations.",
  },
];

const GiftCollections = () => {
  return (
    <section className="gift-collections">
      <div className="gift-collection-heading">
        <span>THOUGHTFULLY CURATED</span>
        <h2>Our Gift Collections</h2>
        <p>
          Share the sweetness of nature with gifts made
          to create memorable moments.
        </p>
      </div>

      <div className="gift-collection-grid">
        {gifts.map((gift) => (
          <div className="gift-collection-card" key={gift.id}>
            <div className="gift-collection-image">
              <img src={gift.image} alt={gift.name} />
              <span>{gift.tag}</span>
            </div>

            <div className="gift-collection-info">
              <h3>{gift.name}</h3>
              <p>{gift.description}</p>
              <Link className="gift-collection-link" to="/shop">
                Explore Gift Set
                <FaGift aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GiftCollections;