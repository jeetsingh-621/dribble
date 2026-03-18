"use client";
import React, { useState, useEffect } from 'react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div className={`fixed bottom-8 right-8 z-50 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
      <button
        onClick={scrollToTop}
        className="w-12 h-12 rounded-full bg-white border border-[#e7e7e9] shadow-lg flex items-center justify-center text-[#6e6d7a] hover:text-[#0d0c22] hover:border-[#6e6d7a] transition-all group"
        aria-label="Scroll to top"
      >
        <i className="ri-arrow-up-line text-2xl group-hover:-translate-y-1 transition-transform"></i>
      </button>
    </div>
  );
};

export default ScrollToTop;
