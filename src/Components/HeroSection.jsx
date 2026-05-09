import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useScroll } from "framer-motion";

// Assets
import image1 from "../assets/hero-left.jpg";
import image2 from "../assets/hero-right1.jpg";
import image3 from "../assets/hero-right2.webp";

const stats = [
  { value: "50+", label: "Projects Delivered", icon: "🚀" },
  { value: "2+", label: "Years of Mastery", icon: "⏳" },
  { value: "40+", label: "Global Partners", icon: "🌍" },
];

// --- ADVANCED 3D HOVER COMPONENT ---
const HoverCard = ({ children, className, intensity = 15 }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-150, 150], [intensity, -intensity]);
  const rotateY = useTransform(x, [-150, 150], [-intensity, intensity]);

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  return (
    <motion.div
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, perspective: 1200 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function HeroSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section 
      ref={containerRef}
      className="relative bg-[#030008] text-white overflow-hidden py-24 px-6 md:py-40 md:px-12"
    >
      {/* --- NOISE OVERLAY & GAUSSIAN BLURS --- */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[url('https://imgs.search.brave.com/xYvo9SZhGyxIDEd9qNieOv_9RHJyJS5Hhw5G8Bk1szc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzkv/NTEwLzUzOC9zbWFs/bC9hYnN0cmFjdC1k/YXJrLXB1cnBsZS1i/YWNrZ3JvdW5kLXdp/dGgtc29mdC1saWdo/dC1yYXlzLXZpZGVv/LmpwZw')]" />
      
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-purple-600/10 rounded-full blur-[140px]" 
        />
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[140px]" />
      </div>

      {/* --- FLOATING BACKGROUND TEXT --- */}
      <motion.div 
        style={{ y: yText }}
        className="absolute top-20 left-0 w-full whitespace-nowrap opacity-[0.02] pointer-events-none select-none"
      >
        <h2 className="text-[20rem] font-black tracking-tighter">.</h2>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* LEFT CONTENT */}
          <div className="space-y-10 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1 rounded-full border border-purple-500/30 bg-purple-500/5 text-purple-400 text-xs font-bold tracking-[0.3em] uppercase mb-6">
                Based in India • Working Worldwide
              </span>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.95] uppercase">
                Elevating <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-purple-200 to-purple-600">
                  Brands Online
                </span>
              </h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed font-light italic"
            >
              We don't just build websites; we engineer digital legacies with high-end aesthetics and cutting-edge performance.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-6 justify-center lg:justify-start"
            >
              <button className="group relative px-10 py-5 bg-white text-black font-black uppercase tracking-widest rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
                <span className="relative z-10">Start Project</span>
                <div className="absolute inset-0 bg-purple-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </button>
              
              <button className="group flex items-center gap-3 px-8 py-5 border border-white/10 rounded-full font-bold hover:bg-white/5 transition-all">
                Our Work <i className="fa-solid fa-arrow-right group-hover:translate-x-2 transition-transform" />
              </button>
            </motion.div>
          </div>

          {/* RIGHT CONTENT: LAYERED IMAGES */}
          <div className="relative flex justify-center items-center h-[500px] md:h-[600px]">
            <HoverCard intensity={20} className="relative z-20 w-full max-w-md">
               <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(168,85,247,0.2)] group">
                  <img src={image1} alt="work" className="w-full h-auto transform transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 flex items-end">
                    <p className="text-white font-bold tracking-widest uppercase text-sm">View Portfolio</p>
                  </div>
               </div>
            </HoverCard>

            {/* --- UPDATED: Floating Mini Cards (Straightened and Enlarged) --- */}
            <motion.div 
              animate={{ y: [0, -25, 0] }} // Slightly increased vertical movement
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              // Changed angle from rotate-12 to rotate-0, increased size on mobile and md screens
              className="absolute -top-16 -right-6 md:-top-20 md:-right-16 z-30 w-40 md:w-56 rounded-2xl border border-white/20 shadow-2xl overflow-hidden rotate-0 bg-[#0a0014]"
            >
              <img src={image2} alt="mini-card-1" className="w-full h-auto object-cover" />
            </motion.div>

            <motion.div 
              animate={{ y: [0, 25, 0] }} // Slightly increased vertical movement
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              // Changed angle from -rotate-12 to rotate-0, increased size on mobile and md screens
              className="absolute -bottom-16 -left-6 md:-bottom-20 md:-left-16 z-30 w-40 md:w-56 rounded-2xl border border-white/20 shadow-2xl overflow-hidden rotate-0 bg-[#0a0014]"
            >
              <img src={image3} alt="mini-card-2" className="w-full h-auto object-cover" />
            </motion.div>
          </div>
        </div>

        {/* --- STATS SECTION: MASONRY STYLE --- */}
        <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              className="group relative p-12 rounded-[2rem] border border-white/5 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-md overflow-hidden transition-all hover:border-purple-500/40"
            >
              <div className="absolute top-0 right-0 p-6 text-3xl opacity-20 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500">
                {item.icon}
              </div>
              <h2 className="text-6xl font-black mb-2 bg-gradient-to-r from-white via-white to-purple-500 bg-clip-text text-transparent">
                {item.value}
              </h2>
              <p className="text-gray-500 font-bold uppercase tracking-[0.2em] text-[10px]">
                {item.label}
              </p>
              {/* Card Glow Effect */}
              <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-purple-600/20 blur-[40px] rounded-full group-hover:bg-purple-600/40 transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}