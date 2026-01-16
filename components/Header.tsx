import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-50 py-6 md:py-8 transition-all duration-300">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex justify-start">
          <div className="text-left group cursor-pointer animate-fade-in-down">
            {/* Logo Image */}
            <img
              src="/assets/images/rpi-adv-logo.webp"
              alt="Roland, Pessalli & Isidoro"
              className="h-10 md:h-14 transition-all duration-300 group-hover:scale-105"
            />
          </div>
        </div>
      </div>

      {/* Elegant Divider Bar */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-400/50 to-transparent animate-shimmer-slow"></div>
      </div>
    </header>
  );
};

export default Header;