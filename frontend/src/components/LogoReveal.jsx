import React, { useEffect, useRef, useState } from 'react';

const LogoReveal = () => {
  const sectionRef = useRef(null);
  const [scale, setScale] = useState(0.3);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how much of the section is visible
      // When section is at bottom of screen, progress = 0
      // When section is at top of screen, progress = 1
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      
      // Calculate progress (0 to 1) based on scroll position
      // Start scaling when section enters viewport
      const startPoint = windowHeight;
      const endPoint = windowHeight / 2 - sectionHeight / 2;
      
      let progress = (startPoint - sectionTop) / (startPoint - endPoint);
      
      // Clamp progress between 0 and 1
      progress = Math.max(0, Math.min(1, progress));
      
      // Scale from 0.3 to 1.0 based on progress
      const newScale = 0.3 + (progress * 0.7);
      
      // Opacity from 0 to 1
      const newOpacity = progress;
      
      setScale(newScale);
      setOpacity(newOpacity);
    };

    // Initial check
    handleScroll();
    
    // Add scroll listener
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div 
        style={{
          transform: `scale(${scale})`,
          opacity: opacity,
          transition: 'transform 0.1s ease-out, opacity 0.1s ease-out'
        }}
      >
        <h1 className="text-9xl md:text-[12rem] font-black tracking-tighter text-center"
            style={{
              fontFamily: "'Inter', sans-serif",
              letterSpacing: '-0.05em',
              lineHeight: '0.9'
            }}>
          BIEL ZITO
        </h1>
      </div>
    </section>
  );
};

export default LogoReveal;