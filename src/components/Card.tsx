import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'blue' | 'white';
  hover?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'default',
  hover = true
}) => {
  const baseClasses = 'border-4 border-black transition-all duration-300 transform-gpu';
  
  const variantClasses = {
    default: 'bg-white shadow-[6px_6px_0px_0px_#000]',
    blue: 'bg-blue-600 text-white shadow-[6px_6px_0px_0px_#000]',
    white: 'bg-white shadow-[6px_6px_0px_0px_#000]'
  };

  const hoverClasses = hover 
    ? 'hover:shadow-[12px_12px_0px_0px_#000] hover:transform hover:-translate-x-2 hover:-translate-y-2 hover:scale-105' 
    : '';

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
};

export default Card;