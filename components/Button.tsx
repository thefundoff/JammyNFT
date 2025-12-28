
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  onClick?: () => void;
  className?: string;
  showIcon?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '',
  showIcon = false,
  isLoading = false,
  disabled = false
}) => {
  const baseStyles = "font-display uppercase tracking-wider px-6 py-2 border-2 border-black transition-all transform active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed";
  
  const hoverStyles = !disabled ? "hover:-translate-y-1 hover:shadow-hard-sm" : "";

  const variants = {
    primary: "bg-primary text-white shadow-hard",
    secondary: "bg-warm-blue text-white shadow-hard text-stroke-sm",
    outline: "bg-white text-black shadow-hard",
    ghost: "bg-transparent text-black border-0 hover:translate-y-0 hover:shadow-none p-0",
  };

  return (
    <button 
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${baseStyles} ${variants[variant]} ${hoverStyles} ${className} flex items-center justify-center gap-2`}
    >
      {isLoading ? (
        <span className="animate-spin h-5 w-5 border-2 border-black border-t-transparent rounded-full mr-2"></span>
      ) : showIcon && (
        <span className="bg-black text-white rounded-full p-0.5 inline-flex items-center justify-center">
          <i className="material-icons text-sm">north_east</i>
        </span>
      )}
      <span>{children}</span>
    </button>
  );
};

export default Button;
