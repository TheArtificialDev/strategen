import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  disabled = false,
  type = 'button'
}) => {
  const baseClasses = 'font-black uppercase tracking-wide border-4 border-black transition-all duration-300 cursor-pointer inline-block text-center button-magnetic';
  
  const variantClasses = {
    primary: 'bg-blue-600 text-white shadow-[4px_4px_0px_0px_#000] hover:shadow-[8px_8px_0px_0px_#000] hover:transform hover:-translate-x-2 hover:-translate-y-2 active:shadow-[2px_2px_0px_0px_#000] active:transform active:translate-x-1 active:translate-y-1',
    secondary: 'bg-white text-black shadow-[4px_4px_0px_0px_#000] hover:shadow-[8px_8px_0px_0px_#000] hover:transform hover:-translate-x-2 hover:-translate-y-2 active:shadow-[2px_2px_0px_0px_#000] active:transform active:translate-x-1 active:translate-y-1',
    outline: 'bg-transparent text-black border-4 border-black hover:bg-black hover:text-white shadow-[4px_4px_0px_0px_#000] hover:shadow-[8px_8px_0px_0px_#000] hover:transform hover:-translate-x-2 hover:-translate-y-2'
  };
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const disabledClasses = disabled 
    ? 'opacity-50 cursor-not-allowed hover:transform-none hover:shadow-[4px_4px_0px_0px_#000]' 
    : '';

  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${className}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;