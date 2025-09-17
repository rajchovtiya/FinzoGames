'use client';
import { useMemo } from 'react';
import games from "@/data/gameData";

const useRelatedGames = (currentGame, limit = 14) => {
    return useMemo(() => {
        if (!currentGame) return [];

        const currentTypes = Array.isArray(currentGame.type)
            ? currentGame.type
            : [currentGame.type];

        return games
            .filter(g => g.id !== currentGame.id && (
                Array.isArray(g.type)
                    ? g.type.some(t => currentTypes.includes(t))
                    : currentTypes.includes(g.type)
            ))
            .slice(0, limit);
    }, [currentGame, limit]);
};

export default useRelatedGames;
