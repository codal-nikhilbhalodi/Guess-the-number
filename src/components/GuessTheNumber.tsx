import { useEffect, useState } from "react";

const GuessTheNumber = () => {
    const [target, setTarget] = useState<number>(0);
    const [guess, setGuess] = useState<string>("");
    const [message, setMessage] = useState<string>("");
    const [attempts, setAttempts] = useState<number>(0);

    useEffect(() => {
        resetGame();
    }, []);

    const resetGame = () => {
        setTarget(Math.floor(Math.random() * 100) + 1);
        setGuess("");
        setAttempts(0);
        setMessage("Guess a number between 1 and 100");
    };

    const handleGuess = () => {
        const num = Number(guess);

        if (!num || num < 1 || num > 100) {
            setMessage("Please enter a valid number (1–100)");
            return;
        }

        setAttempts((prev) => prev + 1);

        if (num === target) {
            setMessage(`🎉 Correct! You guessed it in ${attempts + 1} attempts`);
        } else if (num < target) {
            setMessage("⬆️ Too low! Try again");
        } else {
            setMessage("⬇️ Too high! Try again");
        }

        setGuess("");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-6 rounded-xl shadow-lg w-80 text-center">
                <h1 className="text-2xl font-bold mb-2">Guess The Number</h1>
                {attempts == 0 ? "" : <p className="text-sm text-gray-500 mb-4">Total attempts : {attempts}</p>}
                <p className="text-gray-600 mb-4">{message}</p>

                <input
                    type="number"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    placeholder="Enter your guess number"
                    className="w-full border rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    onClick={handleGuess}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    Guess
                </button>

                <button
                    onClick={resetGame}
                    className="w-full mt-2 text-sm text-red-400 hover:underline"
                >
                    Restart Game
                </button>
            </div>
        </div>
    );
};

export default GuessTheNumber;
