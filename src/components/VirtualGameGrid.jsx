'use client';
import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import OptimizedImage from './OptimizedImage';
import { createVirtualScroll } from '@/utils/virtualScroll';

const VirtualGameGrid = ({ games, itemsPerRow = 4, itemHeight = 250 }) => {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef(null);
  const containerHeight = 600;

  const virtualScroll = useMemo(() => {
    if (!games.length) return null;
    return createVirtualScroll(games, containerHeight, itemHeight);
  }, [games, containerHeight, itemHeight]);

  const visibleData = useMemo(() => {
    if (!virtualScroll) return { items: [], startIndex: 0, totalHeight: 0, offsetY: 0 };
    return virtualScroll.getVisibleItems(scrollTop);
  }, [virtualScroll, scrollTop]);

  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };

  if (!games.length) {
    return (
      <div className="flex items-center justify-center py-20">
        <span className="text-white text-lg">No games available</span>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="relative overflow-auto"
      style={{ height: containerHeight }}
      onScroll={handleScroll}
    >
      <div style={{ height: visibleData.totalHeight, position: 'relative' }}>
        <div 
          style={{ 
            transform: `translateY(${visibleData.offsetY}px)`,
            position: 'absolute',
            width: '100%'
          }}
        >
          <div className="flex items-center justify-center xl:justify-start flex-wrap gap-6">
            {visibleData.items.map((game, index) => (
              <Link 
                href={`/game/${game.slug}`} 
                key={`${game.id}-${visibleData.startIndex + index}`}
                prefetch={false}
              >
                <div className="relative flex flex-col items-center justify-center group cursor-pointer game-item">
                  <OptimizedImage
                    src={game.image}
                    alt={game.name}
                    className="max-w-[160px] xl:max-w-[200px] rounded-3xl object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-0 left-0 w-full h-full rounded-2xl bg-black opacity-0 group-hover:opacity-60 transition-all duration-300"></div>
                  <div className="absolute bottom-0 z-30 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <h1 className="text-white text-[20px] font-medium p-3 text-center">
                      {game.name}
                    </h1>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualGameGrid;
