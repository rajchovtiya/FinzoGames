import { requestThrottler } from './requestThrottler';

// Global data cache to prevent duplicate requests
class DataCache {
  constructor() {
    this.cache = new Map();
    this.loadingPromises = new Map();
  }

  async get(key, loader) {
    // Return cached data if available
    if (this.cache.has(key)) {
      return this.cache.get(key);
    }

    // Return existing loading promise if already loading
    if (this.loadingPromises.has(key)) {
      return this.loadingPromises.get(key);
    }

    // Throttle the request to prevent overwhelming
    const loadingPromise = requestThrottler.throttleRequest(key, loader)
      .then(data => {
        this.cache.set(key, data);
        this.loadingPromises.delete(key);
        return data;
      })
      .catch(error => {
        this.loadingPromises.delete(key);
        throw error;
      });

    this.loadingPromises.set(key, loadingPromise);
    return loadingPromise;
  }

  clear(key) {
    if (key) {
      this.cache.delete(key);
      this.loadingPromises.delete(key);
    } else {
      this.cache.clear();
      this.loadingPromises.clear();
    }
  }

  has(key) {
    return this.cache.has(key);
  }
}

export const dataCache = new DataCache();

// Cached data loaders
export const loadGameData = () => {
  return dataCache.get('gameData', () => import('@/data/gameData').then(module => module.default));
};

export const loadBlogData = () => {
  return dataCache.get('blogData', () => import('@/data/BlogDetail').then(module => module.blogsDT));
};
