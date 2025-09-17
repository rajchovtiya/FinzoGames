'use client';
import { useState, useRef, useEffect } from 'react';
import ErrorBoundary from './ErrorBoundary';

const OptimizedImage = ({ 
  src, 
  alt, 
  className = '', 
  loading = 'lazy',
  priority = false,
  ...props 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState('');
  const imgRef = useRef(null);

  useEffect(() => {
    if (!src) return;

    // Simple image loading without optimization to avoid Canvas issues
    setCurrentSrc(src);
    setIsLoaded(true);
  }, [src, priority]);

  return (
    <ErrorBoundary fallback={<img src={src} alt={alt} className={className} {...props} />}>
      <img
        ref={imgRef}
        src={currentSrc || src}
        alt={alt}
        loading={loading}
        className={`transition-all duration-300 ease-out ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        } ${className}`}
        {...props}
      />
    </ErrorBoundary>
  );
};

export default OptimizedImage;
