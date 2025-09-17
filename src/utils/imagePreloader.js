// Image preloader utility for better performance
class ImagePreloader {
  constructor() {
    this.cache = new Map();
    this.loadingPromises = new Map();
  }

  preload(src) {
    if (this.cache.has(src)) {
      return Promise.resolve(src);
    }

    if (this.loadingPromises.has(src)) {
      return this.loadingPromises.get(src);
    }

    const promise = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.cache.set(src, true);
        this.loadingPromises.delete(src);
        resolve(src);
      };
      img.onerror = () => {
        this.loadingPromises.delete(src);
        reject(new Error(`Failed to load image: ${src}`));
      };
      img.src = src;
    });

    this.loadingPromises.set(src, promise);
    return promise;
  }

  preloadBatch(urls, batchSize = 5) {
    const batches = [];
    for (let i = 0; i < urls.length; i += batchSize) {
      batches.push(urls.slice(i, i + batchSize));
    }

    return batches.reduce((promise, batch) => {
      return promise.then(() => 
        Promise.allSettled(batch.map(url => this.preload(url)))
      );
    }, Promise.resolve());
  }

  isLoaded(src) {
    return this.cache.has(src);
  }

  clear() {
    this.cache.clear();
    this.loadingPromises.clear();
  }
}

export const imagePreloader = new ImagePreloader();
