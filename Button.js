import React from 'react';

const Button = ({ 
  type = 'button', 
  variant = 'primary', 
  size = 'medium', 
  text = 'Button', 
  disabled = false,
  onClick,
  children
}) => {
  return (
    <button 
      type={type} 
      className={`btn btn-${variant} btn-${size} ${disabled ? 'disabled' : ''}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children || text}
    </button>
  );
};

export default Button;