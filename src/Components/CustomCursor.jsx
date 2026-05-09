import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Motion values for smooth trailing
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring configuration for that "Premium/Liquid" feel
  const springConfig = { damping: 25, stiffness: 200 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(scrolled);
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  // Dynamic values based on scroll
  const spreadSize = 150 + (scrollProgress * 2.5);
  const blurIntensity = 50 + (scrollProgress * 0.5);
  
  // High-end color palette (Deep Purples & Cyans)
  const colors = [
    "radial-gradient(circle, rgba(168, 85, 247, 0.4), rgba(59, 130, 246, 0.3), transparent)",
    "radial-gradient(circle, rgba(236, 72, 153, 0.4), rgba(168, 85, 247, 0.3), transparent)",
    "radial-gradient(circle, rgba(34, 211, 238, 0.4), rgba(59, 130, 246, 0.3), transparent)",
  ];
  
  const colorIndex = Math.floor((scrollProgress / 101) * colors.length);

  return (
    <div className={`pointer-events-none fixed inset-0 z-[999] transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* 1. Main Glow Layer (Primary) */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
          width: spreadSize,
          height: spreadSize,
          background: colors[colorIndex] || colors[0],
          filter: `blur(${blurIntensity}px)`,
          borderRadius: "50%",
          mixBlendMode: "screen",
        }}
      />

      {/* 2. Secondary Aura (Larger & Slower) */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
          ease: "easeInOut"
        }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
          width: spreadSize * 1.8,
          height: spreadSize * 1.8,
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.1), transparent 70%)",
          filter: `blur(${blurIntensity * 1.5}px)`,
          borderRadius: "50%",
          opacity: 0.5,
        }}
      />

      {/* 3. The "Pointer" Dot (Modern Dot Cursor) */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: cursorX, // No spring for the dot, it stays sharp with mouse
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          width: "8px",
          height: "8px",
          backgroundColor: "white",
          borderRadius: "50%",
          boxShadow: "0 0 15px rgba(255,255,255,0.8)",
          zIndex: 1000,
        }}
      />
    </div>
  );
}