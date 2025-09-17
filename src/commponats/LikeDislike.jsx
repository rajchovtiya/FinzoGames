import { useEffect, useState } from "react";
import { AiFillDislike, AiFillLike } from "react-icons/ai";

const LikeDislike = ({ game }) => {
    const [feedback, setFeedback] = useState(null); 

    const [likes, setLikes] = useState(game?.likes || 0);
    const [dislikes, setDislikes] = useState(game?.DElikes || 0);

    useEffect(() => {
        const stored = localStorage.getItem("game-feedbacks");
        if (stored && game?.slug) {
            const feedbacks = JSON.parse(stored);
            if (feedbacks[game.slug]) {
                setFeedback(feedbacks[game.slug]);
            }
        }
    }, [game?.slug]);

    const handleFeedback = (type) => {
        if (!game) return; 
        if (feedback) return; 

        setFeedback(type);

        if (type === "like") setLikes((prev) => prev + 1);
        if (type === "dislike") setDislikes((prev) => prev + 1);

        // Save feedback
        const stored = localStorage.getItem("game-feedbacks");
        const feedbacks = stored ? JSON.parse(stored) : {};
        feedbacks[game.slug] = type;
        localStorage.setItem("game-feedbacks", JSON.stringify(feedbacks));
    };

    return (
        <>
            <h1 className="text-lg sm:text-2xl">
                <span className="text-[#0C7CA9] font-bold">{likes + dislikes > 0 ? Math.round((likes / (likes + dislikes)) * 100) : 0}%</span>{" "}
                <span className="text-white font-medium">({likes}/{dislikes})</span>
            </h1>

            <div className="flex items-center gap-5 justify-center mt-3">
                {!feedback && (
                    <>
                        <div
                            className="h-12 w-12 bg-[#0A2E42] rounded-full flex items-center justify-center cursor-pointer 
                        hover:bg-gradient-to-r hover:from-[#00D4D5] hover:to-[#0090E8] transition-all duration-300"
                            onClick={() => handleFeedback("like")}
                        >
                            <AiFillLike className="text-white text-[20px]" />
                        </div>

                        <div
                            className="h-12 w-12 bg-[#0A2E42] rounded-full flex items-center justify-center cursor-pointer 
                        hover:bg-gradient-to-r hover:from-[#ff4b5c] hover:to-[#d90429] transition-all duration-300"
                            onClick={() => handleFeedback("dislike")}
                        >
                            <AiFillDislike className="text-white text-[20px]" />
                        </div>
                    </>
                )}

                {feedback === "like" && (
                    <p className="text-green-400 font-medium">👍 You liked this game</p>
                )}
                {feedback === "dislike" && (
                    <p className="text-red-400 font-medium">👎 You disliked this game</p>
                )}
            </div>
        </>
    );
};

export default LikeDislike;
