"use client";
import React, { useState } from 'react';
import { PROJECTS, CATEGORIES } from '@/constants';
import ProjectCard from './ProjectCard';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectGrid = () => {
  const [activeCategory, setActiveCategory] = useState("Discover");
  const [visibleCount, setVisibleCount] = useState(8);
  const [isLoading, setIsLoading] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentSort, setCurrentSort] = useState("Popular");

  // Repeat data as requested by user
  const doubledProjects = [...PROJECTS, ...PROJECTS.map(p => ({ ...p, id: p.id + 100 }))];
  const displayedProjects = doubledProjects.slice(0, visibleCount);

  const handleLoadMore = () => {
    setIsLoading(true);
    // Simulate minor delay for premium feel
    setTimeout(() => {
      setVisibleCount(prev => Math.min(prev + 8, doubledProjects.length));
      setIsLoading(false);
    }, 600);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section className="section-container mt-8 pb-10">
      {/* Mobile-only Filter Row */}
      <div className="flex lg:hidden items-center justify-between mb-8 relative">
        <div className="relative">
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsSortOpen(!isSortOpen)}
            className="flex items-center gap-2 border border-border px-4 py-2.5 rounded-xl text-[15px] font-semibold text-secondary hover:border-muted transition-all bg-white shadow-sm min-w-[124px] justify-between"
          >
            {currentSort}
            <motion.i 
              animate={{ rotate: isSortOpen ? 180 : 0 }}
              className="ri-arrow-down-s-line text-lg opacity-60"
            ></motion.i>
          </motion.button>

          {/* Sort Dropdown */}
          <AnimatePresence>
            {isSortOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-[calc(100%+8px)] left-0 w-[240px] bg-white border border-border rounded-2xl shadow-xl z-50 py-3 origin-top-left"
              >
                <button 
                  onClick={() => { setCurrentSort("Popular"); setIsSortOpen(false); }}
                  className={`w-full flex items-center justify-between px-5 py-3 text-[15px] font-medium transition-colors ${currentSort === "Popular" ? "text-secondary bg-bg-light" : "text-muted hover:bg-bg-light"}`}
                >
                  Popular
                  {currentSort === "Popular" && <i className="ri-check-line text-lg"></i>}
                </button>
                <button 
                  onClick={() => { setCurrentSort("New & Noteworthy"); setIsSortOpen(false); }}
                  className={`w-full flex items-center justify-between px-5 py-3 text-[15px] font-medium transition-colors ${currentSort === "New & Noteworthy" ? "text-secondary bg-bg-light" : "text-muted hover:bg-bg-light"}`}
                >
                  New & Noteworthy
                  {currentSort === "New & Noteworthy" && <i className="ri-check-line text-lg"></i>}
                </button>
                <div className="border-t border-[#f3f3f4] my-2 mx-5"></div>
                <button className="w-full text-left px-5 py-3 text-[15px] font-medium text-muted hover:bg-bg-light transition-colors">
                  Marketplace Highs
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 border border-border px-5 py-2.5 rounded-full text-[15px] font-semibold text-secondary hover:border-muted transition-all bg-white shadow-sm"
        >
          <i className="ri-equalizer-line"></i>
          Filters
        </motion.button>

        {/* Backdrop for mobile to close dropdown */}
        {isSortOpen && (
          <div 
            className="fixed inset-0 z-40 bg-transparent" 
            onClick={() => setIsSortOpen(false)}
          ></div>
        )}
      </div>

      {/* Category Selection Bar */}
      <div className="sticky top-[60px] z-[40] bg-white/90 backdrop-blur-md flex items-center justify-between mb-12 border-b border-border pb-4 pt-4 px-2 -mx-2 transition-all duration-300">
        <div className="flex items-center gap-6 md:gap-8 overflow-x-auto no-scrollbar py-2 w-full lg:w-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[15px] font-semibold whitespace-nowrap transition-all relative py-2 ${
                activeCategory === cat 
                  ? "text-secondary after:absolute after:bottom-[-5px] after:left-0 after:w-full after:h-[2px] after:bg-primary" 
                  : "text-muted hover:text-secondary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        {/* Mobile Scroll Indicator */}
        <div className="lg:hidden absolute right-0 top-1/2 -translate-y-1/2 flex items-center bg-linear-to-l from-white via-white to-transparent pl-8 pointer-events-none h-full">
            <i className="ri-arrow-right-s-line text-lg opacity-60"></i>
        </div>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="hidden lg:flex items-center gap-2 border border-border px-4 py-2 rounded-lg text-sm font-semibold hover:border-muted transition-all bg-white"
        >
          <i className="ri-equalizer-line"></i>
          Filters
        </motion.button>
      </div>

      {/* Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12"
      >
        <AnimatePresence mode="popLayout">
          {displayedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>

      {visibleCount < doubledProjects.length && (
        <div className="mt-20 flex justify-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLoadMore}
            disabled={isLoading}
            className="btn-outline px-10 flex items-center gap-3 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-secondary/10 border-t-secondary rounded-full animate-spin"></div>
                Loading...
              </>
            ) : (
              "Load More"
            )}
          </motion.button>
        </div>
      )}
    </section>
  );
};

export default ProjectGrid;
