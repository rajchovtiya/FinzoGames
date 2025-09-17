'use client';
import Link from "next/link";
import { useParams } from "next/navigation";
import { loadGameData, loadBlogData } from "@/utils/dataCache";
import LikeDislike from "@/commponats/LikeDislike";
import GamesSection from "@/commponats/Redamimg";
import RelatedGames from "@/commponats/RelatedGames";
import { AiFillLike } from "react-icons/ai";
import { MdFullscreen, MdFullscreenExit } from "react-icons/md";
import { useState } from "react";
import { useGamePlayer } from "@/customHook/useGamePlayer";
import GameDescription from "@/commponats/GameDescription";
import { useEffect, useRef } from "react";
import { IoGameController } from "react-icons/io5";

const GameDetail = () => {
    const params = useParams();
    const { slug } = params;
    const imageRef = useRef(null);
    const [game, setGame] = useState(null);
    const [blogData, setBlogData] = useState(null);
    const [dataLoading, setDataLoading] = useState(true);

    const [liked, setLiked] = useState(false);
    
    useEffect(() => {
        const loadData = async () => {
            try {
                const [games, blogs] = await Promise.all([
                    loadGameData(),
                    loadBlogData()
                ]);
                
                const foundGame = games.find((g) => g.slug === slug);
                const foundBlog = blogs.find((b) => b.slug === slug);
                
                setGame(foundGame);
                setBlogData(foundBlog);
            } catch (error) {
                console.error('Error loading game data:', error);
            } finally {
                setDataLoading(false);
            }
        };
        
        loadData();
    }, [slug]);



    const {
        containerRef,
        showGame,
        gameLoading,
        isFullscreen,
        isMobile,
        startGame,
        exitGame,
        toggleFullscreen,
        setLoading,
    } = useGamePlayer();

    const handleLike = () => setLiked(prev => !prev);

    if (dataLoading) {
        return (
            <div className="p-5 text-white min-h-[100vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00D4D5]"></div>
                <span className="ml-3 text-lg">Loading game...</span>
            </div>
        );
    }

    if (!game) {
        return (
            <div className="p-5 text-white min-h-[100vh] flex items-center justify-center">
                Game not found!
            </div>
        );
    }

    return (
        <>
            <div className="padding text-white">
                <div className="flex flex-col 2xl:flex-row gap-4 justify-between mt-4">
                    <div className="w-full 2xl:w-7xl">
                        <div
                            ref={containerRef}
                            className={`w-full relative flex items-center justify-center flex-col overflow-hidden rounded-2xl
                              ${showGame && isMobile ? 'h-[100vh] fixed top-0 left-0 z-50' : 'h-[530px] sm:h-[550px] lg:h-[750px]'}`}
                        >
                            {!showGame && (
                                <img
                                    src={game.image}
                                    alt={game.name}
                                    className="absolute inset-0 w-full h-full object-center -z-10 opacity-20"
                                />
                            )}

                            {!showGame && (
                                <div className="absolute inset-0 bg-black/40 -z-5"></div>
                            )}

                            {showGame && isMobile && (
                                <button
                                    onClick={exitGame}
                                    className="absolute top-3 left-3 z-50 bg-black/50 text-white px-4 py-2 rounded-full shadow-md hover:bg-black/70"
                                >
                                    Back
                                </button>
                            )}

                            {!showGame ? (
                                <>
                                    <img
                                        ref={imageRef}
                                        src={game.image}
                                        alt={game.name}
                                        className="max-w-[180px] sm:max-w-[220px] lg:max-w-[220px] rounded-2xl mb-5 relative z-10"
                                    />

                                    <button
                                        className="px-6 py-3 flex items-center justify-center w-[200px] sm:w-[220px] lg:w-[250px] gap-2 rounded-2xl text-white font-semibold 
    bg-gradient-to-r from-[#00D4D5] to-[#0090E8] hover:opacity-90 transition-opacity duration-300 cursor-pointer mt-6 relative z-10 text-2xl"
                                        onClick={startGame}
                                    >
                                        <IoGameController className="text-[25px]" />
                                        Play
                                    </button>

                                </>
                            ) : (
                                <>
                                    {loading && (
                                        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black/50">
                                            <img src="/imgs/logo.png" alt="FinzoGames Logo" className="max-w-[100px] mb-4" />
                                            <span className="text-white text-lg sm:text-xl font-semibold">
                                                Loading...
                                            </span>
                                        </div>
                                    )}

                                    <iframe
                                        src={game.iframeUrl}
                                        className="w-full h-full rounded-2xl relative z-10"
                                        allowFullScreen
                                        allowTransparency="true"
                                        onLoad={() => setLoading(false)}
                                    ></iframe>

                                    {/* Bottom-left logo */}
                                    <div className="absolute bottom-3 left-3 z-10">
                                        <img src="/imgs/logo.png" alt="Game Logo" className="w-[40px] sm:w-[50px] lg:w-[60px]" />
                                    </div>

                                    {/* Desktop fullscreen button */}
                                    {!isMobile && showGame && (
                                        <div className="absolute bottom-3 right-3 z-10">
                                            <button
                                                onClick={toggleFullscreen}
                                                className="bg-black/50 hover:bg-black/70 p-2 rounded-full text-white cursor-pointer"
                                            >
                                                {isFullscreen ? <MdFullscreenExit size={24} /> : <MdFullscreen size={24} />}
                                            </button>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>

                        {/* Game Info */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-10 px-3 gap-6">
                            <div>
                                <h1 className="text-2xl sm:text-3xl font-semibold">{game.name}</h1>
                                <p className="text-[#A8D0E6] text-[18px] sm:text-[20px]">
                                    Played {game.played} times.
                                </p>
                            </div>
                            <div>
                                <LikeDislike game={game} />
                            </div>
                        </div>



                        <div className="my-5 md:my-10">
                            <div className="bg-[#07344d] rounded-2xl overflow-hidden shadow-lg flex flex-row p-2 md:p-3 items-start">

                                <div className="w-[80px] sm:w-[100px] md:w-[200px] h-[80px] sm:h-[100px] md:h-auto flex-shrink-0">
                                    <img
                                        src={game.image}
                                        alt={game.name}
                                        className="w-full h-full object-cover rounded-2xl"
                                    />
                                </div>

                                <div className="flex-1 p-1 md:p-3 flex flex-col md:flex-row ml-1 md:ml-2 justify-between items-start md:items-center">

                                    <div className="w-full md:max-w-[460px]">
                                        {blogData && (
                                            <>
                                                <h2 className="text-[13px] text-base sm:text-lg md:text-2xl font-bold text-white mb-1">
                                                    {blogData.title}
                                                </h2>
                                                <p className="text-[10px] sm:text-sm md:text-base text-[#A8D0E6] leading-relaxed mb-2">
                                                    {blogData.overview.length > 150
                                                        ? blogData.overview.slice(0, 150) + "..."
                                                        : blogData.overview}
                                                </p>
                                            </>
                                        )}
                                    </div>

                                    <Link
                                        href={`/blogdetail/${game.slug}`}
                                        className="w-full sm:w-auto max-w-[180px] sm:max-w-[220px] px-4 sm:px-5 py-3 bg-gradient-to-r from-[#00D4D5] to-[#0090E8] hover:opacity-90 duration-300 rounded-2xl font-bold text-white text-center shadow-lg hover:scale-105 transition-transform flex items-center gap-2 mt-2 md:mt-0 h-[40px] md:h-[60px] justify-center"
                                    >
                                        <img src="/imgs/communication.png" alt="" className="max-w-[22px]" />
                                        Read Blog
                                    </Link>

                                </div>

                            </div>
                        </div>


                        <GameDescription game={game} />
                    </div>

                    {/* Side Section */}
                    <div className="w-full 2xl:w-[32rem]">
                        <GamesSection />
                    </div>
                </div>

                {/* Like Button + Related Games */}
                <div className="mt-10">
                    <button
                        onClick={handleLike}
                        className={`flex items-center gap-3 px-6 py-3 rounded-2xl text-white font-semibold text-[18px] sm:text-[20px] cursor-pointer transition transform hover:scale-105 hover:shadow-lg ${liked ? "bg-green-500" : "bg-[#00273D] hover:bg-[#004060]"}`
                        }
                    >
                        <AiFillLike className="text-[20px]" />
                        {liked ? "Liked" : "Similar Games"}
                    </button>

                    <div className="mt-10">
                        <RelatedGames currentGame={game} />
                    </div>
                </div>
            </div>
        </>
    );
};

export default GameDetail;
