'use client';
import { useState, useEffect } from "react";
import { loadGameData } from "@/utils/dataCache";

const useFilteredGames = (categoryFromUrl) => {
    const [filteredGames, setFilteredGames] = useState([]);
    const [buttonType, setButtonType] = useState(categoryFromUrl || 'All');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadAndFilterGames = async () => {
            try {
                setLoading(true);
                const games = await loadGameData();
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
            } catch (error) {
                console.error('Error loading games:', error);
            } finally {
                setLoading(false);
            }
        };

        loadAndFilterGames();
    }, [categoryFromUrl]);

    return { filteredGames, buttonType, loading };
};

export default useFilteredGames;
