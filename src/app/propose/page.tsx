"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { storyContent } from "@/data/storyContent";

export default function ProposeDay() {
    const [accepted, setAccepted] = useState(false);
    const content = storyContent.find((d) => d.id === "propose")!;

    const handleAccept = () => {
        setAccepted(true);
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            });
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            });
        }, 250);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl w-full bg-white/40 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-rose-100"
            >
                <h1 className="text-4xl md:text-6xl font-display text-rose-600 mb-6">
                    {content.title}
                </h1>

                {!accepted ? (
                    <div className="space-y-8">
                        <div className="relative h-64 w-full rounded-xl overflow-hidden shadow-lg">
                            {/* Placeholder image logic */}
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: `url(${content.image})`, backgroundColor: '#fecdd3' }}
                            />
                        </div>

                        <p className="text-lg md:text-xl text-rose-800 font-serif italic">
                            "{content.quote}"
                        </p>

                        <div className="py-6">
                            <h2 className="text-3xl font-bold text-rose-900 mb-8">
                                Will you be mine forever?
                            </h2>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleAccept}
                                    className="px-8 py-3 bg-rose-500 text-white rounded-full font-bold text-xl shadow-lg hover:bg-rose-600 transition-colors flex items-center gap-2"
                                >
                                    <Heart fill="white" size={20} /> Yes, I will!
                                </motion.button>

                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleAccept}
                                    className="px-8 py-3 bg-white text-rose-500 border-2 border-rose-500 rounded-full font-bold text-xl shadow-lg hover:bg-rose-50 transition-colors"
                                >
                                    Indubitably!
                                </motion.button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        <div className="text-6xl animate-bounce">💍</div>
                        <h2 className="text-3xl md:text-4xl font-display text-rose-600">
                            She said YES!
                        </h2>
                        <p className="text-xl text-rose-800 font-serif">
                            You've made me the happiest person in the world.
                            <br />
                            The journey has just begun...
                        </p>
                        <div className="pt-8">
                            <Link href="/" className="text-rose-500 hover:text-rose-700 underline font-medium">
                                Back to Timeline
                            </Link>
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
}
