'use client';
import useRelatedGames from '@/customHook/useRelatedGames';
import Link from 'next/link';

const RelatedGames = ({ currentGame }) => {
    const relatedGames = useRelatedGames(currentGame);

    if (!relatedGames || relatedGames.length === 0) return null;

    return (
        <div className="mt-10">
            <h2 className="text-2xl font-bold text-white mb-5">Related Games</h2>
            <div className="flex items-center flex-wrap gap-4  sm:justify-center xl:justify-start">
                {relatedGames.map(game => (
                    <Link href={`/game/${game.slug}`} key={game.id} className="flex flex-col items-center">
                        <img
                            src={game.image}
                            alt={game.name}
                            className="max-w-[160px] xl:max-w-[150px] object-cover rounded-2xl mb-3"
                        />
                        <h3 className="text-white text-[16px] font-semibold text-center">
                            {game.name}
                        </h3>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default RelatedGames;
