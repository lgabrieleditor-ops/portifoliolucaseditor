import React, { useEffect, useRef, useState } from 'react';

const LogoReveal = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    const currentSection = sectionRef.current;
    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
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