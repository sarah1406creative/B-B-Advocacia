import React from 'react';
import { ArrowRight } from 'lucide-react';

interface GoldButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
  variant?: 'solid' | 'outline';
}

const GoldButton: React.FC<GoldButtonProps> = ({ 
  children, 
  onClick, 
  className = "", 
  fullWidth = false,
  variant = 'solid'
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (window.openTypebot) {
      window.openTypebot();
    }
  };

  const baseStyles = "relative overflow-hidden group py-4 px-8 rounded-lg font-semibold transition-all duration-300 transform active:scale-[0.98] flex items-center justify-center gap-3 uppercase tracking-wide text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 focus:ring-offset-navy-950";
  
  const solidStyles = "bg-gold-500 hover:bg-gold-400 text-white shadow-lg shadow-gold-500/20 hover:shadow-gold-500/30";
  const outlineStyles = "border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white bg-transparent";

  return (
    <button
      onClick={handleClick}
      className={`
        ${baseStyles}
        ${variant === 'solid' ? solidStyles : outlineStyles}
        ${fullWidth ? 'w-full' : 'w-auto'}
        ${className}
      `}
      aria-label={typeof children === 'string' ? children : 'Ação do botão'}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </span>
    </button>
  );
};

export default GoldButton;