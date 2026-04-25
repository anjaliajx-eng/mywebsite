import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

// Assets (Keep your imports)
import image1 from "../assets/hero-left.jpg";
import image2 from "../assets/hero-right1.jpg";
import image3 from "../assets/hero-right2.webp";

const stats = [
  { value: "50+", label: "Completed Projects" },
  { value: "2+", label: "Years Experience" },
  { value: "40+", label: "Happy Clients" },
];

// --- 3D HOVER EFFECT COMPONENT ---
const HoverCard = ({ children, className }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  return (
    <motion.div
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, perspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function HeroSection() {
  return (
    <section className="relative bg-[#05010a] text-white overflow-hidden py-20 px-6 md:py-32 md:px-12">
      
      {/* --- DYNAMIC BACKGROUND --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-900/10 rounded-full blur-[100px] animate-pulse delay-700"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT CONTENT */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8 text-center md:text-left"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.1]">
            CRAFTING DIGITAL <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-red-400">
              EXPERIENCES
            </span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto md:mx-0 leading-relaxed">
            Turning ideas into high-performance web & mobile solutions with modern design, speed, and creativity.
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-full font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-purple-500/20">
              Explore Projects
            </button>
            <button className="border border-white/10 hover:bg-white/5 px-8 py-4 rounded-full font-medium transition-all">
              Our Process
            </button>
          </div>

          <HoverCard className="mt-12 group">
            <img src={image1} alt="work" className="rounded-3xl border border-white/10 shadow-2xl transition-all group-hover:border-purple-500/30" />
          </HoverCard>
        </motion.div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col items-center gap-12">
          <div className="flex gap-4 md:gap-8 items-center justify-center w-full">
            <motion.img 
              initial={{ rotate: -10, y: 20, opacity: 0 }}
              whileInView={{ rotate: -5, y: 0, opacity: 1 }}
              whileHover={{ rotate: 0, scale: 1.05, zIndex: 20 }}
              src={image2} 
              className="w-40 md:w-64 rounded-2xl border border-white/10 shadow-xl"
            />
            <motion.img 
              initial={{ rotate: 10, y: -20, opacity: 0 }}
              whileInView={{ rotate: 5, y: 0, opacity: 1 }}
              whileHover={{ rotate: 0, scale: 1.05, zIndex: 20 }}
              src={image3} 
              className="w-40 md:w-64 rounded-2xl border border-white/10 shadow-xl"
            />
          </div>
          <p className="text-gray-400 text-center max-w-sm italic">
            "Helping businesses establish a strong online presence through innovation and performance."
          </p>
        </div>
      </div>

      {/* --- STATS SECTION --- */}
      <div className="relative z-10 max-w-7xl mx-auto mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, backgroundColor: "rgba(255,255,255,0.05)" }}
            className="p-10 rounded-3xl border border-white/5 bg-white/2 text-center backdrop-blur-sm transition-colors"
          >
            <h2 className="text-5xl font-bold bg-linear-to-b from-white to-gray-500 bg-clip-text text-transparent">
              {item.value}
            </h2>
            <p className="text-gray-500 mt-2 font-medium uppercase tracking-widest text-xs">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}