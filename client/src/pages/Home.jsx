import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/landing/Hero";
import History from "../components/landing/History";
import Gallery from "../components/landing/Gallery";
import Tours from "../components/landing/Tours";
import Rentals from "../components/landing/Rentals";
import Reviews from "../components/landing/Reviews";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
      <Navbar />

      <main className="max-w-6xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden">
        <Hero />

        <History />

        <Gallery />

        <Tours />

        <Rentals />

        <Reviews />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
