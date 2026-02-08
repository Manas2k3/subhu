"use client";

import { motion } from "framer-motion";
import { storyContent } from "@/data/storyContent";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";
import { useEffect } from "react";

export default function ValentineDay() {
    const content = storyContent.find((d) => d.id === "valentine")!;

    useEffect(() => {
        // Automatic celebration on load
        const duration = 5 * 1000;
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

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-rose-50 text-rose-900 font-serif pb-20">

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="h-screen flex flex-col items-center justify-center text-center p-4 relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    <h1 className="text-6xl md:text-8xl font-display text-rose-600 mb-4 drop-shadow-md">
                        Happy Valentine's Day
                    </h1>
                    <p className="text-2xl md:text-3xl text-rose-800 italic opacity-80">
                        My Forever Valentine
                    </p>
                </motion.div>

                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-10"
                >
                    <span className="text-rose-400 text-sm tracking-widest uppercase">Scroll for Love</span>
                    <div className="mt-2 text-rose-400">↓</div>
                </motion.div>
            </motion.section>

            {/* Love Letter Section */}
            <section className="max-w-3xl mx-auto p-8 md:p-12 bg-white shadow-2xl rounded-sm my-20 relative transform -rotate-1">
                <div className="absolute top-0 left-0 w-full h-2 bg-rose-200"></div>

                <h2 className="text-4xl font-display text-rose-900 mb-8 border-b border-rose-100 pb-4">
                    My Dearest Love,
                </h2>

                <div className="space-y-6 text-lg md:text-xl leading-relaxed text-gray-700">
                    <p>
                        As I sit down to write this, my heart is overflowing with gratitude.
                        Looking back at this week, at all the little moments we've shared,
                        I realize how incredibly lucky I am to have you in my life.
                    </p>
                    <p>
                        You are my best friend, my confidant, and my greatest adventure.
                        Every smile you give me is a treasure I hold dear. Every laugh we share
                        adds a little more light to my world.
                    </p>
                    <p>
                        I love you not just for who you are, but for who I become when I am with you.
                        Thank you for choosing me, today and every day.
                    </p>

                    <div className="pt-8 text-right font-display text-3xl text-rose-600 transform rotate-2">
                        Yours Forever, <br />
                        Manas
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="max-w-6xl mx-auto p-4 mb-20">
                <h2 className="text-center text-3xl font-display text-rose-800 mb-10">Our Beautiful Memories</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
                    {/* Image 1: Portrait */}
                    <motion.div
                        whileHover={{ scale: 1.02, rotate: -2 }}
                        className="relative h-96 rounded-xl overflow-hidden shadow-lg border-4 border-white transform rotate-1"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: "url('/image-1.jpeg')" }}
                        />
                        <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4 text-white font-serif text-sm">
                            Moment #1
                        </div>
                    </motion.div>

                    {/* Video 1: Portrait Video */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="relative h-96 rounded-xl overflow-hidden shadow-lg border-4 border-white bg-black row-span-1"
                    >
                        <video
                            src="/vid-1.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                        />
                    </motion.div>

                    {/* Image 2: Portrait */}
                    <motion.div
                        whileHover={{ scale: 1.02, rotate: 2 }}
                        className="relative h-96 rounded-xl overflow-hidden shadow-lg border-4 border-white transform -rotate-1"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: "url('/image-2.jpeg')" }}
                        />
                        <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4 text-white font-serif text-sm">
                            Moment #2
                        </div>
                    </motion.div>

                    {/* Image 3: Landscape - Spanning */}
                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="relative md:col-span-2 lg:col-span-3 rounded-xl overflow-hidden shadow-lg border-4 border-white"
                    >
                        <img
                            src="/image-3.jpeg"
                            alt="Our Journey"
                            className="w-full h-auto object-contain"
                        />
                        <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4 text-white font-serif text-xl font-bold flex items-end justify-center pt-20">
                            Our Journey Together
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Future Promise Section */}
            <section className="bg-rose-900 text-rose-100 py-20 px-4 text-center">
                <div className="max-w-2xl mx-auto">
                    <Sparkles className="w-12 h-12 mx-auto mb-6 text-yellow-300" />
                    <h2 className="text-4xl font-display mb-6">Here's to Our Future</h2>
                    <p className="text-xl leading-relaxed mb-10 opacity-90">
                        This is just the beginning. I can't wait for all the tomorrows,
                        all the adventures, and all the quiet moments still to come.
                    </p>

                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-rose-900 rounded-full font-bold hover:bg-rose-100 transition-colors shadow-lg"
                    >
                        Start Over <ArrowRight size={20} />
                    </Link>
                </div>
            </section>

        </div>
    );
}
