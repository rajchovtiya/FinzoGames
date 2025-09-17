'use client';
import { useState, useEffect, useRef, useMemo } from "react";
import { useParams } from "next/navigation";
import gsap from "gsap";
import ButtonBar from "@/commponats/Button";
import games from "@/data/gameData";
import Image from "next/image";
import Link from "next/link";
import { CgGames } from "react-icons/cg";


const categoryImages = {
    "TRENDING GAMES": "/imgs/trending.png",
    "POPULAR GAMES": "/imgs/popular.png",
    "NEW GAMES": "/imgs/new.png",
    "YOU MAY LIKE": "/imgs/you may like.png",
};

const BlogCategoryPage = () => {
    const params = useParams();
    const typeFromUrl = params.type || "all";

    const [selectedCategory, setSelectedCategory] = useState(typeFromUrl);
    const cardsRef = useRef([]);

    const groupedBlogs = useMemo(() => {
        const filtered =
            selectedCategory.toLowerCase() === "all"
                ? games
                : games.filter(game => {
                    if (Array.isArray(game.type)) {
                        return game.type.some(
                            t => t.toLowerCase() === selectedCategory.toLowerCase()
                        );
                    }
                    return game.type.toLowerCase() === selectedCategory.toLowerCase();
                });

        if (selectedCategory.toLowerCase() === "all") {
            return filtered.reduce((acc, blog) => {
                if (!acc[blog.category]) acc[blog.category] = [];
                acc[blog.category].push(blog);
                return acc;
            }, {});
        } else {
            return { All: filtered };
        }
    }, [selectedCategory]);

    const displayedCategories = Object.keys(groupedBlogs).filter(
        category => groupedBlogs[category].length > 0
    );

    useEffect(() => {
        if (!cardsRef.current) return;

        const cards = Object.values(cardsRef.current).filter(Boolean);

        gsap.fromTo(
            cards,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power2.out" }
        );
    }, [selectedCategory]);


    return (
        <div className="px-4 sm:px-6 md:px-10 lg:px-16 py-10">
            <ButtonBar
                onCategorySelect={setSelectedCategory}
                basePath="/blog"
            />

            <div className="mt-10 space-y-14">
                {displayedCategories.map((category, catIndex) => (
                    <div key={catIndex}>
                        {selectedCategory.toLowerCase() === "all" ? (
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
                                <h2 className="md:text-2xl font-bold text-white text-center lg:text-left">
                                    {category}
                                </h2>
                            </button>
                        ) : (
                            <button className="mb-4 flex items-center gap-3 px-6 py-3 rounded-2xl text-white  text-[18px] sm:text-[20px] cursor-pointer transition bg-[#00273D] font-semibold">
                                <CgGames className="text-3xl" />
                                {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Blog

                            </button>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5 gap-7 justify-items-center">
                            {groupedBlogs[category].map((blog, index) => {
                                const shortDesc =
                                    blog.description.overview.length > 100
                                        ? blog.description.overview.slice(0, 100) + "..."
                                        : blog.description.overview;

                                return (
                                    <Link
                                        key={blog.id}
                                        href={`/blogdetail/${blog.slug}`}
                                        ref={(el) =>
                                            (cardsRef.current[`${catIndex}-${index}`] = el)
                                        }
                                        className="group bg-[#07344d] h-[500px] sm:h-[510px] w-full max-w-[360px] rounded-2xl overflow-hidden flex flex-col transform transition-transform duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
                                    >
                                        <div className="relative w-full h-[51vh]">
                                            <Image
                                                src={blog.image}
                                                alt={blog.name}
                                                fill
                                                className="rounded-t-2xl object-cover"
                                            />
                                        </div>

                                        <div className="p-4 flex flex-col justify-between flex-1">
                                            <h2 className="text-2xl font-bold mb-2 group-hover:text-[#00D4D5] transition-colors duration-300 text-white">
                                                {blog.name}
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

export default BlogCategoryPage;
