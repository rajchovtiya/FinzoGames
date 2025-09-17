'use client';
import useRelatedGames from '@/customHook/useRelatedGames';
import Link from 'next/link';
import LazyGameGrid from "@/components/LazyGameGrid";

const RelatedGames = ({ currentGame }) => {
    const { relatedGames, loading } = useRelatedGames(currentGame);

    if (loading) {
        return null;
    }

    if (!relatedGames || relatedGames.length === 0) return null;

    return (
        <div className="mt-10">
            <h2 className="text-2xl font-bold text-white mb-5">Related Games</h2>
            <LazyGameGrid games={relatedGames} />
        </div>
    );
};

export default RelatedGames;
