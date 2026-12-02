import { BrowserRouter, Routes, Route } from "react-router-dom";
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

function App() {
  return (
    <BrowserRouter>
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
      </Routes>

      <Footer />
      <SubFooter />
    </BrowserRouter>
  );
}

export default App;
