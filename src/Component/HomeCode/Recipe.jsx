
import { useState, useRef } from "react";
import "./Recipe.css";

import recipe1 from "../../assets/recipe1.png";
import recipe2 from "../../assets/recipe2.png";
import recipe3 from "../../assets/recipe3.png";
import recipe4 from "../../assets/recipe4.png";
import recipe5 from "../../assets/recipe5.jpg";
import video1 from "../../assets/video1.mp4";
import { FiArrowUpRight } from "react-icons/fi";

const recipes = [
    {
        id: 1,
        
        image: recipe1,
        video: video1,
    },
    {
        id: 2,
        
        image: recipe2,
        hoverImage: recipe5,
    },
    {
        id: 3,
        
        image: recipe3,
        hoverImage: recipe5,
    },
    {
        id: 4,
        
        image: recipe4,
        hoverImage: recipe5,
    },
];

function RecipeCard({ recipe }) {
    const [hovered, setHovered] = useState(false);
    const videoRef = useRef(null);

    const handleMouseEnter = () => {
        if (!recipe.video && !recipe.hoverImage) return;

        setHovered(true);
        if (recipe.video) {
            videoRef.current?.play().catch(() => { });
        }
    };

    const handleMouseLeave = () => {
        setHovered(false);

        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    };

    return (
        <div
            className="recipe-card"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <img
                src={recipe.image}
                alt={recipe.title}
                className="recipe-img"
            />

            {recipe.hoverImage && (
                <img
                    src={recipe.hoverImage}
                    alt=""
                    aria-hidden="true"
                    className={`recipe-hover-img ${hovered ? "show-hover-img" : ""}`}
                />
            )}

            {recipe.video && (
                <video
                    ref={videoRef}
                    src={recipe.video}
                    muted
                    loop
                    playsInline
                    preload="none"
                    className={`recipe-video ${hovered ? "show-video" : ""}`}
                />
            )}

            <div className="recipe-label">
                {recipe.title}
            </div>
        </div>
    );
}

function RecipeSection() {
    return (
        <section className="recipe-section" id="recipes">

            <div className="recipe-heading">
                <span className="recipe-small-title">RECIPES</span>

                <h2>Crack. Cook. Create</h2>

                <p>
                    At GreenBite, every meal is a result of teamwork.
                    Our chefs, nutritionists, and wellness specialists
                    collaborate to bring you food that's not only
                    delicious but also deeply nourishing. We believe
                    in combining creativity, science, and compassion —
                    so you can enjoy food that fits fuels happiness.
                </p>

                <div className="btn-product1">
                    <a href="#">Explore More Recipes < FiArrowUpRight/></a>
                </div>
            </div>

            <div className="container-fluid px-0">
                <div className="row g-3">

                    {recipes.map((recipe) => (
                        <div
                            className="col-12 col-sm-6 col-md-3"
                            key={recipe.id}
                        >
                            <RecipeCard recipe={recipe} />
                        </div>
                    ))}

                </div>
            </div>

        </section>
    );
}

export default RecipeSection;
