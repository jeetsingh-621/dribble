"use client";
import React from "react";
import { POPULAR_TAGS } from "@/constants";
import Button from "@/components/ui/Button";
import VideoSlider from "./VideoSlider";
import { motion } from "framer-motion";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] },
    },
  };

  return (
    <motion.section 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="section-container pt-4 md:pt-8 md:pb-20 flex flex-col gap-12 lg:gap-16"
    >
      {/* Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center overflow-hidden">
        <div className="flex flex-col gap-6 md:gap-10 text-center lg:text-left items-center lg:items-start">
          <motion.h1 
            variants={itemVariants}
            className="text-[32px] md:text-[48px] font-bold md:italic text-secondary leading-[1.1] tracking-normal md:tracking-[-0.02em] max-w-[280px] md:max-w-[600px] lg:max-w-none"
          >
            Discover the <br className="hidden md:block" /> World's Top Designers
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-base leading-tight max-w-[440px]"
          >
            Explore work from the most talented and accomplished designers ready
            to take on your next project.
          </motion.p>

          {/* Action Tabs & Search */}
          <motion.div variants={itemVariants} className="flex flex-col gap-2 md:gap-6 w-full mt-4 md:mt-0 max-w-[620px]">
            <div className="flex flex-wrap items-center justify-center lg:justify-start md:gap-8 gap-6 text-[15px] font-semibold text-muted">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1 cursor-pointer group bg-[#3a3546] text-white px-5 py-1.5 rounded-full transition-smooth shadow-sm"
              >
                <i className="ri-image-line text-lg"></i>
                Shots
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1 cursor-pointer text-black transition-smooth whitespace-nowrap"
              >
                <i className="ri-user-line text-lg text-black"></i>
                Designers
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1 cursor-pointer text-black transition-smooth whitespace-nowrap"
              >
                <i className="ri-file-list-2-line text-lg text-black"></i>
                Services
              </motion.button>
            </div>

            <div className="relative group w-full">
              <input
                type="text"
                placeholder="What type of design are you interested in?"
                className="w-full bg-[#f3f3f4] border border-transparent font-medium px-4 py-4 rounded-full outline-none focus:bg-white focus:border-primary/20 focus:ring-2 focus:ring-primary/10 transition-all text-sm placeholder:text-gray-600"
              />
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 aspect-square bg-primary text-white rounded-full flex items-center justify-center hover:bg-[#f082ac] transition-all shadow-lg shadow-primary/20"
              >
                <i className="ri-search-line text-xl md:text-xl"></i>
              </motion.button>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center justify-center lg:justify-start gap-4 w-full">
            <span className="text-sm font-semibold text-muted whitespace-nowrap">Popular:</span>
            <div className="flex overflow-x-auto no-scrollbar items-center gap-2 md:gap-3 w-full pb-2 md:pb-0 md:flex-nowrap lg:flex-wrap">
              {POPULAR_TAGS.map((tag) => (
                <motion.button
                  key={tag}
                  whileHover={{ scale: 1.05, borderColor: "var(--color-muted)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-full border border-border text-sm font-semibold text-secondary cursor-pointer transition-all whitespace-nowrap shrink-0"
                >
                  {tag}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.33, 1, 0.68, 1] }}
          className="w-full h-full lg:pl-4"
        >
          <VideoSlider />
        </motion.div>
      </div>

      {/* Project Brief Promo Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="w-full bg-[#f8f8fc] rounded-2xl px-6 py-4 flex flex-col md:flex-row items-center gap-6 md:gap-8 border border-[#efeeea]"
      >
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="shrink-0 relative group cursor-pointer"
          >
            <div className="absolute inset-0 bg-primary/10 blur-xl rounded-full opacity-50 transition-opacity group-hover:opacity-80" />
            
            <div className="relative bg-white px-5 py-3 rounded-full border border-border shadow-sm flex items-center gap-1">
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-primary text-base">
                  <i className="ri-sparkling-fill"></i>
                </div>
                <span className="font-semibold text-sm text-secondary">Start a Project Brief</span>
                <span className="bg-primary text-white text-[8px] uppercase font-bold px-1.5 py-0.5 rounded-full -mt-4 -mr-2 shadow-sm border border-white">New</span>
            </div>
          </motion.div>

          <div className="flex-1 text-left">
            <p className="text-sm font-medium text-secondary opacity-80 md:opacity-60">
                Tell us what you need and instantly connect with world-class talent ready to work on your project.
            </p>
          </div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
