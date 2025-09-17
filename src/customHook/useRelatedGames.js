'use client';
import { useMemo, useState, useEffect } from 'react';
import { loadGameData } from "@/utils/dataCache";

const useRelatedGames = (currentGame, limit = 14) => {
    const [relatedGames, setRelatedGames] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadRelatedGames = async () => {
            if (!currentGame) {
                setRelatedGames([]);
                setLoading(false);
                return;
            }

            try {
                const games = await loadGameData();
                const currentTypes = Array.isArray(currentGame.type)
                    ? currentGame.type
                    : [currentGame.type];

                const filtered = games
                    .filter(g => g.id !== currentGame.id && (
                        Array.isArray(g.type)
                            ? g.type.some(t => currentTypes.includes(t))
                            : currentTypes.includes(g.type)
                    ))
                    .slice(0, limit);
                
                setRelatedGames(filtered);
            } catch (error) {
                console.error('Error loading related games:', error);
                setRelatedGames([]);
            } finally {
                setLoading(false);
            }
        };

        loadRelatedGames();
    }, [currentGame, limit]);

    return { relatedGames, loading };
};

export default useRelatedGames;
