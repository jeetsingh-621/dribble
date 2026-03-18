"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const CATEGORY_SHOTS = [
  { id: 1, name: "Branding", image: "https://cdn.dribbble.com/userupload/47088934/file/bd64375180a896aa7ac5a77ad517dba2.webp?format=webp" },
  { id: 2, name: "Web Design", image: "https://cdn.dribbble.com/userupload/47088690/file/b6f508b925e3a786b27ea783fd137ed0.png?format=webp" },
  { id: 3, name: "Mobile", image: "https://cdn.dribbble.com/userupload/47087497/file/9e997d7077134b7f54f8139c8a7df813.png?format=webp" },
  { id: 4, name: "Animation", image: "https://cdn.dribbble.com/userupload/47089485/file/14b115629a7016ddc176a60be5e405fb.png?format=webp" },
  { id: 5, name: "Illustration", image: "https://cdn.dribbble.com/userupload/45854573/file/70a6cbc104791ba4ae64fcf8ef4d13d5.png?format=webp" },
  { id: 6, name: "Product Design", image: "https://cdn.dribbble.com/userupload/18025563/file/original-8921532f920ced8a0e45d580cba5c49f.png?format=webp" },
  { id: 7, name: "Typography", image: "https://cdn.dribbble.com/userupload/47046970/file/ad8f2af3d408930437f9b04fc57d4075.jpg?format=webp" }
];

const CategorySlider = () => {
  // Triple the data for seamless infinite loop
  const LOOP_SHOTS = [...CATEGORY_SHOTS, ...CATEGORY_SHOTS, ...CATEGORY_SHOTS];

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1], staggerChildren: 0.05 }
    }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="w-full py-10 overflow-hidden flex flex-col items-center"
    >
      {/* Centered Top Button */}
      <motion.div variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }} className="mb-20">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-secondary text-white px-10 py-4 rounded-full font-bold text-[15px] hover:bg-[#3a3546] transition-smooth shadow-lg hover:shadow-xl"
        >
          Sign up to continue
        </motion.button>
      </motion.div>

      <div className="relative w-full group">
        {/* Continuous Loop Container */}
        <div className="flex animate-infinite-scroll hover:[animation-play-state:paused] gap-8 w-max px-0">
          {LOOP_SHOTS.map((item, index) => (
            <motion.div 
              key={index} 
              className="flex flex-col gap-6 shrink-0 cursor-pointer group/card"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Premium Stacked Effect */}
              <div className="relative w-[180px] md:w-[240px] aspect-[4/3] isolate">
                {/* 3rd Layer (Furthest back) */}
                <div className="absolute inset-0 bg-white group-hover/card:bg-[#a6e917] border border-border rounded-[20px] translate-x-3 translate-y-3 -z-30 opacity-40 transition-all duration-300 group-hover/card:translate-x-4 group-hover/card:translate-y-4" />
                {/* 2nd Layer (Middle) */}
                <div className="absolute inset-0 bg-white group-hover/card:bg-[#819de3] border border-[#9191e2] rounded-[20px] translate-x-1.5 translate-y-1.5 -z-20 opacity-70 transition-all duration-300 group-hover/card:translate-x-2 group-hover/card:translate-y-2" />
                
                {/* Main Card (Front) */}
                <div className="w-full h-full rounded-[20px] overflow-hidden border border-border bg-white shadow-sm relative group-hover/card:shadow-md transition-all duration-500">
                  <div className="relative w-full h-full">
                    <Image 
                      src={item.image} 
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 180px, 240px"
                      className="object-cover transition-transform duration-700"
                    />
                  </div>
                  {/* Subtle selection overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover/card:bg-black/5 transition-colors pointer-events-none" />
                </div>
              </div>

              {/* Centered Label */}
              <span className="text-[14px] text-black font-semibold text-left tracking-tight transition-colors group-hover/card:text-primary">
                {item.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Side Masks for depth */}
        <div className="absolute inset-y-0 left-0 w-32 hidden md:block bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 hidden md:block w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default CategorySlider;
