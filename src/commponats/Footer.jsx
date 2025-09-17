'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Footer() {
    const router = useRouter();

    const handleCategoryClick = (category, index) => {
        if (typeof window !== "undefined") {
            localStorage.setItem("butn", index);
            localStorage.setItem("button", category.toLowerCase());
            window.dispatchEvent(new Event("storage"));
        }

        router.push(`/${category.toLowerCase()}`);

        window.scrollTo({ top: 0, behavior: "smooth" });
    };


    return (
        <footer className="text-white bg-[#0A2E42] w-full mt-5 md:mt-10">
            <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-10 py-12 flex flex-col gap-12">

                <div className="flex flex-col md:flex-row gap-12 md:gap-8 w-full md:justify-between md:items-start">

                    <div className="flex-1 flex flex-col gap-4 md:items-start md:text-left">
                        <Link href={"/"}>
                            <div className="logo flex items-center md:flex-row gap-3 text-2xl md:text-4xl cursor-pointer"
                                onClick={() => handleCategoryClick("All", 0)}>
                                <img src="/imgs/logo.png" alt="logo" className="max-w-[70px] md:max-w-[95px]" />
                                <h1 className="font-semibold bg-gradient-to-r from-[#00D3D5] to-[#0091E9] bg-clip-text text-transparent">
                                    FinzoGames
                                </h1>
                            </div>
                        </Link>
                        <p className="text-white/80 leading-relaxed max-w-sm">
                            FinzoGames is your ultimate destination for free online games.
                            Play action, puzzle, racing, and strategy games — anytime, anywhere.
                            We bring you endless fun and entertainment with games for everyone!
                        </p>
                    </div>

                    <div className="flex-1 flex flex-col gap-4 md:items-start md:text-left">
                        <h4 className="text-2xl font-semibold text-gold">Quick Links</h4>
                        <div className="flex flex-col gap-2">
                            <Link href="/" prefetch={false} className="hover:text-[#00D3D5] text-[17px]">Home</Link>
                            <Link href="/blog" prefetch={false} className="hover:text-[#00D3D5] text-[17px]">Blog</Link>
                            <Link href="/about-us" prefetch={false} className="hover:text-[#00D3D5] text-[17px]">About Us</Link>
                            <Link href="/contact-us" prefetch={false} className="hover:text-[#00D3D5] text-[17px]">Contact Us</Link>
                            <Link href="/privacy-policy" prefetch={false} className="hover:text-[#00D3D5] text-[17px]">Privacy Policy</Link>
                            <Link href="/terms-conditions" prefetch={false} className="hover:text-[#00D3D5] text-[17px]">Terms & Conditions</Link>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col gap-4 md:items-start md:text-left">
                        <h4 className="text-2xl font-semibold text-gold">Categories</h4>
                        <div className="flex flex-col gap-2">
                            {["All", "Action", "Adventure", "Arcade", "Battle", "Cards", "Care"].map((cat, idx) => (
                                <button
                                    key={cat}
                                    onClick={() => handleCategoryClick(cat, idx)}
                                    className="hover:text-[#00D3D5] text-[17px] text-left cursor-pointer"
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col gap-4 md:items-start md:text-left">
                        <h4 className="text-2xl font-semibold text-gold mb-0 md:mb-7"></h4>
                        <div className="flex flex-col gap-2">
                            {["Car", "Puzzle", "Racing", "Shooting", "Simulation", "Sports", "Strategy"].map((cat, idx) => (
                                <button
                                    key={cat}
                                    onClick={() => handleCategoryClick(cat, idx + 7)}
                                    className="hover:text-[#00D3D5] text-[17px] text-left  cursor-pointer"
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-center md:justify-between gap-4 border-t border-white/20 pt-8 items-center ">
                    <p className="text-white/60 text-sm">
                        © 2025 FinzoGames. All rights reserved
                    </p>
                    <div className="flex flex-wrap gap-6 justify-center md:justify-start text-sm">
                        <Link href="/privacy-policy" prefetch={false} className="hover:text-[#00D3D5]">Privacy Policy</Link>
                        <Link href="/terms-conditions" prefetch={false} className="hover:text-[#00D3D5]">Terms & Conditions</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
