import { useState } from "react";
import Confetti from "react-confetti"; // Optional: You can install this for confetti or remove the tag

export default function App() {
  const [yesPressed, setYesPressed] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ top: "60%", left: "60%" });

  // Phrases that appear if she tries to catch the No button (optional fun)
  const phrases = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
  ];

  const handleNoHover = () => {
    // Randomly change position
    const x = Math.random() * 80; // Random x %
    const y = Math.random() * 80; // Random y %
    setNoPosition({ top: `${y}%`, left: `${x}%` });
    setNoCount(noCount + 1);
  };

  function getNoButtonText() {
    return phrases[Math.min(noCount, phrases.length - 1)];
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen overflow-hidden bg-pink-50 relative selection:bg-pink-200">
      {/* SUCCESS STATE */}
      {yesPressed ? (
        <div className="text-center animate-bounce-in">
          {/* PLACEHOLDER FOR YOUR PHOTO - Replace src below */}
          <img
            src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
            alt="Us"
            className="rounded-lg shadow-xl border-4 border-pink-400 mx-auto mb-8 w-64 h-64 object-cover"
          />
          <h1 className="text-4xl md:text-6xl font-bold text-pink-600 mb-4">
            YAAAY!!! I Love You! ❤️
          </h1>
          <p className="text-xl text-gray-700">Let's Celebrate! 🥂</p>
        </div>
      ) : (
        /* PROPOSAL STATE */
        <div className="text-center z-10">
          {/* CUTE GIF (Optional) */}
          <img
            className="h-50 mx-auto mb-2"
            src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif"
            alt="Cute bear"
          />
          <img className="h-50 mx-auto " src="/mine.jpeg" alt="suppy" />

          <h1 className="text-4xl md:text-6xl font-extrabold text-pink-600 mb-12 drop-shadow-md">
            Will you marry me?
          </h1>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative min-h-50">
            {/* YES BUTTON - Grows bigger as she tries to click No */}
            <button
              className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full text-2xl shadow-lg transition-all duration-300 transform hover:scale-110"
              style={{ fontSize: `${noCount * 5 + 20}px` }} // Button grows!
              onClick={() => setYesPressed(true)}
            >
              Yes
            </button>

            {/* NO BUTTON - Runs away */}
            <button
              className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white font-bold rounded-full text-2xl shadow-lg transition-all duration-100 absolute md:static"
              style={{
                position: noCount === 0 ? "static" : "absolute", // Static at first, absolute after move
                top: noCount === 0 ? "auto" : noPosition.top,
                left: noCount === 0 ? "auto" : noPosition.left,
              }}
              // Events for Desktop and Mobile
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              onClick={handleNoHover}
            >
              {noCount === 0 ? "No" : getNoButtonText()}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
