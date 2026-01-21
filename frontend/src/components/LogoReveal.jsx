import React, { useEffect, useRef, useState } from 'react';
import { logoVideoUrl } from '../mock';

const LogoReveal = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
            if (videoRef.current) {
              videoRef.current.play();
              processVideo();
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isVisible]);

  const processVideo = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    
    const drawFrame = () => {
      if (video.paused || video.ended) {
        return;
      }

      // Set canvas size to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Draw the video frame
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Get the image data
      const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = frame.data;

      // Remove green screen (chroma key)
      for (let i = 0; i < data.length; i += 4) {
        const red = data[i];
        const green = data[i + 1];
        const blue = data[i + 2];

        // Detect bright green pixels
        if (green > 100 && green > red * 1.5 && green > blue * 1.5) {
          // Make pixel transparent
          data[i + 3] = 0;
        }
      }

      // Put the processed frame back
      ctx.putImageData(frame, 0, 0);

      // Continue processing
      animationFrameRef.current = requestAnimationFrame(drawFrame);
    };

    // Start processing when video can play
    video.addEventListener('playing', drawFrame);
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-4xl w-full">
        <video
          ref={videoRef}
          className="hidden"
          muted
          loop
          playsInline
          crossOrigin="anonymous"
        >
          <source src={logoVideoUrl} type="video/mp4" />
        </video>
        <canvas
          ref={canvasRef}
          className="w-full h-auto"
          style={{
            maxWidth: '100%',
            height: 'auto'
          }}
        />
      </div>
    </section>
  );
};

export default LogoReveal;