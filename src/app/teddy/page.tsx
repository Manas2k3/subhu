"use client";

import { motion } from "framer-motion";
import { storyContent } from "@/data/storyContent";
import Link from "next/link";

export default function TeddyDay() {
    const content = storyContent.find((d) => d.id === "teddy")!;

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-orange-50 text-center">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-2xl w-full"
            >
                <h1 className="text-5xl font-display text-orange-800 mb-8">{content.title}</h1>

                <div className="relative h-80 w-80 mx-auto flex items-center justify-center">
                    {/* Animated Teddy Bear Effect using Emojis/SVG */}
                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, -5, 5, 0],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="text-[150px] z-10 cursor-pointer"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        🧸
                    </motion.div>
                    <motion.div
                        className="absolute top-0 right-0 text-6xl"
                        animate={{ y: [0, -20, 0], opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    >
                        ❤️
                    </motion.div>
                </div>

                <p className="text-2xl font-serif text-orange-900 mt-8 max-w-lg mx-auto leading-relaxed">
                    "Like this teddy, I want to be your warm hug whenever you need one. Sending you a giant bear hug today!"
                </p>

                <div className="mt-12">
                    <Link href="/" className="px-6 py-3 bg-orange-200 text-orange-900 rounded-full font-medium hover:bg-orange-300 transition-colors">
                        Return Home
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
