

import BannerSection from "../Component/HomeCode/BannerSection";
import QualitySection from "../Component/HomeCode/QualitySection";
import ProductSlider from "../Component/HomeCode/ProductSlider";
import Philosophy from "../Component/HomeCode/Philosophy";
import Recipe from "../Component/HomeCode/Recipe";
import Testimonials from "../Component/HomeCode/testimonial";
import Marquee from "../Component/HomeCode/Marquee";

function Home() {
  return (
    <>
      <BannerSection />
      <QualitySection />
      <ProductSlider />
      <Philosophy />
      <Recipe />
      <Testimonials />
      <Marquee />
    </>
  );
}

export default Home;