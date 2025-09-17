// Advanced image optimization and batching system
class ImageOptimizer {
  constructor() {
    this.imageCache = new Map();
    this.loadingQueue = [];
    this.batchSize = 6;
    this.batchDelay = 200;
    this.isProcessing = false;
    this.compressionCanvas = null;
  }

  // Create compressed WebP versions of images
  async compressImage(src, quality = 0.7) {
    // Skip compression in SSR or if Canvas not supported
    if (typeof window === 'undefined' || !this.isCanvasSupported()) {
      return src;
    }

    const cacheKey = `${src}_compressed_${quality}`;
    if (this.imageCache.has(cacheKey)) {
      return this.imageCache.get(cacheKey);
    }

    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      return new Promise((resolve) => {
        img.onload = () => {
          try {
            if (!this.compressionCanvas) {
              this.compressionCanvas = document.createElement('canvas');
            }
            
            const canvas = this.compressionCanvas;
            const ctx = canvas.getContext('2d');
            
            if (!ctx) {
              resolve(src);
              return;
            }
            
            // Resize to max 200px width for thumbnails
            const maxWidth = 200;
            const ratio = Math.min(maxWidth / img.width, maxWidth / img.height);
            canvas.width = img.width * ratio;
            canvas.height = img.height * ratio;
            
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            
            // Convert to WebP if supported, otherwise JPEG
            const format = this.supportsWebP() ? 'image/webp' : 'image/jpeg';
            const compressedDataUrl = canvas.toDataURL(format, quality);
            
            this.imageCache.set(cacheKey, compressedDataUrl);
            resolve(compressedDataUrl);
          } catch (error) {
            resolve(src);
          }
        };
        
        img.onerror = () => resolve(src); // Fallback to original
        img.src = src;
      });
    } catch (error) {
      return src; // Fallback to original
    }
  }

  isCanvasSupported() {
    try {
      const canvas = document.createElement('canvas');
      return !!(canvas.getContext && canvas.getContext('2d'));
    } catch (error) {
      return false;
    }
  }

  supportsWebP() {
    try {
      if (!this.isCanvasSupported()) return false;
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    } catch (error) {
      return false;
    }
  }

  // Batch load images to reduce simultaneous requests
  async batchLoadImages(imageSources) {
    return new Promise((resolve) => {
      const results = new Map();
      let completed = 0;
      
      const processBatch = (batch) => {
        batch.forEach(async (src, index) => {
          try {
            const optimizedSrc = await this.compressImage(src);
            results.set(src, optimizedSrc);
          } catch (error) {
            results.set(src, src); // Fallback
          }
          
          completed++;
          if (completed === imageSources.length) {
            resolve(results);
          }
        });
      };

      // Process in batches to limit concurrent requests
      for (let i = 0; i < imageSources.length; i += this.batchSize) {
        const batch = imageSources.slice(i, i + this.batchSize);
        setTimeout(() => processBatch(batch), (i / this.batchSize) * this.batchDelay);
      }
    });
  }

  // Preload critical images immediately
  async preloadCriticalImages(games, count = 6) {
    try {
      if (typeof window === 'undefined' || !games || games.length === 0) {
        return new Map();
      }
      const criticalImages = games.slice(0, count).map(game => game.image);
      return this.batchLoadImages(criticalImages);
    } catch (error) {
      return new Map();
    }
  }

  // Create image sprites for repeated thumbnails
  async createImageSprite(images) {
    const spriteKey = 'game_sprite_' + images.length;
    if (this.imageCache.has(spriteKey)) {
      return this.imageCache.get(spriteKey);
    }

    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const imageSize = 200;
      const imagesPerRow = Math.ceil(Math.sqrt(images.length));
      
      canvas.width = imagesPerRow * imageSize;
      canvas.height = Math.ceil(images.length / imagesPerRow) * imageSize;

      const loadedImages = await Promise.all(
        images.map(src => {
          return new Promise((resolve) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => resolve({ img, src });
            img.onerror = () => resolve(null);
            img.src = src;
          });
        })
      );

      const spriteMap = new Map();
      let x = 0, y = 0;

      loadedImages.forEach((item, index) => {
        if (item && item.img) {
          ctx.drawImage(item.img, x, y, imageSize, imageSize);
          spriteMap.set(item.src, { x, y, width: imageSize, height: imageSize });
          
          x += imageSize;
          if (x >= canvas.width) {
            x = 0;
            y += imageSize;
          }
        }
      });

      const spriteDataUrl = canvas.toDataURL('image/webp', 0.8);
      const spriteData = { dataUrl: spriteDataUrl, map: spriteMap };
      
      this.imageCache.set(spriteKey, spriteData);
      return spriteData;
    } catch (error) {
      return null;
    }
  }

  // Get optimized image URL
  getOptimizedImage(src) {
    const cacheKey = `${src}_compressed_0.7`;
    return this.imageCache.get(cacheKey) || src;
  }

  clear() {
    this.imageCache.clear();
    this.loadingQueue = [];
  }
}

export const imageOptimizer = new ImageOptimizer();
