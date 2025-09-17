// Request throttler to prevent excessive network requests
class RequestThrottler {
  constructor() {
    this.requestQueue = new Map();
    this.activeRequests = new Set();
    this.maxConcurrentRequests = 3;
    this.requestDelay = 100; // ms between requests
  }

  async throttleRequest(key, requestFn) {
    // If request is already active, wait for it
    if (this.activeRequests.has(key)) {
      return new Promise((resolve) => {
        const checkInterval = setInterval(() => {
          if (!this.activeRequests.has(key)) {
            clearInterval(checkInterval);
            resolve(this.throttleRequest(key, requestFn));
          }
        }, 50);
      });
    }

    // If too many concurrent requests, queue it
    if (this.activeRequests.size >= this.maxConcurrentRequests) {
      return new Promise((resolve) => {
        if (!this.requestQueue.has(key)) {
          this.requestQueue.set(key, []);
        }
        this.requestQueue.get(key).push(() => resolve(this.throttleRequest(key, requestFn)));
      });
    }

    // Execute the request
    this.activeRequests.add(key);
    
    try {
      const result = await requestFn();
      
      // Add delay to prevent overwhelming
      await new Promise(resolve => setTimeout(resolve, this.requestDelay));
      
      return result;
    } finally {
      this.activeRequests.delete(key);
      this.processQueue();
    }
  }

  processQueue() {
    if (this.activeRequests.size >= this.maxConcurrentRequests) return;

    for (const [key, queue] of this.requestQueue.entries()) {
      if (queue.length > 0 && this.activeRequests.size < this.maxConcurrentRequests) {
        const nextRequest = queue.shift();
        if (queue.length === 0) {
          this.requestQueue.delete(key);
        }
        nextRequest();
        break;
      }
    }
  }

  clear() {
    this.requestQueue.clear();
    this.activeRequests.clear();
  }
}

export const requestThrottler = new RequestThrottler();
