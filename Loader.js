import React from 'react';

const Loader = ({ size = 'medium', text = '' }) => {
  return (
    <div className="loader-container">
      <div className={`loader loader-${size}`}>
        <div className="loader-spinner"></div>
      </div>
      {text && <p className="loader-text">{text}</p>}
      
    </div>
  );
};

export default Loader;