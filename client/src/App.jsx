import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./components/landing/Hero";
import Servicesamenities from "./components/landing/Servicesamenities";
import History from "./components/landing/History";
import Gallery from "./components/landing/Gallery";
import Location from "./components/landing/Location";
import Experiencias from "./components/landing/Experiencias";
import Reviews from "./components/landing/Reviews";
import CTA from "./components/landing/CTA";
import Contact from "./components/landing/Contact";
import WhatsappButton from "./components/ui/WhatsappButton";

function App() {
  return (
    <div>
      <Navbar />

      <Hero />

      <History />

      <Experiencias />

      <Gallery />

      <Servicesamenities />

      <Location />

      <Reviews />

      <CTA />

      <Contact />

      <Footer />

      <WhatsappButton />
    </div>
  );
}

export default App;
