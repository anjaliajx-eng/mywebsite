import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Globe, Palette, Smartphone, Zap } from 'lucide-react';
import ui from '../assets/ui-portfolio-image.jpg';
import bg from '../assets/portfolio-bg-image.webp';
export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Web', 'UI/UX', 'Apps'];

  const projects = [
    { 
      id: 1, 
      title: "Digital Agency Web", 
      cat: "Web", 
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500", 
      size: "md:col-span-2 md:row-span-2",
      icon: <Globe size={20} />
    },
    { 
      id: 2, 
      title: "Fintech App", 
      cat: "Apps", 
      img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=500", 
      size: "md:col-span-1 md:row-span-1",
      icon: <Smartphone size={20} />
    },
    { 
      id: 3, 
      title: "Glassmorphism UI", 
      cat: "UI/UX", 
      img: ui, 
      size: "md:col-span-1 md:row-span-2",
      icon: <Palette size={20} />
    },
    { 
      id: 4, 
      title: "Speed Optimization", 
      cat: "Web", 
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=500", 
      size: "md:col-span-1 md:row-span-1",
      icon: <Zap size={20} />
    },
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.cat === activeFilter);

  return (
    <section className="min-h-screen bg-[#050505] pt-32 pb-20 px-6 md:px-12 relative overflow-hidden">
      
      {/* --- BACKGROUND GLOW EFFECT --- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-800px h-500px bg-purple-600/10 blur-[150px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- 1. HERO CONTENT SECTION --- */}
        <div className=" relative text-center py-16 md:py-24 overflow-hidden rounded-1rem">
            <img
            src={bg}
            alt="Background"
            className="absolute inset-0 w-full h-full object-cover opacity-20 -z-10 "
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-purple-300 text-[10px] font-black uppercase tracking-[0.4em] mb-8 inline-block backdrop-blur-md">
              Our Creative Universe
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter mb-6">
              KunalConnect <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                Portfolio
              </span>
            </h1>
             
            
            <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl font-medium italic leading-relaxed">
              Humne modern technology aur high-end aesthetics ka use karke brand identity ko ek naya mod diya hai.
            </p>
          </motion.div>
        </div>

        {/* --- 2. FILTER & HEADER SECTION --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 pt-10 border-t border-white/5">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-black text-white italic tracking-tighter uppercase">
              Filter <span className="text-purple-500">By Expertise</span>
            </h2>
            <div className="h-1 w-20 bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.8)]" />
          </div>

          <div className="flex flex-wrap gap-2 p-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-2xl shadow-2xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-8 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeFilter === cat 
                  ? 'bg-purple-600 text-white shadow-[0_0_25px_rgba(168,85,247,0.5)] scale-105' 
                  : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* --- 3. BENTO GRID SECTION --- */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-auto"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div 
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className={`relative rounded-[1.5rem] overflow-hidden cursor-pointer group ${project.size} border border-white/10 bg-[#0a0a0a]`}
              >
                {/* Image Layer */}
                <motion.img 
                  src={project.img} 
                  alt={project.title} 
                  whileHover={{ scale: 1.08 }} 
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="w-full h-full object-cover grayscale-20% group-hover:grayscale-0 transition-all"
                />

                {/* Glassmorphism Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                  <div className="flex justify-between items-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-purple-400">
                        {project.icon}
                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">
                          {project.cat}
                        </span>
                      </div>
                      <h3 className="text-3xl font-black text-white italic tracking-tighter leading-none">
                        {project.title}
                      </h3>
                    </div>
                    
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-black transition-all duration-500 group-hover:bg-purple-500 group-hover:text-white group-hover:rotate-360deg shadow-xl">
                      <ArrowUpRight size={28} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}