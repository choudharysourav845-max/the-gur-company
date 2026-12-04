import "./BannerSection.css"
import { FaBagShopping } from "react-icons/fa6";
import { GoArrowUpRight } from "react-icons/go";
import { CgMenuRight } from "react-icons/cg";

import Product from "../../assets/product-img.jpg";
import BannerImage from "../../assets/Banner Image.png";
import { useCart } from "../../context/CartContext";
import cubesImage from "../../assets/Jaggery-cubes.jpg";
import powderImage from "../../assets/Jaggery-powder.jpg";

function BannerSection() {
    const { addItem } = useCart();

    const highlightProducts = [
        { id: "jaggery-cubes-banner", name: "Classic Jaggery Cubes", price: 249, image: cubesImage },
        { id: "jaggery-powder-banner", name: "Classic Jaggery Powder", price: 199, image: powderImage },
    ];

    return (
        <div className="banner-section">
            <div className="container-fluid">
                <div className="row align-items-start">
                    <div className="col-md-6">
                        <div className="banner-content">
                            <h5>Because integrity belongs in your meals too.</h5>
                            <h1>Sweetness, Redefined</h1>
                            <p>Artisanal jaggery crafted with intention. Pure, unrefined,
                                and sourced directly from India's finest sugarcane farms.
                            </p>
                            <div className="hero-button">
                                <button className="btn btn-primary">Explore Collection </button>
                                <button className="btn btn-outline-primary">Shop Now<GoArrowUpRight /></button>
                            </div>

                        </div>

                    </div>
                    <div className="col-md-6">
                        <div className="banner-image">
                            <div className="main-image">
                                <img src={BannerImage} alt="Banner" />
                            </div>

                        </div>
                    </div>
                </div>
                <div className="menu-content">
                    <div className="menu-header">
                        <div className="icon-menu">
                            <CgMenuRight />
                        </div>
                        <h5>Our Highlight Menu</h5>
                    </div>
                    <div className="menu-items">
                        <div className="menu-title">
                            <h5>Classic Jaggery Cubes</h5>
                            <div className="menu-flex">
                                <div className="detail">
                                    <p>Hand-cut cubes perfect for your daily chai ritual</p>
                                    <div className="btn-product">
                                    <button type="button" onClick={() => addItem(highlightProducts[0])}>Add to Cart <FaBagShopping /></button>
                                    </div>
                                </div>
                                <div className="image-product">
                                    <img src={Product} alt="Product" />
                                </div>
                            </div>
                        </div>
                        <div className="menu-title">
                            <h5>Classic Jaggery Cubes</h5>
                            <div className="menu-flex">
                                <div className="detail">
                                    <p>Hand-cut cubes perfect for your daily chai ritual</p>
                                    <div className="btn-product">
                                    <button type="button" onClick={() => addItem(highlightProducts[1])}>Add to Cart <FaBagShopping /></button>
                                    </div>
                                </div>
                                <div className="image-product">
                                    <img src={Product} alt="Product" />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    );
}
export default BannerSection;