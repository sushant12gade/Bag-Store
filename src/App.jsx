import FeaturedProducts from "./Components/FeaturedProducts";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import HeroBanner from "./Components/Hero";
import Offers from "./Components/Offers";
import TestimonialAndNewsletter from "./Components/TestimonialAndNewsletter";
import TopCategories from "./Components/TopCategories";

export default function APP() {
  return (<div className="min-h-screen flex flex-col font-sans bg-background text-foreground transition-colors duration-300 ">
    <Header />
    <main className="flex-grow">
      <HeroBanner />
      <TopCategories />
      <FeaturedProducts />
      <Offers />
      <TestimonialAndNewsletter />
    </main>
    <Footer />
  </div>)

}