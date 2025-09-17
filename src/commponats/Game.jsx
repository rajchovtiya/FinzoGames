'use client';
import useFilteredGames from "@/customHook/useFilteredGames";
import Link from "next/link";
import { useEffect, useRef, useMemo } from "react";
import { CgGames } from "react-icons/cg";
import WelcomePage from "./WelcometoFinzoGames";
import SmoothGameGrid from "@/components/SmoothGameGrid";


const categoryImages = {
    "TRENDING GAMES": "/imgs/trending.png",
    "POPULAR GAMES": "/imgs/popular.png",
    "NEW GAMES": "/imgs/new.png",
    "YOU MAY LIKE": "/imgs/you may like.png",
};

const Game = () => {
    const { filteredGames, buttonType, loading } = useFilteredGames();
    const containerRef = useRef(null);

    // Group by category
    const gamesByCategory = useMemo(() => {
        return filteredGames.reduce((acc, game) => {
            if (!acc[game.category]) acc[game.category] = [];
            acc[game.category].push(game);
            return acc;
        }, {});
    }, [filteredGames]);

   

    if (loading) {
        return (
            <div className="mt-7 space-y-12" ref={containerRef}>
                <div className="flex items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00D4D5]"></div>
                    <span className="ml-3 text-white text-lg">Loading games...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="mt-7 space-y-12" ref={containerRef}>
            {buttonType === "All"
                ? Object.keys(gamesByCategory).map((category) => (
                    <div key={category}>
                        <button className="mb-4 flex items-center gap-3 px-6 py-3 rounded-2xl text-white font-semibold text-[18px] sm:text-[20px] cursor-pointer transition bg-[#00273D]">
                            {categoryImages[category] && (
                                <img
                                    src={categoryImages[category]}
                                    alt={category}
                                    className="max-w-[25px]  object-cover rounded-2xl"
                                />
                            )}
                            <h2 className="text-2xl font-bold text-white ">{category}</h2>
                        </button>

                        <SmoothGameGrid games={gamesByCategory[category]} />

                    </div>
                ))
                : 
                <div>
                    <button className="mb-4 flex items-center gap-3 px-6 py-3 rounded-2xl text-white  text-[18px] sm:text-[20px] cursor-pointer transition bg-[#00273D] font-semibold">
                        <CgGames className="text-3xl" />{buttonType} Games
                    </button>
                    <SmoothGameGrid games={filteredGames} />
                </div>
            }
            <WelcomePage />
        </div>
    );
};

export default Game;
