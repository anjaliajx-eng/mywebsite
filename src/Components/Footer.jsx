import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { iconClass: "fa-brands fa-instagram", href: "https://instagram.com/yourhandle", color: "hover:text-pink-500" },
    { iconClass: "fa-brands fa-linkedin-in", href: "https://linkedin.com/in/yourprofile", color: "hover:text-blue-500" },
    { iconClass: "fa-brands fa-github", href: "https://github.com/yourusername", color: "hover:text-white" },
    { iconClass: "fa-brands fa-x-twitter", href: "https://x.com/yourhandle", color: "hover:text-sky-400" },
  ];

  // Objects use karein taaki hum labels aur IDs dono manage kar sakein
  const exploreLinks = [
    { name: 'Home', id: 'hero' }, 
    { name: 'Services', id: 'services' }, 
    { name: 'Portfolio', id: 'portfolio' }, 
    { name: 'Contact', id: 'contact' }
  ];

  // Expertise section: each service navigates to its detail page
  const serviceLinks = [
    { name: 'Web Development', slug: 'web-development' },
    { name: 'App Development', slug: 'app-development' },
    { name: 'Digital Marketing', slug: 'digital-marketing' },
    { name: 'UI/UX Design', slug: 'ui-ux-design' },
    { name: 'Software Development', slug: 'software-development' },
  ];

  const navigate = useNavigate();
  // SPA navigation for footer links
  const handleNavigate = (id) => {
    if (id === 'hero') {
      navigate('/');
    } else if (id === 'services') {
      navigate('/services');
    } else if (id === 'portfolio') {
      navigate('/portfolio');
    } else if (id === 'contact') {
      navigate('/contact');
    }
  };

  return (
    <footer className="relative bg-[#050505] pt-24 pb-12 overflow-hidden border-t border-white/5 font-sans">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-orange-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">
          
          {/* Section 1: Brand */}
          <div className="lg:col-span-4 space-y-8">
            <h2 className="text-4xl font-black italic tracking-tighter uppercase text-white cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              Kunal<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-500">Connects</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed font-light">
              Elevating brands through high-performance digital solutions.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank" // Naye tab mein kholne ke liye
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className={`w-12 h-12 flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 ${social.color}`}
                >
                  <i className={social.iconClass}></i>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Section 2: Navigation (Working Links) */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold uppercase tracking-[0.2em] text-[10px] mb-8 opacity-50">Navigation</h3>
            <ul className="space-y-4">
              {exploreLinks.map((item) => (
                <li key={item.name}>
                  <button 
                    onClick={() => handleNavigate(item.id)}
                    className="group flex items-center text-gray-400 hover:text-white transition-colors"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{item.name}</span>
                    <i className="fa-solid fa-arrow-up-right-from-square ml-2 text-[10px] opacity-0 group-hover:opacity-100 transition-all"></i>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Expertise */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold uppercase tracking-[0.2em] text-[10px] mb-8 opacity-50">Expertise</h3>
            <ul className="space-y-4">
              {serviceLinks.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(`/services/${item.slug}`)}
                    className="text-gray-400 hover:text-white transition-colors block text-left"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 4: Contact (Real Links) */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold uppercase tracking-[0.2em] text-[10px] mb-8 opacity-50">Get In Touch</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-500">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <a 
                  href="https://maps.google.com/?q=Noida+Sector-132" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 text-sm leading-tight mt-1 hover:text-white transition-colors"
                >
                  Noida, Sector-132, <br/>Uttar Pradesh, India
                </a>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all duration-500">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <a href="mailto:Kunalconnects07@gmail.com" className="text-gray-400 text-sm group-hover:text-white transition-colors">Kunalconnects07@gmail.com</a>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <a href="tel:+917739089115" className="text-gray-400 text-sm group-hover:text-white transition-colors">+91 7739089115</a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-medium">
            © {currentYear} KunalConnects — All Rights Reserved
          </p>
          <div className="flex gap-8">
            <a href="/privacy" className="text-[10px] uppercase tracking-[0.3em] text-gray-500 hover:text-white transition-colors">Privacy</a>
            <a href="/terms" className="text-[10px] uppercase tracking-[0.3em] text-gray-500 hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;