import { startMusic, playIntroMusic, stopIntroMusic } from "../MusicPlayer";
import { useEffect, useRef } from "react";

export default function WelcomeScreen({ onEnter }) {
  const params = new URLSearchParams(window.location.search);
  const guest = params.get("guest");

  const hasEntered = useRef(false);

  function enter() {
    if (hasEntered.current) return;

    hasEntered.current = true;

    stopIntroMusic();
    startMusic();
    onEnter();
  }

  useEffect(() => {
    playIntroMusic(() => {
      // When mantra ends → automatically continue
      enter();
    });
  }, []);

  return (
    <div className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-[#FFF8F3] to-[#FFEFE8]">
      {/* Ganesh Glow */}

      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-full blur-xl bg-[#FFD27A] opacity-40 animate-pulse"></div>

        <img
          src="/images/Ganesh.png"
          alt="Lord Ganesh"
          className="w-36 relative z-10"
        />
      </div>

      {/* Ganesh Mantra */}

      <p className="text-[#C26A72] text-2xl font-semibold mb-3">
        श्री गणेशाय नमः
      </p>

      <p className="text-2xl leading-10 text-[#8C3A3A] font-[Lora] mb-8">
        वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।
        <br />
        निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
      </p>

      {/* Diya */}

      <div className="relative mb-8">
        <div className="text-4xl">🪔</div>

        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-8 h-8 bg-yellow-400 rounded-full blur-lg opacity-60 animate-pulse"></div>
      </div>

      {/* Greeting */}

      <h2 className="text-2xl font-[Lora] text-[#5A3B3B] mb-6">
        Welcome {guest ? guest : "Dear Guest"}
      </h2>

      {/* Message */}

      <p className="text-xl text-[#8C3A3A] italic mb-8">
        Please listen to the blessing...
      </p>

      {/* Enter Button */}

      <button
        onClick={enter}
        className="px-8 py-3 bg-[#C26A72] text-white rounded-full text-lg shadow-lg hover:scale-105 transition"
      >
        Enter Invitation
      </button>
    </div>
  );
}
