import React, { useState, useEffect } from 'react';
import '../styles/ScrollEffect.css';

const ScrollEffect = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="scroll-container">
      {/* Main colorful progress bar */}
      <div 
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
      />
      
      {/* Multi-color gradient track */}
      <div className="scroll-track">
        <div className="scroll-gradient-segment segment-1"></div>
        <div className="scroll-gradient-segment segment-2"></div>
        <div className="scroll-gradient-segment segment-3"></div>
        <div className="scroll-gradient-segment segment-4"></div>
        <div className="scroll-gradient-segment segment-5"></div>
      </div>

      {/* Animated glow effect */}
      <div 
        className="scroll-glow"
        style={{ left: `${scrollProgress}%` }}
      />
    </div>
  );
};

export default ScrollEffect;
