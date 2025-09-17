"use client";
import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import games from "@/data/gameData";

// Map of category images
const categoryImages = {
  "TRENDING GAMES": "/imgs/trending.png",
  "POPULAR GAMES": "/imgs/popular.png",
  "NEW GAMES": "/imgs/new.png",
  "YOU MAY LIKE": "/imgs/you may like.png",
};

const RandomGamesPage = () => {
  const pathname = usePathname();

  const gameCount = useMemo(() => {
    if (pathname === "/about-us") return 27;
    if (pathname === "/Terms-Conditions") return 39;
    if (pathname === "/privacy-policy") return 28;
    if (pathname === "/contact-us") return 20;
    return 20; 
  }, [pathname]);

  const randomGames = useMemo(() => {
    const shuffled = [...games].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, gameCount);
  }, [gameCount]);

  const gamesByCategory = useMemo(() => {
    return randomGames.reduce((acc, game) => {
      if (!acc[game.category]) acc[game.category] = [];
      acc[game.category].push(game);
      return acc;
    }, {});
  }, [randomGames]);

  return (
    <div className="mt-7 space-y-12">
      

      {Object.keys(gamesByCategory).map((category) => (
        <div key={category}>
          <button className="mb-4 flex items-center gap-3 px-6 py-3 rounded-2xl text-white font-semibold text-[18px] sm:text-[20px] cursor-pointer transition bg-[#00273D]">
            {categoryImages[category] && (
              <img
                src={categoryImages[category]}
                alt={category}
                className="max-w-[25px] object-cover rounded-2xl"
              />
            )}
            <h2 className="text-2xl font-bold text-white">{category}</h2>
          </button>

          <div className="flex items-center justify-center xl:justify-start flex-wrap gap-6">
            {gamesByCategory[category].map((game) => (
              <Link href={`/game/${game.slug}`} key={game.id}>
                <div className="relative flex flex-col items-center justify-center group cursor-pointer">
                  <img
                    src={game.image}
                    alt={game.name}
                    className="max-w-[160px] xl:max-w-[150px] rounded-3xl object-cover"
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
      ))}
    </div>
  );
};

export default RandomGamesPage;
