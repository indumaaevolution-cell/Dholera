import Home from "./Home";
import FounderSection from "./components/FounderSection";
import ReviewsSection from "./components/ReviewsSection";
import GallerySection from "./components/GallerySection";
import NewsEvents from "./components/NewsEvents";
import ContactSection from "./components/ContactSection";
import FaqSection from "./components/FaqSection";

export default function Page() {
  return (
    <main>
      <Home />
      <FounderSection />
      <ReviewsSection />
      <GallerySection />
      <NewsEvents />
      <ContactSection />
      <FaqSection />
    </main>
  );
}
