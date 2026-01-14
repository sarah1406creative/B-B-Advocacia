import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-50 py-8 md:py-12 transition-all duration-300">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex justify-start">
          <div className="text-left group cursor-default">
            <h2 className="text-lg md:text-xl lg:text-2xl font-light tracking-[0.15em] text-white uppercase leading-none transition-colors group-hover:text-gray-100">
              Roland, Pessalli & Isidoro
            </h2>
            <div className="flex items-center gap-3 mt-3">
              <div className="h-[1px] md:h-[2px] w-8 md:w-12 bg-gold-500 transition-all group-hover:w-16"></div>
              <p className="text-gold-500 text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] uppercase font-bold">
                Advocacia Criminal
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;