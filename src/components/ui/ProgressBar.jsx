import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ current, total, className = '' }) => {
  const progress = (current / total) * 100;

  return (
    <div className={`progress-container ${className}`}>
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="progress-text">
        {current} de {total}
      </span>
    </div>
  );
};

export default ProgressBar;
