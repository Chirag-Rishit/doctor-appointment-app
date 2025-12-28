import React from 'react';

const Input = ({ 
  type = 'text', 
  name = '', 
  placeholder = '', 
  value = '', 
  required = false,
  disabled = false,
  min = '',
  max = '',
  onChange
}) => {
  return (
    <input 
      type={type}
      name={name}
      className="form-input"
      placeholder={placeholder}
      value={value}
      required={required}
      disabled={disabled}
      min={min}
      max={max}
      onChange={onChange}
    />
  );
};

export default Input;