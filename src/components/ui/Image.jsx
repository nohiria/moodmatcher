import React, { useState } from 'react';
import './Image.css';

const Image = ({ 
  src, 
  alt, 
  className = '', 
  fallbackSrc = null,
  placeholder = null,
  ...props 
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  const getImageSrc = () => {
    if (hasError && fallbackSrc) {
      return fallbackSrc;
    }
    if (hasError && placeholder) {
      return placeholder;
    }
    return src;
  };

  const renderPlaceholder = () => {
    if (placeholder) {
      return (
        <div className={`image-placeholder ${className}`} {...props}>
          <div className="placeholder-content">
            <span className="placeholder-text">{alt || 'Imagen'}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  if (hasError && !fallbackSrc && !placeholder) {
    return renderPlaceholder();
  }

  return (
    <>
      {isLoading && placeholder && (
        <div className={`image-placeholder ${className}`} {...props}>
          <div className="placeholder-content">
            <span className="placeholder-text">Cargando...</span>
          </div>
        </div>
      )}
      <img
        src={getImageSrc()}
        alt={alt}
        className={`${className} ${isLoading ? 'image-loading' : ''}`}
        onError={handleError}
        onLoad={handleLoad}
        style={{ display: isLoading && placeholder ? 'none' : 'block' }}
        {...props}
      />
    </>
  );
};

export default Image;
