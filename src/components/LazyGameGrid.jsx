'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import ErrorBoundary from './ErrorBoundary';

const LazyGameGrid = ({ games, itemsPerRow = 4 }) => {
  const [visibleGames, setVisibleGames] = useState([]);
  const [loadedCount, setLoadedCount] = useState(6); // Start with only 6 games
  const [sprite, setSprite] = useState(null);
  const containerRef = useRef(null);
  const observerRef = useRef(null);
  const sentinelRef = useRef(null);

  // Initialize with minimal games
  useEffect(() => {
    if (games.length > 0) {
      const initialGames = games.slice(0, loadedCount);
      setVisibleGames(initialGames);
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
    <ErrorBoundary fallback={null}>
      <div ref={containerRef} className="w-full">
        <div className="flex items-center justify-center xl:justify-start flex-wrap gap-6">
          {visibleGames.map((game, index) => (
            <Link 
              href={`/game/${game.slug}`} 
              key={game.id}
              prefetch={false}
            >
              <div className="relative flex flex-col items-center justify-center group cursor-pointer game-item">
                <img
                  src={game.image}
                  alt={game.name}
                  className="max-w-[160px] xl:max-w-[200px] rounded-3xl object-cover transition-opacity duration-300 ease-out"
                  loading={index < 3 ? "eager" : "lazy"}
                  onLoad={(e) => {
                    e.target.style.opacity = '1';
                  }}
                  style={{
                    opacity: '0'
                  }}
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
        
        {/* Invisible sentinel for infinite scroll */}
        {loadedCount < games.length && (
          <div 
            ref={sentinelRef} 
            className="w-full h-4 mt-8"
            style={{ visibility: 'hidden' }}
          />
        )}
      </div>
    </ErrorBoundary>
  );
};

export default LazyGameGrid;
