"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { storyContent } from "@/data/storyContent";
import Link from "next/link";
import { PenTool } from "lucide-react";

export default function PromiseDay() {
    const [signature, setSignature] = useState("");
    const [isSigned, setIsSigned] = useState(false);
    const content = storyContent.find((d) => d.id === "promise")!;

    const promises = [
        "I promise to listen to you, always.",
        "I promise to be your biggest supporter.",
        "I promise to never go to bed angry.",
        "I promise to love you, even when you're hangry.",
        "I promise to be yours, faithfully and forever."
    ];

    const handleSign = (e: React.FormEvent) => {
        e.preventDefault();
        if (signature.trim()) {
            setIsSigned(true);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-blue-50">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="max-w-3xl w-full bg-white p-10 rounded-xl shadow-2xl border-t-4 border-blue-400"
            >
                <h1 className="text-5xl font-display text-blue-900 mb-2 text-center">{content.title}</h1>
                <p className="text-center text-blue-600 mb-8 font-serif italic">{content.quote}</p>

                <div className="space-y-4 mb-10">
                    {promises.map((promise, i) => (
                        <div key={i} className="flex items-center gap-3 text-lg text-gray-700 font-serif border-b border-gray-100 pb-2">
                            <span className="text-blue-400">❖</span>
                            {promise}
                        </div>
                    ))}
                </div>

                {!isSigned ? (
                    <form onSubmit={handleSign} className="mt-8 border-t-2 border-dashed border-gray-300 pt-6">
                        <label className="block text-sm font-medium text-gray-500 mb-2 uppercase tracking-wide">
                            Sign here to seal these promises
                        </label>
                        <div className="flex gap-4">
                            <div className="relative flex-1">
                                <PenTool className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    value={signature}
                                    onChange={(e) => setSignature(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-transparent outline-none font-display text-2xl"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={!signature.trim()}
                                className="px-6 py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 disabled:opacity-50 transition-colors"
                            >
                                Seal It
                            </button>
                        </div>
                    </form>
                ) : (
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="mt-8 text-center"
                    >
                        <div className="inline-block p-4 border-4 border-double border-blue-200 rounded-lg rotate-[-2deg]">
                            <p className="text-sm text-gray-500 uppercase tracking-widest mb-1">Signed & Sealed</p>
                            <p className="font-display text-4xl text-blue-600">{signature}</p>
                            <p className="text-xs text-gray-400 mt-1">{new Date().toLocaleDateString()}</p>
                        </div>
                        <div className="mt-8">
                            <Link href="/" className="text-blue-400 hover:text-blue-600 underline">
                                Back to Timeline
                            </Link>
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
}
