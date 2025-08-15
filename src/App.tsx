import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Homepage from './pages/Homepage';
import About from './pages/About';
import Services from './pages/Services';
import BookingSystem from './pages/BookingSystem';
import HealthAssistant from './pages/HealthAssistant';
import Testimonials from './pages/Testimonials';
import Blog from './pages/Blog';
import ClientPortal from './pages/ClientPortal';
import PartnerMarketplace from './pages/PartnerMarketplace';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/booking" element={<BookingSystem />} />
            <Route path="/health-assistant" element={<HealthAssistant />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/client-portal" element={<ClientPortal />} />
            <Route path="/partners" element={<PartnerMarketplace />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;