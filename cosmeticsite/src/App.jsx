import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import { useBooking } from "./hooks/useBooking";
import Booking from "./sections/Booking/Booking";
import FAQ from "./sections/FAQ/FAQ";
import Hero from "./sections/Hero/Hero";
import HowItWorks from "./sections/HowItWorks/HowItWorks";
import Occasions from "./sections/Occasions/Occasions";
import Services from "./sections/Services/Services";
import WhySajna from "./sections/WhySajna/WhySajna";
import "./App.css";

export default function App() {
  const booking = useBooking();

  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectOccasion = ({ occasionName, servicesList }) => {
    booking.preselectServiceAndOccasion({ occasionName, servicesList });
  };

  return (
    <div className="app-shell">
      <Navbar selectedCount={booking.formData.services.length} />

      <main>
        <Hero />

        <Services
          selectedServices={booking.formData.services}
          onToggleService={booking.toggleService}
          onRequestServices={scrollToBooking}
        />

        <Occasions
          selectedOccasion={booking.formData.occasion}
          onSelectOccasion={handleSelectOccasion}
        />

        <HowItWorks />

        <WhySajna />

        <Booking booking={booking} />

        <FAQ />
      </main>

      <Footer />

      <WhatsAppButton selectedServices={booking.formData.services} />
    </div>
  );
}
