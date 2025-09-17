'use client';
import { useState, useEffect } from "react";
import Link from "next/link";
import { loadGameData } from "@/utils/dataCache";
import SmoothGameGrid from "@/components/SmoothGameGrid";

const shuffleArray = (arr) => {
    return [...arr].sort(() => Math.random() - 0.5);
};

const GamesSection = () => {
    const [popularGames, setPopularGames] = useState([]);
    const [bestGames, setBestGames] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadGames = async () => {
            try {
                const games = await loadGameData();
                const shuffled = shuffleArray(games);
                setPopularGames(shuffled.slice(0, 12));  
                setBestGames(shuffled.slice(12, 21));
            } catch (error) {
                console.error('Error loading games:', error);
            } finally {
                setLoading(false);
            }
        };
        
        loadGames();
    }, []); 

    if (loading) {
        return null;
    }

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-3">
                   <img src="/imgs/Vector.png" alt="" className="max-w-[25px]" /> Popular Games
                </h2>
                <SmoothGameGrid games={popularGames} />
            </div>

            {/* Best Games */}
            <div>
                <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-3">
                   <img src="/imgs/Vector.png" alt="" className="max-w-[25px]" /> Best Games
                </h2>
                <SmoothGameGrid games={bestGames} />
            </div>
        </div>
    );
};

export default GamesSection;
