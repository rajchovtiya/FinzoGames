const GameDescription = ({ game }) => {
    return (
        <div className="border-t border-[#003250] mt-5 text-[#A8D0E6]">
            <h1 className="mt-5 text-xl sm:text-2xl font-bold">
                Description :
            </h1>
            <p className="mt-5">{game.description.overview}</p>

            <h1 className="mt-5 text-xl sm:text-2xl font-bold">
                Instructions
            </h1>
            <ul className="mt-5 list-disc list-inside space-y-2">
                {game.description.instructions.map((inst, idx) => (
                    <li key={idx}>{inst}</li>
                ))}
            </ul>

            <h1 className="mt-5 text-xl sm:text-2xl font-bold">
                Desktop Controls
            </h1>
            <ul className="mt-5 list-disc list-inside space-y-2">
                {game.description.desktopControls.map((ctrl, idx) => (
                    <li key={idx}>{ctrl}</li>
                ))}
            </ul>

            <h1 className="mt-5 text-xl sm:text-2xl font-bold">
                Mobile Controls (Touch)
            </h1>
            <ul className="mt-5 list-disc list-inside space-y-2">
                {game.description.mobileControls.map((ctrl, idx) => (
                    <li key={idx}>{ctrl}</li>
                ))}
            </ul>
        </div>

    )
}

export default GameDescription;
