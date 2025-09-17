// Image sprite system to combine multiple game thumbnails into single requests
class ImageSpriteManager {
  constructor() {
    this.sprites = new Map();
    this.spritePromises = new Map();
    this.maxImagesPerSprite = 16;
    this.spriteSize = 200;
  }

  // Create sprite from game images
  async createGameSprite(games, spriteId = 'default') {
    // Skip sprite creation in SSR or if Canvas not supported
    if (typeof window === 'undefined' || !this.isCanvasSupported()) {
      return null;
    }

    if (this.sprites.has(spriteId)) {
      return this.sprites.get(spriteId);
    }

    if (this.spritePromises.has(spriteId)) {
      return this.spritePromises.get(spriteId);
    }

    const spritePromise = this.buildSprite(games, spriteId);
    this.spritePromises.set(spriteId, spritePromise);
    
    try {
      const sprite = await spritePromise;
      this.sprites.set(spriteId, sprite);
      this.spritePromises.delete(spriteId);
      return sprite;
    } catch (error) {
      this.spritePromises.delete(spriteId);
      return null;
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

  async buildSprite(games, spriteId) {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        throw new Error('Canvas context not available');
      }
      
      const imagesToSprite = games.slice(0, this.maxImagesPerSprite);
      const cols = Math.ceil(Math.sqrt(imagesToSprite.length));
      const rows = Math.ceil(imagesToSprite.length / cols);
      
      canvas.width = cols * this.spriteSize;
      canvas.height = rows * this.spriteSize;

      const spriteMap = new Map();
      const loadPromises = [];

      imagesToSprite.forEach((game, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      const x = col * this.spriteSize;
      const y = row * this.spriteSize;

      const loadPromise = new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        
        img.onload = () => {
          // Draw image to canvas at calculated position
          ctx.drawImage(img, x, y, this.spriteSize, this.spriteSize);
          
          // Store position info
          spriteMap.set(game.image, {
            x, y,
            width: this.spriteSize,
            height: this.spriteSize,
            gameId: game.id
          });
          resolve();
        };
        
        img.onerror = () => {
          // Skip failed images
          resolve();
        };
        
        img.src = game.image;
      });

      loadPromises.push(loadPromise);
    });

    // Wait for all images to load
    await Promise.all(loadPromises);

    // Convert to optimized format
    const format = this.supportsWebP() ? 'image/webp' : 'image/jpeg';
    const spriteDataUrl = canvas.toDataURL(format, 0.8);

      return {
        dataUrl: spriteDataUrl,
        map: spriteMap,
        id: spriteId,
        width: canvas.width,
        height: canvas.height
      };
    } catch (error) {
      throw error;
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

  // Get sprite position for a specific image
  getSpritePosition(spriteId, imageSrc) {
    const sprite = this.sprites.get(spriteId);
    if (!sprite) return null;
    
    return sprite.map.get(imageSrc);
  }

  // Check if image is in sprite
  isInSprite(spriteId, imageSrc) {
    const sprite = this.sprites.get(spriteId);
    return sprite && sprite.map.has(imageSrc);
  }

  clear() {
    this.sprites.clear();
    this.spritePromises.clear();
  }
}

export const imageSpriteManager = new ImageSpriteManager();
