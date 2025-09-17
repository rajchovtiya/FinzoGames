'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import GameSearch from "./GameSearch";
import BlogSearch from "./BlogSearch";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const menuRef = useRef(null);
    const links = [
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: "About Us", path: "/about-us" },
        { name: "Contact Us", path: "/contact-us" },
        { name: "Privacy Policy", path: "/privacy-policy" },
        { name: "Terms & Conditions", path: "/terms-conditions" }
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setMenuOpen(false);
            }
        };

        if (menuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuOpen]);

    return (
        <nav className="padding flex items-center justify-between relative z-50">
            <Link href={"/"}>
                <div
                    className="logo flex items-center gap-3 text-2xl md:text-4xl text-white cursor-pointer"
                    onClick={() => {
                        localStorage.setItem("butn", 0);
                        localStorage.setItem("button", "All");
                        window.dispatchEvent(new Event("storage"));
                    }}
                >
                    <img src="/imgs/logo.png" alt="logo" className="max-w-[70px] md:max-w-[95px]" />
                    <h1 className="font-semibold bg-gradient-to-r from-[#00D3D5] to-[#0091E9] bg-clip-text text-transparent">
                        FinzoGames
                    </h1>
                </div>
            </Link>

            <ul className="hidden xl:flex items-center gap-7 text-[#696969]">
                {links.map((link) => (
                    <Link
                        key={link.path}
                        href={link.path}
                        prefetch={false}
                        className={`cursor-pointer transition-colors duration-200 
                          ${pathname === link.path ? "text-[#00D3D5]" : "text-white hover:text-[#00D3D5]"}`}
                    >
                        {link.name}
                    </Link>
                ))}
            </ul>

            <div className="hidden xl:block">
                {pathname === "/blog" || pathname.startsWith("/blog/") || pathname.startsWith('/blogdetail/') ? (
                    <BlogSearch />
                ) : (
                    <GameSearch setMenuOpen={setMenuOpen} menuOpen={menuOpen} />
                )}
            </div>


            <button
                className="xl:hidden text-white text-3xl"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? <FiX /> : <FiMenu />}
            </button>

            {menuOpen && (
                <div
                    ref={menuRef}
                    className="absolute top-20 left-0 w-full bg-[#00273D] flex flex-col items-center py-6 gap-6 text-white xl:hidden shadow-xl rounded-b-2xl"
                >
                    {links.map((link) => (
                        <Link
                            key={link.path}
                            href={link.path}
                            onClick={() => setMenuOpen(false)}
                            prefetch={false}
                            className={`cursor-pointer transition-colors duration-200 
                              ${pathname === link.path ? "text-[#00D3D5]" : "text-white hover:text-[#00D3D5]"}`}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <div className="w-[80%]">
                        <div className="w-[80%]">
                            {pathname.startsWith("/blog") && !pathname.startsWith("/blogdetail") ? (
                                <BlogSearch setMenuOpen={setMenuOpen} menuOpen={menuOpen} />
                            ) : (
                                <GameSearch setMenuOpen={setMenuOpen} menuOpen={menuOpen} />
                            )}
                        </div>



                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
