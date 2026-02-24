import Navigation from "@/app/components/Navigation";
import Hero from "@/app/components/Hero";
import Gallery from "@/app/components/Gallery";
import Services from "@/app/components/Services";
import BookingForm from "@/app/components/BookingForm";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Gallery />
      <Services />
      <BookingForm />
      <Footer />
    </main>
  );
}
