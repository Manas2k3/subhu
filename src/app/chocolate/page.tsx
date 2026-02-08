"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { storyContent } from "@/data/storyContent";
import Link from "next/link";

export default function ChocolateDay() {
    const [unwrapped, setUnwrapped] = useState(false);
    const content = storyContent.find((d) => d.id === "chocolate")!;

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl w-full bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl text-center border-4 border-[#5D4037]"
            >
                <h1 className="text-5xl font-display text-[#5D4037] mb-6">{content.title}</h1>

                {!unwrapped ? (
                    <div className="cursor-pointer group" onClick={() => setUnwrapped(true)}>
                        <motion.div
                            whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
                            className="w-64 h-64 mx-auto bg-gradient-to-br from-[#8D6E63] to-[#5D4037] rounded-lg shadow-2xl flex items-center justify-center relative overflow-hidden"
                        >
                            {/* Foil Texture Effect */}
                            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/crinkle-paper.png')]"></div>
                            <span className="text-white font-display text-3xl font-bold z-10 drop-shadow-md">
                                Tap to Unwrap
                            </span>
                            <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-500/30 rotate-45 transform translate-x-10 -translate-y-10"></div>
                        </motion.div>
                        <p className="mt-6 text-[#5D4037] text-lg font-serif animate-pulse">
                            I have something sweet for you...
                        </p>
                    </div>
                ) : (
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", bounce: 0.5 }}
                        className="space-y-6"
                    >
                        <div className="w-64 h-64 mx-auto relative rounded-full overflow-hidden shadow-inner bg-[#3E2723] flex items-center justify-center">
                            {/* Imagine a chocolate image here */}
                            <div className="text-9xl">🍫</div>
                        </div>

                        <p className="text-2xl font-display text-[#3E2723]">
                            "Life is like a box of chocolates, but you are the sweetest one I've ever found."
                        </p>

                        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mt-8">
                            {['Dark', 'Milk', 'White', 'Truffle'].map((flavor, i) => (
                                <motion.div
                                    key={flavor}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.2 }}
                                    className="p-3 rounded-lg bg-[#EFEBE9] text-[#5D4037] font-medium text-sm"
                                >
                                    {flavor} Love
                                </motion.div>
                            ))}
                        </div>

                        <div className="pt-8 block">
                            <Link href="/" className="text-[#8D6E63] hover:text-[#5D4037] underline font-medium">
                                Back to Timeline
                            </Link>
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
}
