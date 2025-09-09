import React from 'react';

export default function ActionButton({ 
  children, 
  variant = 'primary', 
  onClick, 
  disabled = false,
  className = '' 
}) {
  const baseClasses = 'px-4 py-2 rounded-lg font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent';
  
  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white focus:ring-blue-500',
    secondary: 'bg-white/10 hover:bg-white/20 text-white border border-white/20 focus:ring-white/50'
  };

  const disabledClasses = 'opacity-50 cursor-not-allowed hover:from-blue-500 hover:to-purple-600';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${disabled ? disabledClasses : ''} ${className}`}
    >
      {children}
    </button>
  );
}