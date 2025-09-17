'use client';
import Link from "next/link";
import { useRef, useMemo, useEffect, useState } from "react";
import gsap from "gsap";
import { usePathname } from "next/navigation";
import useFilteredGames from "@/customHook/useFilteredGames";
import ButtonBar from "@/commponats/Button";
import { CgGames } from "react-icons/cg";

const categoryImages = {
    "TRENDING GAMES": "/imgs/trending.png",
    "POPULAR GAMES": "/imgs/popular.png",
    "NEW GAMES": "/imgs/new.png",
    "YOU MAY LIKE": "/imgs/you may like.png",
};

const Game = () => {
    const pathname = usePathname();
    const initialCategory = pathname === '/' || pathname.toLowerCase() === '/all'
        ? 'All'
        : pathname.slice(1);

    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const { filteredGames } = useFilteredGames(selectedCategory);
    const containerRef = useRef(null);

    const gamesByCategory = useMemo(() => {
        return filteredGames.reduce((acc, game) => {
            if (!acc[game.category]) acc[game.category] = [];
            acc[game.category].push(game);
            return acc;
        }, {});
    }, [filteredGames]);

    useEffect(() => {
        if (!containerRef.current) return;

        const items = containerRef.current.querySelectorAll('.game-item');
        if (!items.length) return;

        gsap.fromTo(
            items,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power2.out" }
        );
    }, [selectedCategory, filteredGames]);

    return (
        <div className="padding">
            <ButtonBar onCategorySelect={setSelectedCategory} basePath="" />

            <div className="mt-7 space-y-12" ref={containerRef}>
                {selectedCategory === 'All'
                    ? Object.keys(gamesByCategory).map(cat => (
                        <div key={cat}>
                            <button className="mb-4 flex items-center gap-3 px-6 py-3 rounded-2xl text-white font-semibold bg-[#00273D]">
                                {categoryImages[cat] && (
                                    <img src={categoryImages[cat]} alt={cat} className="max-w-[25px] object-cover rounded-2xl" />
                                )}
                                <h2 className="text-2xl font-bold text-white">{cat}</h2>
                            </button>
                            <div className="flex flex-wrap gap-6 ">
                                {gamesByCategory[cat].map(game => (
                                    <Link href={`/game/${game.slug}`} key={game.id}>
                                        <div className="relative flex flex-col items-center justify-center group cursor-pointer game-item">
                                            <img src={game.image} alt={game.name} className="max-w-[160px] xl:max-w-[200px] rounded-3xl object-cover" />
                                            <div className="absolute top-0 left-0 w-full h-full rounded-2xl bg-black opacity-0 group-hover:opacity-60 transition-all duration-300"></div>
                                            <div className="absolute bottom-0 z-30 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                                <h1 className="text-white text-[20px] font-medium p-3 text-center">{game.name}</h1>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))
                    : (
                        <div>
                            <button className="mb-4 flex items-center gap-3 px-6 py-3 rounded-2xl text-white text-[18px] sm:text-[20px] cursor-pointer transition bg-[#00273D] font-semibold">
                                <CgGames className="text-3xl" />
                                {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Games
                            </button>
                            <div className="flex flex-wrap gap-6 items-center justify-center md:items-start md:justify-start">
                                {filteredGames.map(game => (
                                    <Link href={`/game/${game.slug}`} key={game.id}>
                                        <div className="relative flex flex-col items-center justify-center group cursor-pointer game-item">
                                            <img src={game.image} alt={game.name} className="max-w-[160px] xl:max-w-[200px] rounded-3xl object-cover" />
                                            <div className="absolute top-0 left-0 w-full h-full rounded-2xl bg-black opacity-0 group-hover:opacity-60 transition-all duration-300"></div>
                                            <div className="absolute bottom-0 z-30 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                                <h1 className="text-white text-[20px] font-medium p-3 text-center">{game.name}</h1>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
            </div>
        </div>
    );
};

export default Game;
