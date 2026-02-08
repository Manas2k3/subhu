"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import LockedOverlay from "./LockedOverlay";
import { DayContent } from "@/data/storyContent";
import { useState, useEffect } from "react";

interface DayCardProps {
    day: DayContent;
    index: number;
}

export default function DayCard({ day, index }: DayCardProps) {
    const [isUnlocked, setIsUnlocked] = useState(false);

    useEffect(() => {
        // Check if current time is past unlock date
        const checkUnlock = () => {
            const now = new Date();
            const unlock = new Date(day.unlockDate);
            setIsUnlocked(now >= unlock);
        };

        checkUnlock();
        const timer = setInterval(checkUnlock, 60000); // Check every minute
        return () => clearInterval(timer);
    }, [day.unlockDate]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="relative w-full max-w-sm mx-auto"
        >
            <div
                className={cn(
                    "relative overflow-hidden rounded-2xl shadow-xl transition-all duration-300 transform h-96 border border-rose-100/50 bg-white/40",
                    !isUnlocked && "grayscale-[0.5] opacity-90",
                    isUnlocked && "hover:scale-[1.02] hover:shadow-2xl hover:bg-white/60"
                )}
            >
                {/* Background Image Area */}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-900/80 via-transparent to-transparent z-10" />

                {/* Placeholder for image - using a colored div if image loads fail, or actual image */}
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-110"
                    style={{ backgroundImage: `url(${day.image})`, backgroundColor: '#fecdd3' }}
                />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white">
                    <h2 className="text-3xl font-display font-bold mb-1 text-shadow">{day.title}</h2>
                    <p className="text-rose-100 text-sm font-body line-clamp-2 opacity-90">{day.description}</p>

                    {isUnlocked && (
                        <Link
                            href={`/${day.id}`}
                            className="mt-4 inline-block px-6 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-sm font-medium transition-colors shadow-lg backdrop-blur-sm"
                        >
                            Open Chapter
                        </Link>
                    )}
                </div>

                {/* Locked Overlay */}
                {!isUnlocked && <LockedOverlay unlockDate={day.unlockDate} />}
            </div>
        </motion.div>
    );
}
