'use client';
import Link from "next/link";
import React from "react";
import { GiCardPick, GiPodiumWinner, GiPuzzle } from "react-icons/gi";
import { MdSportsSoccer, MdEmojiEvents, MdGamepad } from "react-icons/md";
import { MdSportsEsports } from "react-icons/md";
import { MdSportsBasketball } from "react-icons/md";

const safeFair = [
    { title: "Free to Play", desc: "Access virtually all games without payments, subscriptions, or hidden fees." },
    { title: "Safe for Everyone", desc: "Strict standards for security and privacy. Your data is protected." },
    { title: "Fair & Fun", desc: "No pay-to-win gimmicks. Skill, creativity, and strategy matter most." },
    { title: "Inclusive & Accessible", desc: "Games for different tastes, skill levels, and devices." },
];

const visionValues = [
    { title: "Joy & Entertainment", desc: "Life should have moments of fun, laughter, excitement." },
    { title: "Quality", desc: "Visually pleasing, smooth controls, minimal bugs." },
    { title: "Innovation", desc: "New genres, ideas, mechanics; push what free games can offer." },
    { title: "Community", desc: "Players’ feedback shapes FinzoGames." },
    { title: "Accessibility", desc: "No premium walls, forced downloads, or unnecessary barriers." },
];

const reasons = [
    { title: "Variety like no other", desc: "Puzzles, sports, arcade, strategy — always something new waiting." },
    { title: "Ease of access", desc: "No installs, no complex setup, just click and play in your browser." },
    { title: "Anytime, anywhere", desc: "Desktop, mobile, tablet — games are optimized to play anywhere." },
    { title: "Light on resources", desc: "Games run smoothly even on modest devices or slower internet." },
    { title: "Always growing", desc: "Constantly adding new titles, updating old favorites, refining the site." },
];

const categories = [
    { name: "All", desc: "If you’re not sure what you want, browse “All” to see our complete library.", icon: <MdGamepad /> },
    { name: "Action", desc: "Fast-paced, heart-pounding games that test your reflexes.", icon: <MdGamepad /> },
    { name: "Adventure", desc: "Stories, quests, and exploring new worlds (without leaving your seat).", icon: <GiPodiumWinner /> },
    { name: "Arcade", desc: "Timeless classics and modern twists for quick, great fun.", icon: <GiCardPick /> },
    { name: "Battle", desc: "Face off against other players; prove who’s got the skills.", icon: <MdEmojiEvents /> },
    { name: "Cards", desc: "Clever, strategic, relaxing — games played with cards demand skill, wits, and patience.", icon: <GiCardPick /> },
    { name: "Care", desc: "Light-hearted, nurturing, “take care of”-type games that are soothing and delightful.", icon: <MdEmojiEvents /> },
    { name: "Car", desc: "Rev your engines, drift, speed, and race to victory.", icon: <MdSportsEsports /> },
    { name: "Puzzle", desc: "Use your brainpower to solve, strategize, and think outside the box.", icon: <GiPuzzle /> },
    { name: "Racing", desc: "Full throttle to the finish line — speed, timing, and control.", icon: <MdSportsEsports /> },
    { name: "Shooting", desc: "Aim, shoot, survive; precision and reflexes win here.", icon: <MdGamepad /> },
    { name: "Simulation", desc: "Try something new: simulate life, work, animals, cities, or anything you can imagine.", icon: <MdSportsBasketball /> },
    { name: "Sports", desc: "Get into the game: soccer, basketball, racing, and more.", icon: <MdSportsSoccer /> },
    { name: "Strategy", desc: "Plan, think ahead, dominate through clever decision-making.", icon: <GiPodiumWinner /> },];


