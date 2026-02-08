"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";

interface IntroScreenProps {
    onEnter: () => void;
}

export default function IntroScreen({ onEnter }: IntroScreenProps) {
    const [blooms, setBlooms] = useState<{ id: number; x: number; y: number; scale: number; delay: number }[]>([]);
    const [shootingStars, setShootingStars] = useState<{ id: number; x: number; y: number; delay: number }[]>([]);

    useEffect(() => {
        // Generate static blooming roses positions
        const newBlooms = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            scale: 0.5 + Math.random() * 1,
            delay: Math.random() * 2,
        }));
        setBlooms(newBlooms);

        // Generate shooting stars/petals
        const newStars = Array.from({ length: 10 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 50, // Top half mostly
            delay: Math.random() * 5,
        }));
        setShootingStars(newStars);
    }, []);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.5 } }}
        >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-rose-950 via-black to-rose-950 opacity-80" />

            {/* Shooting Elements (Shooting Stars / Fast Petals) */}
            {shootingStars.map((star) => (
                <motion.div
                    key={star.id}
                    initial={{ x: `${star.x}vw`, y: -10, opacity: 0 }}
                    animate={{
                        x: [`${star.x}vw`, `${star.x - 20}vw`],
                        y: [`${star.y}vh`, `${star.y + 40}vh`],
                        opacity: [0, 1, 0]
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: star.delay,
                        ease: "easeOut"
                    }}
                    className="absolute w-1 h-1 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.8)]"
                />
            ))}

            {/* Blooming Roses */}
            {blooms.map((bloom) => (
                <motion.div
                    key={bloom.id}
                    className="absolute text-5xl pointer-events-none blur-[1px] opacity-40"
                    style={{ left: `${bloom.x}%`, top: `${bloom.y}%` }}
                    initial={{ scale: 0, opacity: 0, rotate: 0 }}
                    animate={{ scale: [0, bloom.scale, bloom.scale], opacity: [0, 0.4, 0.2], rotate: 360 }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        delay: bloom.delay,
                        repeatType: "mirror"
                    }}
                >
                    🌹
                </motion.div>
            ))}

            {/* Main Content */}
            <div className="relative z-10 text-center text-white px-4">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="mb-8"
                >
                    <h1 className="text-5xl md:text-7xl font-display text-rose-500 mb-2 drop-shadow-[0_0_15px_rgba(244,63,94,0.6)]">
                        Our Love Story
                    </h1>
                    <p className="text-xl md:text-2xl font-serif text-rose-200 italic opacity-80">
                        A journey of a thousand miles begins with a single step.
                    </p>
                </motion.div>

                <motion.button
                    whileHover={{ scale: 1.1, textShadow: "0 0 8px rgb(255, 255, 255)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onEnter}
                    className="group relative px-10 py-4 bg-transparent border-2 border-rose-500/50 text-rose-100 rounded-full font-display text-3xl tracking-wider hover:bg-rose-900/30 hover:border-rose-400 transition-all duration-500 overflow-hidden"
                >
                    <span className="relative z-10 flex items-center gap-4">
                        Enter <Play className="w-6 h-6 fill-current" />
                    </span>
                    {/* Button Glow Effect */}
                    <div className="absolute inset-0 bg-rose-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.button>

                <motion.div
                    className="mt-12 text-sm text-rose-400 font-serif opacity-60"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    transition={{ delay: 2, duration: 2 }}
                >
                    Put on your headphones 🎧
                </motion.div>
            </div>
        </motion.div>
    );
}
