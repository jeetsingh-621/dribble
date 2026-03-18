"use client";
import React, { useState } from 'react';

const BottomBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#0d0c22] text-white z-[60] animate-in slide-in-from-bottom duration-500 border-t border-white/10">
      <div className="section-container py-4 md:py-5 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8 relative">
      <div className="flex items-center gap-4 flex-1 text-center md:text-left">
        <p className="text-[13px] md:text-[15px] font-medium leading-relaxed max-w-[800px]">
          Get 20% (up to $100) off your first payment for design and development services on Dribbble! Use code <span className="font-bold underline tracking-wide">WELCOME20</span> 🥳
        </p>
      </div>
      <div className="flex items-center gap-5 w-full md:w-auto justify-center md:justify-end">
        <button className="bg-white text-[#0d0c22] px-8 py-2.5 rounded-full font-bold text-sm hover:translate-y-[-1px] active:translate-y-[0px] transition-all whitespace-nowrap shadow-sm">
          Get Started
        </button>
        <button 
          onClick={() => setIsVisible(false)}
          className="p-1 text-white/50 hover:text-white transition-colors cursor-pointer absolute top-2 right-0 md:relative md:top-0 md:right-0"
        >
          <i className="ri-close-line text-2xl"></i>
        </button>
      </div>
      </div>
    </div>
  );
};

export default BottomBanner;
