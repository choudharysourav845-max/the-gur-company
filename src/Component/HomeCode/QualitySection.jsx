import "./Quality.css";

import { GoArrowUpRight } from "react-icons/go";

import QualityImage from "../../assets/qualityimage.jpg";

import Icon1 from "../../assets/icon1.png";
import Icon2 from "../../assets/icon2.png";
import Icon3 from "../../assets/icon3.png";
import Icon4 from "../../assets/icon4.png";

function QualitySection() {

    const features = [
        {
            icon: Icon1,
            title: "Single-Origin Sourcing",
            description: "We source only the freshest, locally grown produce to ensure every dish is packed with natural flavor."
        },
        {
            icon: Icon2,
            title: "Balanced Nutrition for a Better You",
            description: "Every recipe is carefully crafted by nutrition experts to give you the perfect balance — of protein, fiber."
        },
        {
            icon: Icon3,
            title: "Delicious Flavors That Redefine Healthy Eating",
            description: "Our chefs combine creativity and care to make every bite satisfying."
        },
        {
            icon: Icon4,
            title: "Convenient Choices, Zero Compromise on Health",
            description: "Enjoy fresh, ready-to-eat meals delivered to your door or prepared in minutes."
        }
    ];

    return (
        <section className="quality-section">

            <div className="container">

                <div className="row align-items-center">

                    {/* LEFT SIDE */}

                    <div className="col-lg-6">

                        <div className="quality-left">

                            <h2>
                                Quality Without
                                <br />
                                Compromise
                            </h2>

                            <div className="quality-image">
                                <img src={QualityImage} alt="Quality Food" />
                            </div>

                        </div>

                    </div>

                    {/* RIGHT SIDE */}

                    <div className="col-lg-6">

                        <div className="quality-right">

                            <div className="quality-intro">

                                <p>
                                    At GreenBite, we believe that real wellness
                                    begins with mindful eating. Food isn't just
                                    about satisfying hunger — it's about
                                    nourishing your body, mind, and soul.
                                </p>

                                <button className="quality-btn">
                                    Shop Now
                                    <GoArrowUpRight />
                                </button>

                            </div>

                            {/* FEATURES */}

                            <div className="quality-features">

                                <div className="feature-line"></div>

                                <div className="feature-list">

                                    {features.map((feature, index) => (

                                        <div className="feature-item" key={index}>

                                            <div className={`feature-icon ${index === 0 ? "active-icon" : ""}`}>

                                                <img
                                                    src={feature.icon}
                                                    alt={feature.title}
                                                />

                                            </div>

                                            <div className="feature-content">

                                                <h5>{feature.title}</h5>

                                                <p>{feature.description}</p>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default QualitySection;
