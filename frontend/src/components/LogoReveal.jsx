import React, { useEffect, useRef, useState } from 'react';
import { logoVideoUrl } from '../mock';

const LogoReveal = () => {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
            if (videoRef.current) {
              videoRef.current.play();
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-4xl w-full">
        <video
          ref={videoRef}
          className="w-full h-auto"
          style={{
            mixBlendMode: 'multiply',
            filter: 'brightness(1.1) contrast(1.2)'
          }}
          muted
          playsInline
        >
          <source src={logoVideoUrl} type="video/mp4" />
        </video>
      </div>
    </section>
  );
};

export default LogoReveal;