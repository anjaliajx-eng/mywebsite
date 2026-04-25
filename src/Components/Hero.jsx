import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import bgDefault from '../assets/bg-home.webp'; 
import bgChange from '../assets/bg-home2.webp'
const Hero = () => {
  const slides = [
    {
      id: 1,
      image: bgDefault,
      title: 'Setting a "High" Standard',
      description:'Elevate Your Digital Presence.Dominate Your Market.'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070',
      title: 'We Turn"Clicks"Into Clients',
      description: 'A Full-services marketing agency dedicated to taking your brand to the next level.lets make it happen '
    },
    {
      id:3,
      image:bgChange,
      title:'Your"Growth" Engine',
      description:'We Blend Creativity With Technology to  Accelerate Transformative Digital Experiences.'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative min-h-screen bg-[#0a0514] text-white overflow-hidden font-sans">
      
      {/* BACKGROUND LAYER */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={slides[currentIndex].image} 
            alt="background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0514]/80 via-transparent to-[#0a0514]" />
        </motion.div>
      </AnimatePresence>

      {/* HERO CONTENT */}
      <div className="container mx-auto px-6 md:px-10 min-h-screen flex flex-col justify-center relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          
          {/* Text Content Area */}
          <div className="w-full md:w-3/5 lg:w-1/2 space-y-6 text-center md:text-left pt-20 md:pt-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
              >
                {/* Responsive Font Sizes: Mobile (text-4xl), Tablet (text-6xl), Desktop (text-8xl) */}
                <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold leading-[1.1] md:leading-tight">
                  {slides[currentIndex].title.split('"').map((part, i) => (
                    i === 1 ? <span key={i} className="text-purple-500 italic block sm:inline">"{part}"</span> : part
                  ))}
                </h1>
                
                <p className="max-w-md mx-auto md:mx-0 text-gray-400 text-sm sm:text-base leading-relaxed mt-6">
                  {slides[currentIndex].description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side Glow (Desktop only for cleaner mobile look, or smaller on mobile) */}
          <div className="hidden md:flex w-full md:w-1/2 justify-center relative">
            <div className="w-[300px] h-[300px] lg:w-[450px] lg:h-[450px] bg-purple-600/20 rounded-full blur-[100px] animate-pulse" />
          </div>
        </div>
      </div>

      {/* BOTTOM INDICATORS - Fixed for Mobile */}
      <div className="absolute bottom-8 left-0 w-full px-6 flex justify-center md:justify-start md:px-10 space-x-2 z-20">
        {slides.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1 rounded-full transition-all duration-500 ${currentIndex === i ? 'w-12 bg-purple-500' : 'w-4 bg-gray-600/50 hover:bg-gray-500'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;