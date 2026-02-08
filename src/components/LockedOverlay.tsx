"use client";

import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import CountdownTimer from "./CountdownTimer";

interface LockedOverlayProps {
    unlockDate: string;
}

export default function LockedOverlay({ unlockDate }: LockedOverlayProps) {
    return (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 rounded-xl z-20">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-white/10 p-6 rounded-full mb-4 shadow-lg backdrop-blur-md border border-white/20"
            >
                <Lock className="w-8 h-8 text-rose-200" />
            </motion.div>
            <h3 className="text-xl text-rose-100 font-serif mb-2">Unlocks soon...</h3>
            <CountdownTimer targetDate={unlockDate} />
        </div>
    );
}
