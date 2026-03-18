import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-full font-medium transition-all duration-300 active:scale-95 whitespace-nowrap";
  
  const variants = {
    primary: "bg-[#0d0c22] text-white hover:bg-[#333150]",
    ghost: "bg-transparent text-[#0d0c22] hover:bg-gray-100",
    outline: "border border-[#e7e7e9] hover:border-[#6e6d7a] text-[#0d0c22]",
    pink: "bg-[#ea4c89] text-white hover:bg-[#f082ac]"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
