"use client";
import { useState } from 'react';
import { CiSearch } from 'react-icons/ci';
import Link from 'next/link';
import games from '@/data/gameData';

const BlogSearch = ({ setMenuOpen }) => {

    const [query, setQuery] = useState('');
    const [showResults, setShowResults] = useState(false);

    const filteredGames = games.filter(game =>
        game.name.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="relative w-[300px]">
            <div className="bg-gradient-to-r from-[#00D3D5] to-[#0091E9] p-[2px] rounded-4xl w-full">
                <div className="flex items-center gap-3 bg-[#00273D] rounded-4xl px-6 py-3 text-white justify-between">
                    <input
                        type="search"
                        placeholder="Search Blog..."
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setShowResults(e.target.value.length > 0);
                        }}
                        className="placeholder-white outline-none bg-transparent w-full"
                    />
                    <CiSearch className="text-white text-2xl" />
                </div>
            </div>

            {showResults && filteredGames.length > 0 && (
                <div className="absolute mt-1 w-full max-h-60 overflow-y-auto bg-[#00273D] rounded-xl shadow-lg z-50">
                    {filteredGames.map(game => (
                        <Link
                            href={`/blogdetail/${game.slug}`}
                            key={game.id}
                            className="flex items-center gap-3 p-3 hover:bg-[#004060] rounded-xl"
                            onClick={() => {
                                setQuery('');
                                setShowResults(false);
                                setMenuOpen(false)
                            }}
                        >
                            <img src={game.image} alt={game.name} className="w-10 h-10 rounded-lg object-cover" />
                            <span className="text-white">{game.name}</span>
                        </Link>
                    ))}
                </div>
            )}

            {showResults && filteredGames.length === 0 && (
                <div className="absolute mt-1 w-full bg-[#00273D] rounded-xl p-3 text-white">
                    No games found.
                </div>
            )}
        </div>
    );
};

export default BlogSearch;
