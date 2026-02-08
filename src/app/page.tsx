"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import DayCard from "@/components/DayCard";
import IntroScreen from "@/components/IntroScreen";
import { storyContent } from "@/data/storyContent";

// Track if intro has been shown in the current session (resets on refresh)
let hasShownIntro = false;

export default function Home() {
  const [showIntro, setShowIntro] = useState(!hasShownIntro);

  const handleEnter = () => {
    setShowIntro(false);
    hasShownIntro = true;
  };

  return (
    <main>
      <AnimatePresence mode="wait">
        {showIntro && <IntroScreen onEnter={handleEnter} />}
      </AnimatePresence>

      {!showIntro && (
        <div className="min-h-screen p-8 pb-20 sm:p-20 font-[family-name:var(--font-geist-sans)] animate-fade-in">
          <header className="text-center mb-16 pt-10">
            <h1 className="text-5xl md:text-7xl font-display text-rose-600 mb-4 drop-shadow-sm">
              Our Love Story
            </h1>
            <p className="text-rose-800 text-lg md:text-xl font-serif italic opacity-80 max-w-2xl mx-auto">
              "Every day with you is a new chapter in my favorite book."
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {storyContent.map((day, index) => (
              <DayCard key={day.id} day={day} index={index} />
            ))}
          </div>

          <footer className="text-center mt-20 text-rose-400 text-sm font-serif">
            Made with ❤️ for you
          </footer>
        </div>
      )}
    </main>
  );
}
