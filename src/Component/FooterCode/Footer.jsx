import "./Footer.css";

import { FiFacebook } from "react-icons/fi";
import { FiInstagram } from "react-icons/fi";
import { FiTwitter } from "react-icons/fi";

import FooterLogo from "../../assets/868549bef0ace86ab0e19a29bdcb55041f8411de.png";
import { FiPhone } from "react-icons/fi";
import { FiMail } from "react-icons/fi";
import { SlLocationPin } from "react-icons/sl";
import { Link } from "react-router-dom";


function Footer() {
  return (
    <div className="footer-main">
        <div className="container-fluid">
            <div className="main-footer">
                <div className="row">
                    <div className="col-md-3">
                        <div className="footer-logo">
                            <div className="logo-img">
                                <img src={FooterLogo} alt="Logo" />
                            </div>
                            <p className="logo">
                                Bringing the authentic taste of
                                traditional Indian jaggery to modern
                                kitchens. Pure, unrefined, conscious.
                            </p> 
                            <div className="soical-footer">
                                <a href="#"><FiFacebook /></a>
                                <a href="#"><FiInstagram /></a>
                                <a href="#"><FiTwitter /></a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-2">
                        <div className="footer-links">
                            <h4 className="links-head">
                                Quick Links
                            </h4>
                            <ul className="footer-nav">
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/our-story">Our Story</Link></li>
                                <li><Link to="/jaggery-powder#why-choose-us">Why Choose Us</Link></li>
                                <li><Link to="/contact-us">Contact Us</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-md-2">
                        <div className="footer-links">
                            <h4 className="links-head">
                                Products
                            </h4>
                            <ul className="footer-nav">
                                <li><Link to="/shop">All Products</Link></li>
                                <li><Link to="/jaggery-block">Jaggery Cubes</Link></li>
                                <li><Link to="/jaggery-syrup">Jaggery Syrup</Link></li>
                                <li><Link to="/gift-sets">Gift Sets</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-md-2">
                        <div className="footer-links">
                            <h4 className="links-head">
                                Support
                            </h4>
                            <ul className="footer-nav">
                                <li><Link to="/faq">FAQs</Link></li>
                                <li><Link to="/recipes">Recipes</Link></li>
                                <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                                <li><Link to="/terms-and-conditions">Terms & Conditions</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="contact-footer">
                            <h4 className="links-head">
                                  Contact Us
                            </h4>
                            <div className="num">
                                <div className="icon-head">
                                    <FiPhone />
                                </div>
                                <h4 className="num-head">
                                     +91 8297 966 777
                                </h4>
                            </div>
                             <div className="num">
                                <div className="icon-head">
                                      <FiMail />
                                </div>
                                <h4 className="num-head">
                                    support@thegurcompany
                                </h4>
                            </div>
                             <div className="num">
                                <div className="icon-head">
                                        <SlLocationPin />
                                </div>
                                <h4 className="num-head">
                                    175 Elizaberth Ave Str, San Jose,CA, 90025
                                </h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>



        );
    }


export default Footer;
