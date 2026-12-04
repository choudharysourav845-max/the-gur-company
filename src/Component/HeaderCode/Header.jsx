import "./Header.css";
import headerLogo from "../../assets/868549bef0ace86ab0e19a29bdcb55041f8411de.png";
import Shape from "../../assets/shape.png";
import { IoIosSearch } from "react-icons/io";
import { FaHeart } from "react-icons/fa";
import { FaBagShopping } from "react-icons/fa6";
import { FaUser } from "react-icons/fa";
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

function Header() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { itemCount } = useCart();

  const handleDropdownMouseEnter = (index) => {
    if (window.matchMedia("(min-width: 1101px)").matches) {
      setOpenDropdown(index);
    }
  };

  const handleDropdownMouseLeave = () => {
    if (window.matchMedia("(min-width: 1101px)").matches) {
      setOpenDropdown(null);
    }
  };

  const navItems = [
    {
      label: "HOME",
      href: "/",
    },
    {
      label: "GUR COLLECTION",
      href: "#collection",
      menu: [
        { label: "Jaggery Powder", href: "/jaggery-powder" },
        { label: "Jaggery Syrup", href: "/jaggery-syrup" },
        { label: "Jaggery Block", href: "/jaggery-block" },
      ],
    },
    {
      label: "GUR INSIDER",
      href: "#insider",
      menu: [
        { label: "Our Story", href: "/our-story" },
        { label: "Blogs", href: "/blogs" },
      ],
    },
    {
      label: "GUR LIFE",
      href: "#life",
      menu: [
        { label: "Recipe", href: "/recipes" },
      ],
    },
    {
      label: "CUSTOMERS",
      href: "#customers",
      menu: [
        { label: "Review", href: "/review" },
        { label: "Contact Us", href: "/contact-us" },
      ],
    },
  ];

  return (
    <header>
        <div className="header-main">
            <img className="shape" src={Shape}  alt="" />
            <div className="container-fluid">
                <div className="main-header">
                    <div className="row">
                        <div className="col-md-5 header-navigation">
                            <button
                                type="button"
                                className="mobile-menu-toggle"
                                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                                aria-expanded={mobileMenuOpen}
                                aria-controls="primary-navigation"
                                onClick={() => {
                                    setMobileMenuOpen(!mobileMenuOpen);
                                    setOpenDropdown(null);
                                }}
                            >
                                {mobileMenuOpen ? <FaTimes /> : <FaBars />}
                            </button>
                            <ul
                                className={`nav-header ${mobileMenuOpen ? "is-mobile-open" : ""}`}
                                id="primary-navigation"
                            >
                                {navItems.map((item, index) => (
                                    <li
                                        className={`nav-dropdown ${openDropdown === index ? "is-open" : ""}`}
                                        key={item.label}
                                        onMouseEnter={() => handleDropdownMouseEnter(index)}
                                        onMouseLeave={handleDropdownMouseLeave}
                                    >
                                        {item.menu ? (
                                            <button
                                                type="button"
                                                className="nav-dropdown-toggle"
                                                aria-expanded={openDropdown === index}
                                                aria-haspopup="true"
                                                onClick={() => setOpenDropdown(openDropdown === index ? null : index)}
                                            >
                                                {item.label}
                                                <FaChevronDown className="dropdown-chevron" />
                                            </button>
                                        ) : (
                                            <a href={item.href} onClick={() => setMobileMenuOpen(false)}>{item.label}</a>
                                        )}
                                        {item.menu && (
                                            <ul className="nav-dropdown-menu simple-menu">
                                                {item.menu.map((link) => (
                                                    <li key={link.label}>
                                                        <a
                                                            href={link.href}
                                                            onClick={() => {
                                                                setMobileMenuOpen(false);
                                                                setOpenDropdown(null);
                                                            }}
                                                        >
                                                            {link.label}
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="col-md-2">
                            <a href="/" aria-label="Go to home">
                                <img className="header-logo" src={headerLogo} alt="The Gur Company" />
                            </a>
                        </div>
                        <div className="col-md-5">
                            <div className="right-header">
                                <div className="search-field">
                                    <span><IoIosSearch /></span>
                                    <input type="text" placeholder="Search by taste, use, or curiosity." />
                                </div>
                                <div className="header-social">
                                    {/* Social media icons */}
                                    <div className="social-icon">
                                        <a href="/wishlist"><span><FaHeart /></span>
                                        <h5>Wishlist</h5></a>
                                    </div>
                                    <div className="social-icon">
                                        <a href="/cart"><span className="cart-icon-with-count">
                                            <FaBagShopping />
                                            {itemCount > 0 && (
                                              <b className="cart-count">{itemCount}</b>
                                            )}
                                        </span>
                                        <h5>Cart</h5></a>
                                    </div>
                                    <div className="social-icon">
                                        <a href="/profile"><span><FaUser /></span>
                                        <h5>Profile</h5></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    </header>
  );
}

export default Header;