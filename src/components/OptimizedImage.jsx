'use client';
import { useState, useRef, useEffect } from 'react';

const OptimizedImage = ({ 
  src, 
  alt, 
  className = '', 
  loading = 'lazy',
  ...props 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState('');
  const imgRef = useRef(null);

  useEffect(() => {
    if (!src) return;

    // Create a new image to preload
    const img = new Image();
    
    img.onload = () => {
      setCurrentSrc(src);
      setIsLoaded(true);
    };
    
    img.onerror = () => {
      // Silently fail - no error indicators
      setCurrentSrc(src); // Still try to show the image
      setIsLoaded(true);
    };

    // Start loading the actual image
    img.src = src;

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={currentSrc || src}
      alt={alt}
      loading={loading}
      className={`transition-all duration-500 ease-out ${
        isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      } ${className}`}
      {...props}
    />
  );
};

export default OptimizedImage;
