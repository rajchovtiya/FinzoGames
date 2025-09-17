'use client';
import { useState, useEffect } from "react";
import Link from "next/link";
import games from "@/data/gameData";

const shuffleArray = (arr) => {
    return [...arr].sort(() => Math.random() - 0.5);
};

const GamesSection = () => {
    const [popularGames, setPopularGames] = useState([]);
    const [bestGames, setBestGames] = useState([]);

    useEffect(() => {
        const shuffled = shuffleArray(games);
        setPopularGames(shuffled.slice(0, 12));  
        setBestGames(shuffled.slice(12, 21));   
    }, []); 

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-3">
                   <img src="/imgs/Vector.png" alt="" className="max-w-[25px]" /> Popular Games
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:flex lg:flex-wrap xl:grid-cols-3 gap-2">
                    {popularGames.map((game) => (
                        <Link href={`/game/${game.slug}`} key={game.id}>
                            <div className="flex flex-col items-center cursor-pointer group">
                                <img
                                    src={game.image}
                                    alt={game.name}
                                    className="max-w-[160px] md:max-w-[150px] xl:max-w-[140px] object-cover rounded-2xl border-2 border-[#00D4D5] group-hover:scale-105 transition-all duration-300"
                                />
                                <p className="text-white mt-2 text-center group-hover:text-[#00D4D5] transition-colors max-w-[140px]">
                                    {game.name}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Best Games */}
            <div>
                <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-3">
                   <img src="/imgs/Vector.png" alt="" className="max-w-[25px]" /> Best Games
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:flex lg:flex-wrap xl:grid-cols-3 gap-2">
                    {bestGames.map((game) => (
                        <Link href={`/game/${game.slug}`} key={game.id}>
                            <div className="flex flex-col items-center cursor-pointer group">
                                <img
                                    src={game.image}
                                    alt={game.name}
                                    className="max-w-[160px] md:max-w-[160px] xl:max-w-[140px] object-cover rounded-2xl border-2 border-[#0090E8] group-hover:scale-105 transition-all duration-300"
                                />
                                <p className="text-white mt-2 text-center group-hover:text-[#0090E8] transition-colors max-w-[140px]">
                                    {game.name}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GamesSection;
