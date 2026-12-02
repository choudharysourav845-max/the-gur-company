import "./Footer.css";

import { FiFacebook } from "react-icons/fi";
import { FiInstagram } from "react-icons/fi";
import { FiTwitter } from "react-icons/fi";

import FooterLogo from "../../assets/868549bef0ace86ab0e19a29bdcb55041f8411de.png";
import { FiPhone } from "react-icons/fi";
import { FiMail } from "react-icons/fi";
import { SlLocationPin } from "react-icons/sl";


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
                                <li><a href="#">Home</a></li>
                                <li><a href="/our-story">Our Story</a></li>
                                <li><a href="#">Why Choose Us</a></li>
                                <li><a href="#">Contact Us</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-md-2">
                        <div className="footer-links">
                            <h4 className="links-head">
                                Products
                            </h4>
                            <ul className="footer-nav">
                                <li><a href="#">All Products</a></li>
                                <li><a href="#">Jaggery Cubes</a></li>
                                <li><a href="/jaggery-syrup">Jaggery Syrup</a></li>
                                <li><a href="#">Gift Sets</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-md-2">
                        <div className="footer-links">
                            <h4 className="links-head">
                                Support
                            </h4>
                            <ul className="footer-nav">
                                <li><a href="#">FAQs</a></li>
                                <li><a href="#">Recipes</a></li>
                                <li><a href="#">Privacy Policy</a></li>
                                <li><a href="#">Terms & Conditions</a></li>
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
