'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { imageOptimizer } from '@/utils/imageOptimizer';
import { imageSpriteManager } from '@/utils/imageSprite';

const LazyGameGrid = ({ games, itemsPerRow = 4 }) => {
  const [visibleGames, setVisibleGames] = useState([]);
  const [loadedCount, setLoadedCount] = useState(6); // Start with only 6 games
  const [sprite, setSprite] = useState(null);
  const containerRef = useRef(null);
  const observerRef = useRef(null);
  const sentinelRef = useRef(null);

  // Initialize with minimal games and create sprite
  useEffect(() => {
    if (games.length > 0) {
      const initialGames = games.slice(0, loadedCount);
      setVisibleGames(initialGames);
      
      // Create sprite for first batch to reduce requests
      imageSpriteManager.createGameSprite(games.slice(0, 16), `sprite_${Date.now()}`)
        .then(spriteData => {
          setSprite(spriteData);
        })
        .catch(() => {
          // Fallback to individual images
        });
    }
  }, [games, loadedCount]);

  // Load more games when scrolling near bottom
  const loadMore = useCallback(() => {
    if (loadedCount < games.length) {
      const nextCount = Math.min(loadedCount + 4, games.length); // Load only 4 more at a time
      setLoadedCount(nextCount);
    }
  }, [loadedCount, games.length]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    if (!sentinelRef.current) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && loadedCount < games.length) {
            loadMore();
          }
        });
      },
      {
        rootMargin: '100px', // Reduced preload distance
        threshold: 0.1
      }
    );

    observerRef.current.observe(sentinelRef.current);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [loadMore, loadedCount, games.length]);

  if (!games.length) {
    return null;
  }

  return (
    <div ref={containerRef} className="w-full">
      <div className="flex items-center justify-center xl:justify-start flex-wrap gap-6">
        {visibleGames.map((game, index) => {
          // Check if image is in sprite
          const spritePos = sprite ? imageSpriteManager.getSpritePosition(sprite.id, game.image) : null;
          
          return (
            <Link 
              href={`/game/${game.slug}`} 
              key={game.id}
              prefetch={false}
            >
              <div className="relative flex flex-col items-center justify-center group cursor-pointer game-item">
                {spritePos ? (
                  // Use sprite image with CSS positioning
                  <div 
                    className="max-w-[160px] xl:max-w-[200px] rounded-3xl overflow-hidden"
                    style={{
                      width: '200px',
                      height: '200px',
                      backgroundImage: `url(${sprite.dataUrl})`,
                      backgroundPosition: `-${spritePos.x}px -${spritePos.y}px`,
                      backgroundSize: `${sprite.width}px ${sprite.height}px`,
                      backgroundRepeat: 'no-repeat'
                    }}
                  />
                ) : (
                  // Fallback to individual optimized image
                  <img
                    src={game.image}
                    alt={game.name}
                    className="max-w-[160px] xl:max-w-[200px] rounded-3xl object-cover opacity-0 animate-fade-in"
                    loading={index < 3 ? "eager" : "lazy"}
                    onLoad={(e) => {
                      e.target.classList.remove('opacity-0');
                      e.target.classList.add('opacity-100');
                    }}
                    style={{
                      transition: 'opacity 0.3s ease-out'
                    }}
                  />
                )}
                <div className="absolute top-0 left-0 w-full h-full rounded-2xl bg-black opacity-0 group-hover:opacity-60 transition-all duration-300"></div>
                <div className="absolute bottom-0 z-30 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <h1 className="text-white text-[20px] font-medium p-3 text-center">
                    {game.name}
                  </h1>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      
      {/* Invisible sentinel for infinite scroll */}
      {loadedCount < games.length && (
        <div 
          ref={sentinelRef} 
          className="w-full h-4 mt-8"
          style={{ visibility: 'hidden' }}
        />
      )}
    </div>
  );
};

export default LazyGameGrid;
