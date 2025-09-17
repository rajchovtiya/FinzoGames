// Request coalescing to batch multiple image requests into fewer network calls
class RequestCoalescer {
  constructor() {
    this.pendingRequests = new Map();
    this.batchTimeout = 50; // ms to wait before sending batch
    this.maxBatchSize = 10;
  }

  // Coalesce multiple image requests into batches
  async coalesceImageRequest(src) {
    return new Promise((resolve, reject) => {
      // If already pending, add to existing request
      if (this.pendingRequests.has(src)) {
        this.pendingRequests.get(src).callbacks.push({ resolve, reject });
        return;
      }

      // Create new pending request
      const request = {
        src,
        callbacks: [{ resolve, reject }],
        timestamp: Date.now()
      };

      this.pendingRequests.set(src, request);

      // Process batch after timeout
      setTimeout(() => {
        this.processBatch();
      }, this.batchTimeout);
    });
  }

  processBatch() {
    const requests = Array.from(this.pendingRequests.values());
    if (requests.length === 0) return;

    // Group requests by domain to optimize connection reuse
    const domainGroups = new Map();
    requests.forEach(request => {
      try {
        const url = new URL(request.src);
        const domain = url.origin;
        if (!domainGroups.has(domain)) {
          domainGroups.set(domain, []);
        }
        domainGroups.get(domain).push(request);
      } catch (error) {
        // Handle relative URLs
        if (!domainGroups.has('relative')) {
          domainGroups.set('relative', []);
        }
        domainGroups.get('relative').push(request);
      }
    });

    // Process each domain group
    domainGroups.forEach((domainRequests) => {
      this.processDomainBatch(domainRequests);
    });

    this.pendingRequests.clear();
  }

  async processDomainBatch(requests) {
    // Process in smaller batches to avoid overwhelming
    for (let i = 0; i < requests.length; i += this.maxBatchSize) {
      const batch = requests.slice(i, i + this.maxBatchSize);
      
      // Add small delay between batches
      if (i > 0) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      // Load images in parallel within batch
      batch.forEach(request => {
        this.loadSingleImage(request);
      });
    }
  }

  loadSingleImage(request) {
    const img = new Image();
    
    img.onload = () => {
      request.callbacks.forEach(callback => {
        callback.resolve(request.src);
      });
    };

    img.onerror = () => {
      request.callbacks.forEach(callback => {
        callback.reject(new Error(`Failed to load image: ${request.src}`));
      });
    };

    img.src = request.src;
  }

  clear() {
    this.pendingRequests.clear();
  }
}

export const requestCoalescer = new RequestCoalescer();
