'use client';
import { useState, useRef } from "react";

export const useGamePlayer = () => {
    const [showGame, setShowGame] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    const containerRef = useRef(null);

    const detectMobile = () => {
        if (typeof window !== "undefined") {
            return window.innerWidth <= 768; 
        }
        return false;
    };

    const startGame = () => {
        setShowGame(true);
        setLoading(true);

        const mobile = detectMobile();
        setIsMobile(mobile);

        if (mobile && containerRef.current?.requestFullscreen) {
            containerRef.current.requestFullscreen()
                .then(() => setIsFullscreen(true))
                .catch(() => { });
        }
    };

    const exitGame = () => {
        setShowGame(false);
        setLoading(false);

        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => { });
        }
        setIsFullscreen(false);
    };

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            containerRef.current?.requestFullscreen()
                .then(() => setIsFullscreen(true))
                .catch(() => { });
        } else {
            document.exitFullscreen()
                .then(() => setIsFullscreen(false))
                .catch(() => { });
        }
    };

    return {
        containerRef,
        showGame,
        loading,
        isFullscreen,
        isMobile,
        startGame,
        exitGame,
        toggleFullscreen,
        setLoading,
    };
};
