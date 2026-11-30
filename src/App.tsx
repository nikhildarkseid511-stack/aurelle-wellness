import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { About } from './pages/About';
import { Booking } from './pages/Booking';
import { Contact } from './pages/Contact';
import { Experience } from './pages/Experience';
import { FAQ } from './pages/FAQ';
import { Gallery } from './pages/Gallery';
import { Home } from './pages/Home';
import { TreatmentDetail } from './pages/TreatmentDetail';
import { Treatments } from './pages/Treatments';

const DARK_HERO_PREFIXES = ['/', '/treatments', '/experience', '/about', '/gallery', '/services/'];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const hasDarkHero =
    location.pathname === '/' ||
    DARK_HERO_PREFIXES.some(
      (prefix) => prefix !== '/' && location.pathname.startsWith(prefix)
    );

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-espresso">
      <ScrollToTop />
      <Navbar hasDarkHero={hasDarkHero} />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/treatments" element={<Treatments />} />
            <Route path="/services/:slug" element={<TreatmentDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
