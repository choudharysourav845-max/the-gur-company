import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SubHeader from "./Component/HeaderCode/SubHeader"

import Header from "./Component/HeaderCode/Header";
import Footer from "./Component/FooterCode/Footer";
import SubFooter from "./Component/FooterCode/SubFooter";
import Home from "./Pages/home";
import JaggeryPowderPage from "./Pages/JaggerPowder";
import JaggerySyrupPage from "./Pages/JaggerySyrup";
import JaggeryBlockPage from "./Pages/JaggeryBlock";
import JaggeryRecipePage from "./Pages/JaggeryRicpe";
import ReviewPage from "./Pages/Review";
import ContactUsPage from "./Pages/ContactUs";
import ProfilePage from "./Pages/Profile";
import OurStoryPage from "./Pages/OurStory";
import BlogPage from "./Pages/Blog";
import WishListPage from "./Pages/WishList";
import CartPage from "./Pages/Cart";
import FAQPage from "./Pages/FAQ";
import ShopPage from "./Pages/Shop";
import GiftSetsPage from "./Pages/Giftsset";
import PrivacyPolicyPage from "./Pages/Privacy&Policy";
import TermsAndConditionsPage from "./Pages/Term&Condition";
import CheckoutPage from "./Pages/Checkout";

function ScrollToHash() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash, pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <SubHeader />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jaggery-powder" element={<JaggeryPowderPage />} />
        <Route path="/jaggery-syrup" element={<JaggerySyrupPage />} />
        <Route path="/jaggery-block" element={<JaggeryBlockPage />} />
        <Route path="/recipes" element={<JaggeryRecipePage />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/contact-us" element={<ContactUsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/our-story" element={<OurStoryPage />} />
        <Route path="/blogs" element={<BlogPage />} />
        <Route path="/wishlist" element={<WishListPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/gift-sets" element={<GiftSetsPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
      </Routes>

      <Footer />
      <SubFooter />
    </BrowserRouter>
  );
}

export default App;
