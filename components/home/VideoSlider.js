"use client";
import React, { useState, useEffect, useRef } from 'react';
import { HERO_VIDEOS } from '@/constants';
import Image from 'next/image';

const VideoSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRefs = useRef([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Attempt to play the current video and pause others
    videoRefs.current.forEach((video, index) => {
      if (video) {
        if (index === currentIndex) {
          video.play().catch(() => {});
        } else {
          video.pause();
          video.currentTime = 0;
        }
      }
    });
  }, [currentIndex]);

  return (
    <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden bg-[#f3f3f4] border border-[#e7e7e9] group">
      {HERO_VIDEOS.map((item, index) => (
        <div 
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            src={item.video}
            poster={item.poster}
            className="w-full h-full object-cover"
            muted
            playsInline
            loop
          />
          
          {/* Designer Badge */}
          <div className="absolute bottom-6 right-6 z-10">
            <a 
              href={item.profile}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white flex items-center gap-2 text-xs font-semibold hover:bg-white/40 transition-all duration-300"
            >
              <div className="w-6 h-6 rounded-full overflow-hidden border border-white/50 relative">
                <Image 
                  src={item.avatar} 
                  alt={item.name} 
                  fill 
                  className="object-cover" 
                  unoptimized // External drip-style URLs often block optimizers
                />
              </div>
              {item.name}
            </a>
          </div>
        </div>
      ))}
      
      {/* Slider Indicators (Optional but good for UX) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {HERO_VIDEOS.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1 duration-500 rounded-full transition-all ${
              index === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default VideoSlider;
