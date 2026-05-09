import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'; 

// Components
import Navbar from './Components/Navbar';
import Hero from './Components/Hero'; 
import HeroSection from './Components/HeroSection';
import Services from './Components/Services';
import WorkingProcess from './Components/Process';
import TechAndFAQ from './Components/Technology';
import Footer from './Components/Footer';
import Portfolio from './Components/Portfolio';
import About from './Components/About';
import Contact from './Components/Contact'

// Naya Page jo aap banayenge
import ServiceDetail from './Pages/ServicesDetails'; 

function App() {
  return (
    <Router>
      <div className="text-white min-h-screen bg-black">
        <Navbar /> {/* Navbar hamesha top par rahega */}

        <Routes>
          {/* LANDING PAGE (Home) */}
          <Route path="/" element={
            <>
              <Hero />
              <HeroSection />
              <Services />
              <WorkingProcess />
              <TechAndFAQ />
            </>
          } />
          {/* Portfolio, About, Contact, Services overview ke liye bhi aap yahan routes bana sakte hain */}
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />

          {/* SERVICE DETAIL PAGE */}
          {/* Jab dropdown click hoga, toh sirf ye niche wala component dikhega */}
          <Route path="/services/:serviceId" element={<ServiceDetail />} />
        </Routes>

        <Footer /> {/* Footer hamesha bottom par rahega */}
      </div>
    </Router>
  );
}

export default App;