const WelcomePage = () => {
    const renderCard = (item) => (
        <div key={item.title} className="bg-[#00273D]/70 p-6 rounded-3xl shadow hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
            <p className="text-[#A8D0E6]">{item.desc}</p>
        </div>
    );
    return (
        <div className="bg-[#001926] min-h-screen text-white py-12 px-4 md:px-8 lg:px-20 space-y-16">

            <div className="text-center space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#00D4D5] to-[#0090E8] bg-clip-text text-transparent">
                    FinzoGames
                </h1>
                <p className="text-lg md:text-xl text-[#A8D0E6] max-w-5xl mx-auto">
                    Welcome to FinzoGames — where your next adventure is just a click away! We’re thrilled to have you here. Whether you’ve come seeking thrills, brain-teasing puzzles, fierce competition, or a quick arcade fix — you’re in the right place. Let us introduce you to what makes FinzoGames an exceptional gaming destination, how to make the most of it, and why we believe games are more than just fun.

                </p>
            </div>

            <section className="bg-[#00273D]/70 p-8 rounded-3xl shadow-lg space-y-4">
                <h2 className="text-3xl font-semibold">🎮 Who We Are</h2>
                <p className="text-[#A8D0E6]">
                    At FinzoGames, our mission is simple: to bring high-quality, free online games to players everywhere. We believe that everyone deserves access to fun, no matter who they are or where they are. That’s why we've built a platform that’s easy to use, packed with variety, and constantly refreshed with new content.
                </p>
                <p className="text-[#A8D0E6]">
                    We are passionate gamers ourselves, and we understand what players love. Whether it’s the rush of a racing game, the mind-bending logic of a puzzle, the competitive heat of a battle, or the joy of casual arcade play — we want to deliver all that and more. Our goal is to be your go-to place whenever you want to relax, challenge yourself, or just kill time in the best possible way.
                </p>
            </section>

            <section>
                <h2 className="text-3xl font-semibold mb-6 text-center">🌟 Explore Categories</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {categories.map((cat) => (
                        <Link
                            key={cat.name}
                            href={`/${encodeURIComponent(cat.name).toLowerCase()}`}
                            className="flex items-start gap-4 p-6 bg-[#00273D]/60 rounded-2xl shadow hover:bg-[#00D4D5]/20 transition cursor-pointer"
                        >
                            <div className="text-4xl text-[#00D4D5]">{cat.icon}</div>
                            <div>
                                <h3 className="text-xl font-bold">{cat.name}</h3>
                                <p className="text-[#A8D0E6] text-sm">{cat.desc}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>


            <section className="bg-[#00273D]/70 p-8 rounded-3xl shadow-lg">
                <h2 className="text-3xl font-semibold mb-4">🚀 How to Get Started</h2>
                <div className="space-y-3">
                    <p className="text-[#A8D0E6]"><strong>1. Browse or Search:</strong>Use our categories at the top or menu to find games you might enjoy. Can’t decide? “All” is great for discovering favorites.</p>
                    <p className="text-[#A8D0E6]"><strong>2. Pick a Game:</strong> Click a game that looks fun. No download needed — we believe in instant fun.
                    </p>
                    <p className="text-[#A8D0E6]"><strong>3. Play:</strong>  Everything you need is in your browser. Whether you’re using a computer, tablet, or phone — the games adapt.
                    </p>
                    <p className="text-[#A8D0E6]"><strong>4. Return Often:</strong> We add new games regularly, so check back in for fresh challenges, new graphics, and novel gameplay.
                    </p>
                </div>
            </section>

            <section>
                <h2 className="text-3xl font-semibold mb-6 text-center">🔒 Our Promise: Safe, Free & Fair</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {safeFair.map(renderCard)}
                </div>
            </section>

            <section>
                <h2 className="text-3xl font-semibold mb-6 text-center">🛠 Our Vision & Values</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {visionValues.map(renderCard)}
                </div>
            </section>

            <section>
                <h2 className="text-3xl font-semibold mb-6 text-center">🧭 Why You’ll Love It Here</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reasons.map(renderCard)}
                </div>
            </section>


            <div className="text-center">
                <Link
                    href="/"
                    className="inline-block px-8 py-4 bg-gradient-to-r from-[#00D4D5] to-[#0090E8] rounded-3xl font-bold text-xl shadow-lg hover:opacity-90 transition"
                >
                    🎮 Start Playing
                </Link>
            </div>

        </div>
    );
};

export default WelcomePage;
