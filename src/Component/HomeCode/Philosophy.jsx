
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    FaHandHoldingHeart,
    FaHeart,
    FaLeaf,
    FaTractor
} from "react-icons/fa";

import "./Philosophy.css";

import philosophyImage from "../../assets/imgphy.png";

gsap.registerPlugin(ScrollTrigger);

function Philosophy() {
    const sectionRef = useRef(null);
    const stageRef = useRef(null);
    const leftContentRef = useRef(null);
    const rightContentRef = useRef(null);
    const imageRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            const mm = gsap.matchMedia();

            mm.add(
                {
                    desktop: "(min-width: 992px)",
                    mobile: "(max-width: 991px)",
                    reduceMotion: "(prefers-reduced-motion: reduce)"
                },
                (context) => {

                    const { desktop, reduceMotion } = context.conditions;

                    if (reduceMotion) return;

                    if (!desktop) {
                        gsap.set(
                            [leftContentRef.current, rightContentRef.current],
                            { clearProps: "all" }
                        );
                        return;
                    }

                    // MAIN TIMELINE - 3 SECONDS
                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: stageRef.current,
                            start: "top 75%",
                            end: "center 45%",
                            scrub: 2,
                            invalidateOnRefresh: true
                        }
                    });

                    // LEFT CONTENT REVEAL
                    tl.fromTo(
                        leftContentRef.current,
                        {
                            clipPath: "inset(0 0 0 100%)",
                            x: 45,
                            opacity: 0
                        },
                        {
                            clipPath: "inset(0 0 0 0%)",
                            x: 0,
                            opacity: 1,
                            duration: 2,
                            ease: "power2.inOut"
                        },
                        0
                    );

                    // RIGHT CONTENT REVEAL
                    tl.fromTo(
                        rightContentRef.current,
                        {
                            clipPath: "inset(0 100% 0 0)",
                            x: -45,
                            opacity: 0
                        },
                        {
                            clipPath: "inset(0 0% 0 0)",
                            x: 0,
                            opacity: 1,
                            duration: 2,
                            ease: "power2.inOut"
                        },
                        0
                    );

                    // CENTER IMAGE ANIMATION
                    gsap.fromTo(
                        imageRef.current,
                        {
                            y: 25,
                            scale: 0.96
                        },
                        {
                            y: 0,
                            scale: 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: stageRef.current,
                                start: "top 75%",
                                end: "center 45%",
                                scrub: 2,
                                invalidateOnRefresh: true
                            }
                        }
                    );
                }
            );

        }, sectionRef);

        return () => ctx.revert();

    }, []);

    const leftFeatures = [
        {
            icon: FaLeaf,
            title: "NATURAL",
            detail: "Sweetness, kept simple."
        },
        {
            icon: FaHandHoldingHeart,
            title: "THOUGHTFUL",
            detail: "Care in every step."
        }
    ];

    const rightFeatures = [
        {
            icon: FaTractor,
            title: "ROOTED",
            detail: "Honouring farming traditions."
        },
        {
            icon: FaHeart,
            title: "SHAREABLE",
            detail: "Goodness for everyday moments."
        }
    ];

    const renderFeatures = (features) =>
        features.map(({ icon: Icon, title, detail }) => (
            <div className="philosophy-feature" key={title}>
                <span className="philosophy-feature-icon">
                    <Icon aria-hidden="true" />
                </span>

                <span className="philosophy-feature-text">
                    <strong>{title}</strong>
                    <span>{detail}</span>
                </span>
            </div>
        ));

    return (
        <section className="philosophy-mein" ref={sectionRef}>
            <div className="container-fluid">

                <div className="philosophy-content">
                    <h6>Our Philosophy</h6>

                    <h2>Goodness, rooted in tradition</h2>

                    <p>
                        We believe the best sweetness begins with nature. Our
                        jaggery brings the warmth of India's time-honoured
                        traditions to the everyday moments shared around your table.
                    </p>
                </div>

                <div className="philosophy-stage" ref={stageRef}>

                    {/* LEFT CONTENT */}
                    <div
                        className="philosophy-features philosophy-features-left"
                        ref={leftContentRef}
                    >
                        {renderFeatures(leftFeatures)}
                    </div>

                    {/* CENTER IMAGE */}
                    <div
                        className="philosophy-image"
                        ref={imageRef}
                    >
                        <img
                            src={philosophyImage}
                            alt="Pancakes displayed on a mobile phone"
                        />
                    </div>

                    {/* RIGHT CONTENT */}
                    <div
                        className="philosophy-features philosophy-features-right"
                        ref={rightContentRef}
                    >
                        {renderFeatures(rightFeatures)}
                    </div>

                </div>
            </div>

        </section>
    );
}

export default Philosophy;
