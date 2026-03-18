import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#e7e7e9] py-6 md:py-20 px-6 md:px-12 lg:px-20">
      <div className=" mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-20 mb-20 lg:mb-12">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14 w-full lg:w-auto">
             <div className="text-[28px] font-bold italic text-[#0d0c22] tracking-tighter">
                Dribbble
             </div>
             <nav className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 lg:gap-x-8 gap-y-4">
                {['For designers', 'Hire talent', 'Inspiration', 'Advertising', 'Blog', 'About', 'Careers', 'Support'].map((link) => (
                  <a key={link} href="#" className="text-[14px] font-bold text-[#0d0c22] hover:opacity-70 transition-opacity whitespace-nowrap">
                    {link}
                  </a>
                ))}
             </nav>
          </div>

          <div className="flex items-center gap-5 text-[20px] text-[#0d0c22]">
            <a href="#" className="hover:opacity-70 transition-opacity"><i className="ri-twitter-x-fill"></i></a>
            <a href="#" className="hover:opacity-70 transition-opacity"><i className="ri-facebook-box-fill"></i></a>
            <a href="#" className="hover:opacity-70 transition-opacity"><i className="ri-instagram-line"></i></a>
            <a href="#" className="hover:opacity-70 transition-opacity"><i className="ri-pinterest-line"></i></a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-[#6e6d7a] text-[14px]">
          <div className="flex items-center gap-x-5 gap-y-2 flex-wrap justify-center md:justify-start font-medium opacity-80">
            <span>© 2026 Dribbble</span>
            <a href="#" className="hover:text-[#0d0c22]">Terms</a>
            <a href="#" className="hover:text-[#0d0c22]">Privacy</a>
            <a href="#" className="hover:text-[#0d0c22]">Cookies</a>
          </div>
          <div className="flex items-center gap-x-5 gap-y-2 flex-wrap justify-center md:justify-end font-medium opacity-80">
            <a href="#" className="hover:text-[#0d0c22]">Jobs</a>
            <a href="#" className="hover:text-[#0d0c22]">Designers</a>
            <a href="#" className="hover:text-[#0d0c22]">Freelancers</a>
            <a href="#" className="hover:text-[#0d0c22]">Tags</a>
            <a href="#" className="hover:text-[#0d0c22]">Places</a>
            <a href="#" className="hover:text-[#0d0c22]">Resources</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
