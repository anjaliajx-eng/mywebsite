import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Globe, Palette, Smartphone, Zap, LayoutGrid } from 'lucide-react';

// Assets
import ui from '../assets/ui-portfolio-image.jpg';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const categories = ['All', 'Web', 'UI/UX', 'Apps'];

  const projects = [
    { id: 1, title: "Digital Agency Web", cat: "Web", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200", size: "md:col-span-2 md:row-span-2", icon: <Globe size={20} /> },
    { id: 2, title: "Fintech App", cat: "Apps", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800", size: "md:col-span-1 md:row-span-1", icon: <Smartphone size={20} /> },
    { id: 3, title: "Glassmorphism UI", cat: "UI/UX", img: ui, size: "md:col-span-1 md:row-span-2", icon: <Palette size={20} /> },
    { id: 4, title: "Speed Optimization", cat: "Web", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800", size: "md:col-span-1 md:row-span-1", icon: <Zap size={20} /> },
  ];

  const filteredProjects = activeFilter === 'All' ? projects : projects.filter(p => p.cat === activeFilter);

  // Function to count projects per category
  const getCount = (cat) => cat === 'All' ? projects.length : projects.filter(p => p.cat === cat).length;

  return (
    <section className="min-h-screen bg-[#050112] text-white selection:bg-purple-500/30 overflow-x-hidden font-sans">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[85vh] md:h-[95vh] flex items-center bg-gradient-to-br from-[#0a0224] to-[#050112] overflow-hidden border-b border-white/5">
        <div className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 md:px-20 relative z-20 flex flex-col md:flex-row items-center justify-between">
          <div className="w-full md:w-1/2 space-y-8 py-12 text-center md:text-left">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <span className="px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-[10px] font-black uppercase tracking-[0.4em] mb-6 inline-block backdrop-blur-md">
                Innovating the Future
              </span>
              <h1 className="text-6xl md:text-8xl font-black text-white italic leading-[0.9] tracking-tighter uppercase mb-4">
                Selected <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Works</span>
              </h1>
              <p className="text-gray-400 text-lg md:text-xl font-medium leading-relaxed max-w-lg italic">
                Crafting high-end digital experiences with precision and premium aesthetics.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <button className="px-10 py-4.5 bg-purple-600 text-white font-black rounded-2xl uppercase tracking-widest shadow-[0_10px_40px_rgba(168,85,247,0.3)] hover:scale-105 transition-all">
                Come in
              </button>
            </motion.div>
          </div>
          <div className="w-full md:w-1/2 relative flex items-center justify-center min-h-[500px]">
             <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="relative z-20 aspect-square w-[85%] rounded-full border-[12px] border-purple-900/40 shadow-[0_0_80px_rgba(168,85,247,0.2)] overflow-hidden">
                <img src="https://static.vecteezy.com/system/resources/thumbnails/042/629/821/small/ai-generated-happy-young-asian-businesswoman-in-the-office-background-photo.jpg" alt="Our Studio Work" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-center justify-center p-6">
                   <h3 className="text-white text-4xl md:text-5xl font-black text-center leading-none tracking-tighter italic uppercase opacity-90 drop-shadow-2xl mt-60">
                      Our <br /> Studio <br /> <span className="text-purple-500">Work</span>
                   </h3>
                </div>
             </motion.div>
             <div className="absolute left-[-5%] bottom-5 w-[60%] aspect-square rounded-full bg-purple-600/20 blur-[60px] -z-10" />
          </div>
        </div>
      </section>

      {/* --- 2. PREMIUM FILTER SECTION --- */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32">
        <div className="flex flex-col items-center mb-20 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-4">
                <div className="flex items-center justify-center gap-3">
                    <div className="h-[1px] w-8 bg-purple-500" />
                    <span className="text-xs font-black uppercase tracking-[0.5em] text-purple-400">Curated Projects</span>
                    <div className="h-[1px] w-8 bg-purple-500" />
                </div>
                <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">
                   Filter <span className="text-purple-600">Expertise</span>
                </h2>
            </motion.div>

            {/* --- MAGNETIC FILTER BAR --- */}
            <div className="mt-12 relative p-1.5 bg-white/5 border border-white/10 rounded-2xl md:rounded-full flex flex-wrap justify-center gap-1 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveFilter(cat)}
                        className={`relative px-8 py-3.5 rounded-xl md:rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-500 flex items-center gap-3 z-10 ${
                            activeFilter === cat ? 'text-white' : 'text-gray-500 hover:text-white'
                        }`}
                    >
                        {/* Magnetic Background Indicator */}
                        {activeFilter === cat && (
                            <motion.div 
                                layoutId="activePill"
                                className="absolute inset-0 bg-purple-600 rounded-xl md:rounded-full -z-10 shadow-[0_0_25px_rgba(168,85,247,0.6)]"
                                transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
                            />
                        )}
                        
                        {cat}
                        
                        {/* Project Count Badge */}
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[8px] transition-colors ${
                            activeFilter === cat ? 'bg-white text-purple-600' : 'bg-white/10 text-gray-400'
                        }`}>
                            {getCount(cat)}
                        </span>
                    </button>
                ))}
            </div>
        </div>

        {/* --- 3. BENTO GRID SECTION --- */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-40">
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div 
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className={`relative rounded-[2rem] overflow-hidden cursor-pointer group ${project.size} border border-white/5 bg-[#0a0a0a] shadow-2xl`}
              >
                <motion.img 
                  src={project.img} 
                  alt={project.title} 
                  whileHover={{ scale: 1.08 }} 
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                   <div className="flex justify-between items-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-purple-400">
                        {project.icon || <LayoutGrid size={18}/>}
                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">{project.cat}</span>
                      </div>
                      <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase">{project.title}</h3>
                    </div>
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-black shadow-xl group-hover:bg-purple-500 group-hover:text-white transition-colors">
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