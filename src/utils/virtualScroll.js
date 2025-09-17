// Virtual scrolling utility to reduce DOM load
export const createVirtualScroll = (items, containerHeight = 600, itemHeight = 200) => {
  const visibleCount = Math.ceil(containerHeight / itemHeight) + 2; // Buffer items
  
  return {
    getVisibleItems: (scrollTop) => {
      const startIndex = Math.floor(scrollTop / itemHeight);
      const endIndex = Math.min(startIndex + visibleCount, items.length);
      
      return {
        items: items.slice(startIndex, endIndex),
        startIndex,
        totalHeight: items.length * itemHeight,
        offsetY: startIndex * itemHeight
      };
    },
    
    itemHeight,
    totalItems: items.length
  };
};
