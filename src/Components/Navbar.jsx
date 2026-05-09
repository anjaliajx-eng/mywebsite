import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Palette, Smartphone, Rocket, ChevronDown, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const servicesData = [
    { t: 'Web Development', d: 'Custom React & Next.js sites', i: <Globe size={20} />, path: '/services/web-development' },
    { t: 'UI/UX Design', d: 'Creative Interfaces', i: <Palette size={20} />, path: '/services/ui-ux-design' },
    { t: 'App Development', d: 'iOS & Android Solutions', i: <Smartphone size={20} />, path: '/services/app-development' },
    { t: 'Digital Marketing', d: 'SEO & Social Growth', i: <Rocket size={20} />, path: '/services/digital-marketing' },
    { t: 'Software Development', d: 'Scalable Software Solutions', i: <Rocket size={20} />, path: '/services/software-development' }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full h-20 bg-black/60 backdrop-blur-xl border-b border-white/10 z-100">
      <div className="max-w-7xl mx-auto h-full  z-90 px-6 md:px-12 flex items-center justify-between">
        
        {/* Logo */}
        <div className="shrink-0">
          <Link to="/" className="text-white text-2xl font-black tracking-tighter italic flex items-center">
            Kunal<span className="text-purple-500 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">Connects</span>
          </Link>
        </div>

        {/* DESKTOP LINKS (Hidden on Mobile) */}
        <div className="hidden lg:flex items-center gap-10">
          <ul className="flex items-center gap-8">
            <li><Link to="/" className="text-xs font-bold text-gray-400 hover:text-purple-400 transition-all uppercase tracking-[0.2em]">Home</Link></li>
            
            <li className="group relative py-7">
              <button className="flex items-center gap-1 text-xs font-bold text-gray-400 group-hover:text-purple-400 transition-all uppercase tracking-[0.2em] outline-none">
                Services <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180" />
              </button>
              {/* Desktop Mega Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-137.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pointer-events-none group-hover:pointer-events-auto">
                <div className="mt-2 p-6 bg-[#0d0d0d]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_25px_50px_rgba(168,85,247,0.2)]">
                  <div className="grid grid-cols-2 gap-4">
                    {servicesData.map((s, i) => (
                      <Link key={i} to={s.path} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-purple-500/20 transition-all group/item">
                        <div className="w-11 h-11 flex items-center justify-center bg-purple-500/10 text-purple-400 rounded-xl group-hover/item:bg-purple-600 group-hover/item:text-white transition-all">{s.i}</div>
                        <div>
                          <div className="text-sm font-bold text-gray-100 group-hover/item:text-purple-400">{s.t}</div>
                          <div className="text-[11px] text-gray-500 mt-1">{s.d}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </li>

            {/* Desktop Links - Is loop ko check karein */}
           {['Portfolio', 'About', 'Contact'].map((item) => (
              <li key={item}>
              <Link 
               to={`/${item.toLowerCase()}`} // Yeh path '/portfolio' banayega
                  className="text-xs font-bold text-gray-400 hover:text-purple-400 transition-all uppercase tracking-[0.2em]"
               >
                 {item}
                </Link>
                 </li>
               ))}
          </ul>
          <button className="px-8 py-3 bg-white text-black text-[11px] font-black rounded-full uppercase tracking-widest hover:bg-purple-600 hover:text-white transition-all shadow-lg shadow-purple-600/20">Let's Talk</button>
        </div>

        {/* MOBILE MENU TOGGLE BUTTON */}
        <button className="lg:hidden text-white p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Dark Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed top-20 left-0 right-0 bottom-0 bg-black z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      {/* MOBILE DRAWER (Slide-in Menu) */}
      <div className={`fixed top-20 right-0 bottom-0 w-80 bg-black lg:hidden transition-transform duration-500 ease-in-out z-50 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-[calc(100vh-80px)] p-8 overflow-y-auto custom-scrollbar">
          <ul className="flex flex-col gap-2">
            <li className='py-4 border-b border-white/5'>
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold uppercase tracking-widest  text-gray-300 active:text-purple-500">Home</Link></li>
            
            {/* Mobile Services Accordion */}
            <li className='py-4 border-b border-white/5'>
              <button 
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="w-full flex justify-between items-center text-xl font-bold uppercase tracking-widest  text-purple-400"
              >
                Services <ChevronDown className={`transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${isServicesOpen ? 'max-h-500px opacity-100 mt-6' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                <div className="grid gap-4 pl-4">
                  {servicesData.map((s, i) => (
                    <Link key={i} to={s.path} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="text-purple-400">{s.i}</div>
                      <span className="text-sm font-semibold">{s.t}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </li>

            {['Portfolio', 'About', 'Contact'].map((item) => (
              <li key={item} className='py-4 border-b border-white/5'>
                <Link to={`/${item.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold uppercase tracking-widest  text-gray-300 active:text-purple-500">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
          
          <button className="mt-10 w-full py-5 bg-purple-600 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-purple-600/30">
            Let's Talk
          </button>
        </div>
      </div>
    </nav>
  );
}