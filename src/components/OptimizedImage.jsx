'use client';
import { useState, useRef, useEffect } from 'react';
import { imageOptimizer } from '@/utils/imageOptimizer';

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

    const loadOptimizedImage = async () => {
      try {
        // Use compressed/optimized version if available
        const optimizedSrc = imageOptimizer.getOptimizedImage(src);
        
        if (optimizedSrc !== src) {
          // Already optimized, use it immediately
          setCurrentSrc(optimizedSrc);
          setIsLoaded(true);
          return;
        }

        // For priority images, compress immediately
        if (priority) {
          const compressed = await imageOptimizer.compressImage(src, 0.8);
          setCurrentSrc(compressed);
          setIsLoaded(true);
        } else {
          // For non-priority, use original with lazy optimization
          setCurrentSrc(src);
          setIsLoaded(true);
          
          // Optimize in background for next time
          imageOptimizer.compressImage(src, 0.7);
        }
      } catch (error) {
        // Fallback to original
        setCurrentSrc(src);
        setIsLoaded(true);
      }
    };

    loadOptimizedImage();
  }, [src, priority]);

  return (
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
  );
};

export default OptimizedImage;
