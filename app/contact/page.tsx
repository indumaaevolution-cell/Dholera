import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import ContactSection from "@/app/components/ContactSection";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <div className="pt-20"> {/* Add padding for fixed header if any */}
        <ContactSection showBanner={true} />
      </div>
      <Footer />
    </main>
  );
}
