'use client';
import useFilteredGames from "@/customHook/useFilteredGames";
import Link from "next/link";
import { useEffect, useRef, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CgGames } from "react-icons/cg";
import WelcomePage from "./WelcometoFinzoGames";

gsap.registerPlugin(ScrollTrigger);

const categoryImages = {
    "TRENDING GAMES": "/imgs/trending.png",
    "POPULAR GAMES": "/imgs/popular.png",
    "NEW GAMES": "/imgs/new.png",
    "YOU MAY LIKE": "/imgs/you may like.png",
};

const Game = () => {
    const { filteredGames, buttonType } = useFilteredGames();
    const containerRef = useRef(null);

    // Group by category
    const gamesByCategory = useMemo(() => {
        return filteredGames.reduce((acc, game) => {
            if (!acc[game.category]) acc[game.category] = [];
            acc[game.category].push(game);
            return acc;
        }, {});
    }, [filteredGames]);

   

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

                        <div className="flex items-center justify-center xl:justify-start flex-wrap gap-6 ">
                            {gamesByCategory[category].map((game) => (
                                <Link href={`/game/${game.slug}`} key={game.id} prefetch={false}>
                                    <div className="relative flex flex-col items-center justify-center group cursor-pointer game-item">
                                        <img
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
                ))
                : 
                <div>
                    <button className="mb-4 flex items-center gap-3 px-6 py-3 rounded-2xl text-white  text-[18px] sm:text-[20px] cursor-pointer transition bg-[#00273D] font-semibold">
                        <CgGames className="text-3xl" />{buttonType} Games
                    </button>
                    <div className="flex items-center justify-center xl:justify-start flex-wrap gap-6">
                        {filteredGames.map((game) => (
                            <Link href={`/game/${game.slug}`} key={game.id} prefetch={false}>
                                <div className="relative flex flex-col items-center justify-center group cursor-pointer game-item">
                                    <img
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
            }
            <WelcomePage />
        </div>
    );
};

export default Game;
