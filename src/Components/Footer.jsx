import React from 'react';
// Icons ke liye (npm install lucide-react agar nahi kiya hai toh)
import { MapPin, Mail, Phone, } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#080808] pt-10 pb-10 border-t border-white/5 mt-0 font-sans text-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-3xl font-bold text-orange-500 mb-6">KunalConnects</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            KUNALCONNECTS Is A Forward-Thinking Digital Solutions Company Focused On Innovation, Performance, And Results. 
            We Specialize In Helping Businesses Establish A Strong Online Presence.
          </p>
        </div>

        {/* Explore Links */}
        <div>
          <h3 className="text-lg font-bold mb-6 underline underline-offset-8 decoration-purple-500">Explore</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li className="hover:text-purple-400 cursor-pointer transition-colors">Home</li>
            <li className="hover:text-purple-400 cursor-pointer transition-colors">Services</li>
            <li className="hover:text-purple-400 cursor-pointer transition-colors">Portfolio</li>
            <li className="hover:text-purple-400 cursor-pointer transition-colors">Contact</li>
          </ul>
        </div>

        {/* Services Links */}
        <div>
          <h3 className="text-lg font-bold mb-6 underline underline-offset-8 decoration-purple-500">Our Services</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li className="hover:text-purple-400 cursor-pointer transition-colors">Web Development</li>
            <li className="hover:text-purple-400 cursor-pointer transition-colors">Digital Marketing</li>
            <li className="hover:text-purple-400 cursor-pointer transition-colors">App Development</li>
            <li className="hover:text-purple-400 cursor-pointer transition-colors">Software Development</li>
            <li className="hover:text-purple-400 cursor-pointer transition-colors">UI/UX</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-bold mb-6 underline underline-offset-8 decoration-purple-500">Contact Info</h3>
          <div className="space-y-4 text-gray-400 text-sm">
            <div className="flex gap-3">
              <MapPin size={18} className="text-orange-500 shrink-0" /> 
              <span>Noida,India</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-orange-500" /> 
              <a href="mailto:Kunalconnnects07@gmail.com" className="hover:text-white">Kunalconects07@gmail.com</a>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-orange-500" /> 
              <a href="tel:+917739089115" className="hover:text-white">+91 7739089115</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-gray-500">
          © 2026 KunalConnects. All Rights Reserved. Unauthorized Use Is Prohibited.
        </p>
      </div>
    </footer>
  );
};

export default Footer;