'use client'
import { useEffect, useRef, useState, useMemo } from "react";
import games from "@/data/gameData";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";
import ButtonBar from "@/commponats/Button";

gsap.registerPlugin(ScrollTrigger);

const categoryImages = {
    "TRENDING GAMES": "/imgs/trending.png",
    "POPULAR GAMES": "/imgs/popular.png",
    "NEW GAMES": "/imgs/new.png",
    "YOU MAY LIKE": "/imgs/you may like.png",
};

const Blog = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const cardsRef = useRef([]);

    // Group by category
    const groupedGames = useMemo(() => {
        const filtered =
            selectedCategory === "All"
                ? games
                : games.filter((game) => {
                    if (Array.isArray(game.type)) {
                        return game.type.some(
                            (t) => t.toLowerCase() === selectedCategory.toLowerCase()
                        );
                    }
                    return (
                        typeof game.type === "string" &&
                        game.type.toLowerCase() === selectedCategory.toLowerCase()
                    );
                });

        if (selectedCategory === "All") {
            return filtered.reduce((acc, game) => {
                if (!acc[game.category]) acc[game.category] = [];
                acc[game.category].push(game);
                return acc;
            }, {});
        } else {
            return { All: filtered };
        }
    }, [selectedCategory]);

    const displayedCategories = Object.keys(groupedGames).filter(
        (category) => groupedGames[category].length > 0
    );

    return (
        <div className="px-4 sm:px-6 md:px-10 lg:px-16 py-10">
            <ButtonBar onCategorySelect={setSelectedCategory} basePath="/blog" />

            <div className="mt-10 space-y-14">
                {displayedCategories.map((category, catIndex) => (
                    <div key={catIndex}>
                        {/* Category Header */}
                        {selectedCategory === "All" && (
                            <button className="mb-4 flex items-center gap-3 px-6 py-3 rounded-2xl text-white font-semibold text-[18px] sm:text-[20px] cursor-pointer transition bg-[#00273D]">
                                {categoryImages[category] && (
                                    <Image
                                        src={categoryImages[category]}
                                        alt={category}
                                        width={40}
                                        height={40}
                                        className="object-cover rounded-lg"
                                    />
                                )}
                                <h2 className="text-xl md:text-2xl font-bold text-white text-center lg:text-left">
                                    {groupedGames[category][1]?.source === "blog"
                                        ? category.replace("GAMES", "BLOGS") // Change GAMES to BLOGS
                                        : category
                                    }
                                </h2>
                            </button>
                        )}

                        {/* Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5 gap-7 justify-items-center">
                            {groupedGames[category].map((data, index) => {
                                const shortDesc =
                                    data.description.overview.length > 100
                                        ? data.description.overview.slice(0, 100) + "..."
                                        : data.description.overview;

                                return (
                                    <Link
                                        key={data.id}
                                        href={`/blogdetail/${data.slug}`}
                                        ref={(el) =>
                                            (cardsRef.current[`${catIndex}-${index}`] = el)
                                        }
                                        className="group bg-[#07344d] h-[500px] sm:h-[510px] w-full max-w-[360px] rounded-2xl overflow-hidden flex flex-col transform transition-transform duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
                                    >
                                        <div className="relative w-full h-[51vh]">
                                            <Image
                                                src={data.image}
                                                alt={data.name}
                                                fill
                                                className="rounded-t-2xl object-cover"
                                            />
                                        </div>

                                        <div className="p-4 flex flex-col justify-between flex-1">
                                            <h2 className="text-2xl font-bold mb-2 group-hover:text-[#00D4D5] transition-colors duration-300 text-white">
                                                {data.name}
                                            </h2>
                                            <p className="text-sm text-[#A8D0E6] mb-4">{shortDesc}</p>
                                            <button className="mt-auto px-4 py-2 bg-gradient-to-r from-[#00D4D5] to-[#0090E8] rounded-xl font-semibold hover:opacity-90 transition cursor-pointer">
                                                Read More
                                            </button>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Blog;
