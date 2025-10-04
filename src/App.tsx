import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import UpcomingEvents from "./components/UpcomingEvents";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import RevealOnScroll from "./components/RevealOnScroll";
import BookingPage from "./components/BookingPage"; // ✅ New Booking Page

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* ✅ Routes handle navigation */}
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <UpcomingEvents />
              <RevealOnScroll>
                <About />
              </RevealOnScroll>
              <Contact />
              <Footer />
            </>
          }
        />

        {/* Booking Page */}
        <Route path="/booking" element={<BookingPage />} />
      </Routes>
    </div>
  );
}

export default App;
