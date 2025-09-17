'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import OptimizedImage from './OptimizedImage';
import { imageOptimizer } from '@/utils/imageOptimizer';
import { requestCoalescer } from '@/utils/requestCoalescer';

const SmoothGameGrid = ({ games, itemsPerRow = 4 }) => {
  const [visibleGames, setVisibleGames] = useState([]);
  const [loadedCount, setLoadedCount] = useState(12); // Start with 12 games
  const containerRef = useRef(null);
  const observerRef = useRef(null);
  const sentinelRef = useRef(null);

  // Initialize with first batch and preload critical images
  useEffect(() => {
    if (games.length > 0) {
      const initialGames = games.slice(0, loadedCount);
      setVisibleGames(initialGames);
      
      // Preload first 6 images aggressively
      imageOptimizer.preloadCriticalImages(games, 6);
    }
  }, [games, loadedCount]);

  // Load more games when scrolling near bottom
  const loadMore = useCallback(() => {
    if (loadedCount < games.length) {
      const nextCount = Math.min(loadedCount + 8, games.length);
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
        rootMargin: '200px', // Load before user reaches the bottom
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
        {visibleGames.map((game, index) => (
          <Link 
            href={`/game/${game.slug}`} 
            key={game.id}
            prefetch={false}
          >
            <div className="relative flex flex-col items-center justify-center group cursor-pointer game-item">
              <OptimizedImage
                src={game.image}
                alt={game.name}
                className="max-w-[160px] xl:max-w-[200px] rounded-3xl object-cover"
                loading={index < 6 ? "eager" : "lazy"}
                priority={index < 6} // Compress first 6 images immediately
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
  );
};

export default SmoothGameGrid;
