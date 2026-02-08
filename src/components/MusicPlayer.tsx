// "use client";

// import { useState, useRef, useEffect } from "react";
// import { usePathname } from "next/navigation";
// import { Music, Volume2, VolumeX } from "lucide-react";
// import { motion } from "framer-motion";
// import dynamic from "next/dynamic";
// const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });
// import { storyContent } from "@/data/storyContent";

// export default function MusicPlayer() {
//     const [isPlaying, setIsPlaying] = useState(false);
//     const [currentSong, setCurrentSong] = useState("/music/love-theme.mp3");
//     const [domLoaded, setDomLoaded] = useState(false);
//     const pathname = usePathname();

//     useEffect(() => {
//         setDomLoaded(true);
//     }, []);

//     useEffect(() => {
//         // Determine song based on current path
//         const dayId = pathname?.split("/")[1];
//         const dayData = storyContent.find(d => d.id === dayId);

//         if (dayData && dayData.song) {
//             setCurrentSong(dayData.song);
//         } else {
//             setCurrentSong("/music/love-theme.mp3");
//         }

//         // Auto-play when song changes (optional, but good for flow)
//         if (dayId) setIsPlaying(true);

//     }, [pathname]);

//     const togglePlay = () => {
//         setIsPlaying(!isPlaying);
//     };

//     // Only return null if not mounted on client yet
//     if (!domLoaded) return null;

//     // Check if we should play music (not on home, and has a song)
//     const shouldPlay = pathname !== "/" && isPlaying;

//     return (
//         <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             className={`fixed bottom-4 left-4 z-50 ${pathname === "/" ? "hidden" : ""}`}
//         >
//             <button
//                 onClick={togglePlay}
//                 className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-rose-200 text-rose-800 hover:bg-rose-50 transition-colors"
//             >
//                 {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
//                 <span className="text-sm font-serif hidden md:inline">
//                     {isPlaying ? "Playing Love Song" : "Play Music"}
//                 </span>
//             </button>

//             <div className="hidden">
//                 {/* @ts-ignore */}
//                 <ReactPlayer
//                     url={currentSong}
//                     playing={shouldPlay}
//                     loop={true}
//                     volume={0.5}
//                     width="0"
//                     height="0"
//                     onStart={() => console.log("Music started:", currentSong)}
//                     onError={(e) => console.error("Music error:", e)}
//                 />
//             </div>
//         </motion.div>
//     );
// }
