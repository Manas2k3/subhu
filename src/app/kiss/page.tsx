"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { storyContent } from "@/data/storyContent";
import Link from "next/link";

export default function KissDay() {
    const content = storyContent.find((d) => d.id === "kiss")!;

    const launchKisses = () => {
        const scalar = 2;
        const kissEmoji = confetti.shapeFromText({ text: "💋", scalar });
        const heartEmoji = confetti.shapeFromText({ text: "❤️", scalar });

        const defaults = {
            spread: 360,
            ticks: 60,
            gravity: 0,
            decay: 0.96,
            startVelocity: 20,
            shapes: [kissEmoji, heartEmoji],
            scalar,
        };

        confetti({
            ...defaults,
            particleCount: 30,
            origin: { y: 0.6 } // approx button height
        });

        confetti({
            ...defaults,
            particleCount: 15,
            shapes: ['circle'],
            colors: ['#FFC0CB', '#FF69B4', '#E91E63'],
        });
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-pink-100 selection:bg-pink-300">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
            >
                <h1 className="text-6xl font-display text-pink-600 mb-4 drop-shadow-sm">{content.title}</h1>
                <p className="text-2xl font-serif text-pink-800 italic mb-10 max-w-lg mx-auto">
                    "{content.quote}"
                </p>

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={launchKisses}
                    className="relative w-40 h-40 bg-white rounded-full shadow-2xl flex items-center justify-center mx-auto group ring-4 ring-pink-300 ring-offset-4 ring-offset-pink-100"
                >
                    <span className="text-6xl group-hover:scale-125 transition-transform duration-300 block">😘</span>
                    <span className="absolute -bottom-10 text-pink-500 font-bold opacity-0 group-hover:opacity-100 transition-opacity">Send a Kiss</span>
                </motion.button>

                <div className="mt-16">
                    <Link href="/" className="inline-block px-6 py-2 border border-pink-400 text-pink-600 rounded-lg hover:bg-pink-200 transition-colors">
                        Back to Timeline
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
