import Header from "./components/Header";
import Home from "./Home";
import FounderSection from "./components/FounderSection";
import ReviewsSection from "./components/ReviewsSection";
import NewsEvents from "./components/NewsEvents";
import ContactSection from "./components/ContactSection";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main>
      <Header />
      <Home />
      <FounderSection />
      <ReviewsSection />
      <NewsEvents />
      <ContactSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
