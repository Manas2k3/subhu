export interface DayContent {
    id: string;
    title: string;
    date: string; // YYYY-MM-DD
    unlockDate: string; // ISO String
    description: string;
    quote: string;
    image: string; // Path to image (put in /public/images)
}

export const storyContent: DayContent[] = [
    {
        id: "propose",
        title: "Propose Day",
        date: "2026-02-08",
        unlockDate: "2026-02-08T00:00:00+05:30",
        description: "The beginning of forever...",
        quote: "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.",
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&q=80",
    },
    {
        id: "chocolate",
        title: "Chocolate Day",
        date: "2026-02-09",
        unlockDate: "2026-02-09T00:00:00+05:30",
        description: "Sweetness that rivals yours...",
        quote: "All you need is love. But a little chocolate now and then doesn't hurt.",
        image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=800&q=80",
    },
    {
        id: "teddy",
        title: "Teddy Day",
        date: "2026-02-10",
        unlockDate: "2026-02-10T00:00:00+05:30",
        description: "A soft hug when I'm not there...",
        quote: "Bears sleep by day. At night they stay awake to chase away bad dreams.",
        image: "/teddy.jpg",
    },
    {
        id: "promise",
        title: "Promise Day",
        date: "2026-02-11",
        unlockDate: "2026-02-11T00:00:00+05:30",
        description: "My vows to you...",
        quote: "I promise to love you forever, every single day of forever.",
        image: "/promise.jpg",
    },
    {
        id: "hug",
        title: "Hug Day",
        date: "2026-02-12",
        unlockDate: "2026-02-12T00:00:00+05:30",
        description: "Wrapping you in my love...",
        quote: "A hug is a handshake from the heart.",
        image: "/hug.jpg",
    },
    {
        id: "kiss",
        title: "Kiss Day",
        date: "2026-02-13",
        unlockDate: "2026-02-13T00:00:00+05:30",
        description: "A seal of my affection...",
        quote: "A kiss is a lovely trick designed by nature to stop speech when words become superfluous.",
        image: "/kiss.jpg",
    },
    {
        id: "valentine",
        title: "Valentine's Day",
        date: "2026-02-14",
        unlockDate: "2026-02-14T00:00:00+05:30",
        description: "My heart, my soul, my everything.",
        quote: "I love you not only for what you are, but for what I am when I am with you.",
        image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80",
    },
];
