import React, { useState, useEffect } from 'react';

export default function CustomCursor() {
  // Mouse position state: initial position screen ke bahar rakhte hain
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(scrolled);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []); 

  // Calculate spread size based on scroll progress (increases as you scroll)
  const spreadSize = 200 + (scrollProgress * 2);
  
  // Calculate blur intensity (more blur as you scroll)
  const blurIntensity = 40 + (scrollProgress * 0.6);

  // Color array that changes with scroll progress
  const colors = [
    "radial-gradient(circle, red, blue, purple, green, yellow, cyan)",
    "radial-gradient(circle, #ff006e, #00d4ff, #00ff88, #ffd60a)",
    "radial-gradient(circle, #ff0080, #ff006e, #00d4ff, #00ff88)",
    "radial-gradient(circle, #ffd60a, #ff006e, #00d4ff, #00ff88)"
  ];
  
  const colorIndex = Math.floor((scrollProgress / 100) * colors.length) % colors.length;

  return (
    <>
      {/* Main cursor glow */}
      <div
        style={{
          position: "fixed",
          top: mousePos.y + "px",
          left: mousePos.x + "px",
          width: spreadSize + "px",
          height: spreadSize + "px",
          borderRadius: "50%",
          pointerEvents: "none",
          transform: "translate(-50%, -50%)",
          background: colors[colorIndex],
          filter: `blur(${blurIntensity}px)`, 
          zIndex: 1,
          mixBlendMode: 'screen', 
          transition: 'transform 0.15s ease-out, width 0.3s ease-out, height 0.3s ease-out', 
        }}
      />
      
      {/* Secondary spread effect layer */}
      <div
        style={{
          position: "fixed",
          top: mousePos.y + "px",
          left: mousePos.x + "px",
          width: (spreadSize * 1.3) + "px",
          height: (spreadSize * 1.3) + "px",
          borderRadius: "50%",
          pointerEvents: "none",
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(255, 0, 110, 0.3), rgba(0, 212, 255, 0.2), transparent)",
          filter: `blur(${blurIntensity * 0.8}px)`, 
          zIndex: 1,
          mixBlendMode: 'screen', 
          opacity: scrollProgress / 100,
          transition: 'transform 0.15s ease-out, width 0.3s ease-out, height 0.3s ease-out, opacity 0.3s ease-out', 
        }}
      />
    </>
  );
}