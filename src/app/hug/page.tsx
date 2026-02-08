"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { storyContent } from "@/data/storyContent";
import Link from "next/link";

export default function HugDay() {
    const [hugging, setHugging] = useState(false);
    const content = storyContent.find((d) => d.id === "hug")!;

    const handleHug = () => {
        setHugging(true);
        setTimeout(() => setHugging(false), 3000); // 3-second hug
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-yellow-50 overflow-hidden relative">
            <AnimatePresence>
                {hugging && (
                    <motion.div
                        initial={{ opacity: 0, scale: 1.2 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.2 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-rose-500/20 backdrop-blur-sm pointer-events-none"
                    >
                        {/* Vignette effect */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,rgba(255,100,100,0.5)_100%)]"></div>

                        {/* Arms Animation */}
                        <motion.div
                            initial={{ x: -200, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -200, opacity: 0 }}
                            transition={{ duration: 0.5, type: "spring" }}
                            className="absolute left-0 text-9xl transform -scale-x-100" // Flip just for variety
                        >
                            🤗
                        </motion.div>

                        <motion.div
                            initial={{ x: 200, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 200, opacity: 0 }}
                            transition={{ duration: 0.5, type: "spring" }}
                            className="absolute right-0 text-9xl"
                        >
                            🤗
                        </motion.div>

                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1.5, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            className="text-white font-display text-4xl drop-shadow-lg"
                        >
                            Warm Hug!
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center z-10 bg-white/60 p-10 rounded-full shadow-xl"
            >
                <h1 className="text-5xl font-display text-yellow-600 mb-6">{content.title}</h1>
                <p className="text-xl font-serif text-yellow-800 mb-8 max-w-md mx-auto">
                    "{content.quote}"
                </p>

                <button
                    onClick={handleHug}
                    disabled={hugging}
                    className="group relative px-8 py-4 bg-yellow-400 text-yellow-900 rounded-full text-xl font-bold shadow-lg hover:shadow-xl hover:bg-yellow-100 hover:scale-105 transition-all duration-300 disabled:opacity-50"
                >
                    <span className="group-hover:hidden">Receieve Hug</span>
                    <span className="hidden group-hover:inline">Feel the Warmth</span>
                    <div className="absolute -top-2 -right-2 text-2xl animate-bounce">👐</div>
                </button>

                <div className="mt-8">
                    <Link href="/" className="text-yellow-700 hover:underline">
                        Back to Timeline
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
