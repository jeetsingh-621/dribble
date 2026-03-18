"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { NAV_LINKS } from '@/constants';
import Button from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const NavbarContent = ({ isScrolled, isSearchDropdownOpen, setIsSearchDropdownOpen, searchCategory, setSearchCategory, activeDropdown, setActiveDropdown, isMobileMenuOpen, setIsMobileMenuOpen }) => (
  <div className={`w-full bg-white transition-all duration-300`}>
    <div className={`section-container flex items-center justify-between ${
      isScrolled ? "py-2" : "py-6"
    }`}>
    <div className="flex items-center gap-4 lg:gap-8 flex-1">
      {/* Mobile Menu Toggle */}
      <button 
        className="xl:hidden text-2xl p-1 text-black"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <i className={isMobileMenuOpen ? "ri-close-line" : "ri-menu-line"}></i>
      </button>

      <div className="shrink-0">
        <Link href="/" className="text-2xl md:text-[28px] font-bold tracking-tight">
          <span className="font-serif italic text-black">Dribbble</span>
        </Link>
      </div>

      {/* Sticky Search Bar - Only visible when scrolled */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div 
            initial={{ opacity: 0, x: -20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="hidden lg:flex items-center flex-1 max-w-[500px] bg-[#f3f3f4] rounded-full pl-6 pr-1 py-1 border border-transparent focus-within:bg-white focus-within:border-primary/20 transition-all ml-4 overflow-hidden"
          >
            <input 
              type="text" 
              placeholder="What are you looking for?" 
              className="bg-transparent border-none outline-none w-full text-sm font-medium text-secondary placeholder:text-muted"
            />
            <div className="flex items-center gap-2 shrink-0 pr-2">
              <div className="relative">
                <div 
                  className="flex items-center gap-1 cursor-pointer select-none"
                  onClick={() => setIsSearchDropdownOpen(!isSearchDropdownOpen)}
                >
                  <span className="text-[14px] font-semibold text-secondary whitespace-nowrap">{searchCategory}</span>
                  <i className={`ri-arrow-down-s-line text-lg text-secondary pt-0.5 transition-transform duration-300 ${isSearchDropdownOpen ? 'rotate-180' : ''}`}></i>
                </div>

                {/* Search Category Dropdown */}
                <AnimatePresence>
                  {isSearchDropdownOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute top-12 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-[0_4px_10px_rgba(0,0,0,0.15)] border border-border py-4 w-56 z-[120]"
                    >
                      {['Shots', 'Designers', 'Services'].map((option) => (
                        <div 
                          key={option}
                          className={`px-6 py-2.5 text-[15px] font-bold cursor-pointer transition-colors ${
                            searchCategory === option ? 'text-secondary' : 'text-muted hover:text-secondary'
                          }`}
                          onClick={() => {
                            setSearchCategory(option);
                            setIsSearchDropdownOpen(false);
                          }}
                        >
                          {option}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <button className="w-9 h-9 flex items-center justify-center bg-primary hover:bg-primary-hover rounded-full text-white transition-colors shrink-0 shadow-sm">
                <i className="ri-search-line text-lg font-bold"></i>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Desktop Nav */}
      <ul className={`hidden xl:flex items-center gap-6 font-semibold text-sm text-secondary`}>
        {NAV_LINKS.map((link) => (
          <li 
            key={link.label} 
            className="group relative cursor-pointer py-1"
            onMouseEnter={() => setActiveDropdown(link.label)}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div className="flex items-center gap-1 hover:text-muted transition-colors whitespace-nowrap">
              {link.label}
              {link.hasDropdown && (
                <i className={`ri-arrow-down-s-line text-lg transition-transform duration-300 ${activeDropdown === link.label ? 'rotate-180' : ''}`}></i>
              )}
            </div>

            <AnimatePresence mode="wait">
              {link.hasDropdown && activeDropdown === link.label && (
                <motion.div 
                  key={link.label}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className={`absolute top-full left-0 bg-white rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-border py-4 z-[100] ${
                    link.dropdownType === 'simple' ? 'w-64 px-2' : 
                    link.dropdownType === 'community' ? 'w-96 px-2' : 'w-[520px] px-0'
                  }`}
                >
                  {link.dropdownType === 'simple' ? (
                    <div className="flex flex-col gap-1">
                      {link.dropdownItems.map((item, idx) => (
                        item.type === 'divider' ? (
                          <div key={idx} className="h-[1px] bg-border my-3 mx-2" />
                        ) : (
                          <Link 
                            href="#" 
                            key={idx} 
                            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
                              item.featured ? 'hover:bg-gray-50' : 'hover:bg-gray-50 text-muted hover:text-secondary'
                            }`}
                          >
                            {item.icon && (
                              <i className={`${item.icon} text-xl ${item.featured ? 'text-secondary' : 'text-muted'}`}></i>
                            )}
                            <span className={`text-sm ${item.featured ? 'font-bold' : 'font-medium'}`}>
                              {item.label}
                            </span>
                          </Link>
                        )
                      ))}
                    </div>
                  ) : link.dropdownType === 'complex' ? (
                    <div className="flex flex-col">
                      <div className="flex px-6 py-2">
                        <div className="flex-1 flex flex-col gap-6">
                          {link.sections[0].items.map((item, idx) => (
                            <Link href="#" key={idx} className="group/item flex items-start gap-4">
                              <i className={`${item.icon} text-2xl text-secondary mt-0.5`}></i>
                              <div className="flex flex-col">
                                <span className="text-sm font-bold text-secondary group-hover/item:text-muted transition-colors">{item.label}</span>
                                <span className="text-xs text-muted mt-0.5">{item.desc}</span>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="w-52 border-l border-border ml-6 pl-6 flex flex-col gap-6 mt-1">
                          {link.sections[1].sideItems.map((item, idx) => (
                            <Link href="#" key={idx} className="group/side flex items-center justify-between group-hover/side:text-muted transition-colors">
                              <span className="text-sm font-bold text-secondary group-hover/side:text-muted">{item.label}</span>
                              <i className="ri-arrow-right-line text-secondary opacity-0 group-hover/side:opacity-100 transition-all font-normal"></i>
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div className="mt-8 pt-6 border-t border-border px-6">
                        <Link href={link.footer.href} className="flex items-center gap-2 group/footer">
                          <i className={`${link.footer.icon} text-lg text-muted`}></i>
                          <span className="text-xs font-medium text-muted group-hover/footer:underline">
                            {link.footer.label} &rarr;
                          </span>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col">
                       <div className="flex flex-col gap-6 px-4">
                          {link.sections[0].items.map((item, idx) => (
                            <Link href="#" key={idx} className="group/comm flex items-start gap-4">
                               <i className={`${item.icon} text-2xl text-secondary mt-0.5`}></i>
                               <div className="flex flex-col">
                                  <span className="text-sm font-bold text-secondary group-hover/comm:text-muted transition-colors">{item.label}</span>
                                  <span className="text-xs text-muted mt-0.5">{item.desc}</span>
                               </div>
                            </Link>
                          ))}
                       </div>
                       <div className="mt-8 pt-6 border-t border-border px-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-muted">Follow Us</span>
                            <div className="flex items-center gap-4">
                               {link.socials.map((social, idx) => (
                                 <Link href={social.href} key={idx} className="text-xl text-secondary hover:text-muted transition-colors">
                                    <i className={social.icon}></i>
                                 </Link>
                               ))}
                            </div>
                          </div>
                       </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
    </div>

    <div className="flex items-center gap-3 ml-4 shrink-0">
      <Button variant="ghost" className="text-sm font-semibold hidden sm:block">Sign up</Button>
      <Button className="text-sm font-semibold px-6">Log in</Button>
    </div>
    </div>
  </div>
);

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
  const [searchCategory, setSearchCategory] = useState('Shots');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
        setIsSearchDropdownOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const toggleMobileItem = (label) => {
    setExpandedMobileItem(expandedMobileItem === label ? null : label);
  };

  const commonProps = {
    isSearchDropdownOpen,
    setIsSearchDropdownOpen,
    searchCategory,
    setSearchCategory,
    activeDropdown,
    setActiveDropdown,
    isMobileMenuOpen,
    setIsMobileMenuOpen
  };

  return (
    <>
      {/* Normal Static Navbar */}
      <nav className="w-full bg-white relative border-b border-transparent z-[100]">
        <NavbarContent isScrolled={false} {...commonProps} />
      </nav>

      {/* Smooth Sticky Navbar */}
      <AnimatePresence>
        {isScrolled && (
          <motion.nav 
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
            className="fixed top-0 left-0 w-full 
              z-[110]"
          >
            <NavbarContent isScrolled={true} {...commonProps} />
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 top-[65px] bg-white z-[120] transition-transform duration-500 xl:hidden overflow-y-auto ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="px-8 py-10 flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <div key={link.label} className="flex flex-col">
              <button 
                className="flex items-center justify-between text-[18px] font-bold text-secondary py-2"
                onClick={() => toggleMobileItem(link.label)}
              >
                {link.label}
                {link.hasDropdown && (
                  <i className={`ri-arrow-down-s-line text-xl transition-transform duration-300 ${expandedMobileItem === link.label ? 'rotate-180' : ''}`}></i>
                )}
              </button>

              {link.hasDropdown && expandedMobileItem === link.label && (
                <div className="mt-4 flex flex-col gap-6 animate-in fade-in slide-in-from-top-1">
                  {link.dropdownType === 'simple' ? (
                    <div className="flex flex-col gap-4 pl-0">
                      {link.dropdownItems.filter(i => i.label).map((item, idx) => (
                        <Link key={idx} href="#" className={`text-[16px] transition-colors ${item.featured ? 'font-bold text-secondary' : 'font-medium text-muted'}`}>
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ) : link.dropdownType === 'complex' ? (
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col gap-6">
                        {link.sections[0].items.map((item, idx) => (
                          <Link href="#" key={idx} className="flex items-start gap-4 group">
                            <i className={`${item.icon} text-[22px] text-secondary mt-0.5`}></i>
                            <div className="flex flex-col">
                              <span className="text-[16px] font-bold text-secondary">{item.label}</span>
                              <span className="text-[14px] text-muted mt-0.5">{item.desc}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="flex flex-col gap-4 mt-2">
                        {link.sections[1].sideItems.map((item, idx) => (
                          <Link href="#" key={idx} className="text-[15px] font-bold text-secondary flex items-center justify-between">
                            {item.label} &rarr;
                          </Link>
                        ))}
                      </div>
                      <div className="pt-6 border-t border-border mt-2">
                        <Link href={link.footer.href} className="flex items-center gap-2 text-muted">
                          <i className={`${link.footer.icon} text-lg`}></i>
                          <span className="text-[13px] font-medium">{link.footer.label} &rarr;</span>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-6">
                       <div className="flex flex-col gap-6">
                          {link.sections[0].items.map((item, idx) => (
                            <Link href="#" key={idx} className="flex items-start gap-4">
                               <i className={`${item.icon} text-[22px] text-secondary mt-0.5`}></i>
                               <div className="flex flex-col">
                                  <span className="text-[16px] font-bold text-secondary">{item.label}</span>
                                  <span className="text-[14px] text-muted mt-0.5">{item.desc}</span>
                               </div>
                            </Link>
                          ))}
                       </div>
                       <div className="pt-6 border-t border-border mt-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[14px] text-muted font-medium">Follow Us</span>
                            <div className="flex items-center gap-5">
                               {link.socials.map((social, idx) => (
                                 <Link href={social.href} key={idx} className="text-[20px] text-secondary">
                                    <i className={social.icon}></i>
                                 </Link>
                               ))}
                            </div>
                          </div>
                       </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          <Link href="#" className="text-[18px] font-bold text-primary mt-2">
            Start Project Brief
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;

