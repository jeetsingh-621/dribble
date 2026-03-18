"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const ProjectCard = ({ project }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="group cursor-pointer"
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-3">
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
        >
          <Image 
            src={project.image} 
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
            priority={false}
          />
        </motion.div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
          <div className="flex items-center justify-between gap-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-white font-bold text-[15px] truncate drop-shadow-sm">
              {project.title}
            </h3>
            
            <div className="flex items-center gap-2 shrink-0">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-secondary hover:bg-gray-100 transition-colors shadow-sm"
              >
                <i className="ri-bookmark-line text-lg"></i>
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-secondary hover:bg-gray-100 transition-colors shadow-sm"
              >
                <i className="ri-heart-fill text-primary text-lg"></i>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 group/author">
          <div className="relative w-6 h-6 rounded-full overflow-hidden">
            <Image 
              src={project.avatar} 
              alt={project.designer}
              fill
              sizes="24px"
              className="object-cover"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-secondary hover:text-primary transition-colors">{project.designer}</span>
            {project.pro && (
              <span className="bg-[#ccc] text-white text-[9px] font-black px-1 rounded-[4px] uppercase leading-tight py-[2px]">PRO</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 text-muted">
          <div className="flex items-center gap-1 hover:text-primary transition-colors">
            <i className="ri-heart-fill text-sm"></i>
            <span className="text-[12px] font-semibold">{project.likes}</span>
          </div>
          <div className="flex items-center gap-1 hover:text-secondary transition-colors">
            <i className="ri-eye-fill text-sm"></i>
            <span className="text-[12px] font-semibold">{project.views}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
