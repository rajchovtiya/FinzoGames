'use client';
import { useState, useEffect } from "react";
import games from "@/data/gameData";

const useFilteredGames = (categoryFromUrl) => {
    const [filteredGames, setFilteredGames] = useState([]);
    const [buttonType, setButtonType] = useState(categoryFromUrl || 'All');

    useEffect(() => {
        const type = categoryFromUrl || 'All';
        setButtonType(type);

        if (!type || type === 'All') {
            setFilteredGames(games);
        } else {
            const filtered = games.filter(game => {
                if (Array.isArray(game.type)) {
                    return game.type.some(t => t.toLowerCase() === type.toLowerCase());
                }
                return game.type?.toLowerCase() === type.toLowerCase();
            });
            setFilteredGames(filtered);
        }
    }, [categoryFromUrl]);

    return { filteredGames, buttonType };
};

export default useFilteredGames;
