import { Link } from "react-router-dom";
import { FaBagShopping } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import ShopHero from "../Component/ShopCode/ShopHero";
import Newsletter from "../Component/ShopCode/Newsletter";
import powderImage from "../assets/Product-1.jpg";
import cubesImage from "../assets/Product-2.jpg";
import syrupImage from "../assets/right-bg.png";
import blockImage from "../assets/Product-3.jpg";
import "./Shop.css";

const products = [
  {
    id: "jaggery-powder",
    name: "Pure Jaggery Powder",
    price: 199,
    image: powderImage,
    imageClass: "shop-product-image--blend",
    path: "/jaggery-powder",
  },
  {
    id: "jaggery-cubes",
    name: "Organic Jaggery Cubes",
    price: 249,
    image: cubesImage,
    imageClass: "shop-product-image--blend",
    path: "/jaggery-block",
  },
  {
    id: "jaggery-syrup",
    name: "Golden Jaggery Syrup",
    price: 299,
    image: syrupImage,
    imageClass: "shop-product-image--syrup",
    path: "/jaggery-syrup",
  },
  {
    id: "jaggery-block",
    name: "Natural Jaggery Block",
    price: 149,
    image: blockImage,
    imageClass: "shop-product-image--block",
    path: "/jaggery-block",
  },
];

function ShopPage() {
  const { addItem } = useCart();
  const { items: wishlistItems, addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlist();

  const toggleWishlist = (product) => {
    if (wishlistItems.some((item) => item.id === product.id)) {
      removeFromWishlist(product.id);
      return;
    }

    addToWishlist(product);
  };

  return (
    <>
      <ShopHero />
      <section className="shop-products" aria-labelledby="shop-products-title">
        <div className="shop-products-container">
          <div className="shop-products-heading">
            <span>OUR COLLECTION</span>
            <h2 id="shop-products-title">Find your everyday sweetness</h2>
            <p>Explore natural jaggery favourites from The Gur Company.</p>
          </div>

          <div className="shop-products-grid">
            {products.map((product) => {
              const isSaved = wishlistItems.some((item) => item.id === product.id);

              return (
                <article className="shop-product-card" key={product.id}>
                  <div className={`shop-product-media ${product.imageClass}`}>
                    <Link
                      className="shop-product-image"
                      to={product.path}
                      aria-label={`View ${product.name}`}
                    >
                      <img src={product.image} alt={product.name} />
                    </Link>
                    <button
                      type="button"
                      className={`shop-product-wishlist${isSaved ? " is-saved" : ""}`}
                      onClick={() => toggleWishlist(product)}
                      aria-label={`${isSaved ? "Remove" : "Add"} ${product.name} ${
                        isSaved ? "from" : "to"
                      } wishlist`}
                      aria-pressed={isSaved}
                    >
                      <FaHeart aria-hidden="true" />
                    </button>
                  </div>
                  <div className="shop-product-info">
                    <h3>
                      <Link to={product.path}>{product.name}</Link>
                    </h3>
                    <p>₹{product.price}</p>
                    <button type="button" onClick={() => addItem(product)}>
                      <span>Add to Cart</span>
                      <FaBagShopping aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <Newsletter />
    </>
  );
}

export default ShopPage;