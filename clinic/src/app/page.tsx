import { About } from "@/components/about";
import { BookingProvider } from "@/components/booking-context";
import { Contact } from "@/components/contact";
import { DentistJsonLd } from "@/components/dentist-json-ld";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Reviews } from "@/components/reviews";
import { Services } from "@/components/services";

export default function HomePage() {
  return (
    <>
      <DentistJsonLd />
      <Header />
      <main>
        <Hero />
        <BookingProvider>
          <Services />
          <About />
          <Reviews />
          <Contact />
        </BookingProvider>
      </main>
      <Footer />
    </>
  );
}
