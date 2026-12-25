import ContactSection from "@/app/components/ContactSection";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="pt-20">
        <ContactSection showBanner={true} />
      </div>
    </main>
  );
}
