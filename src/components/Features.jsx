"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { FaBluetoothB, FaBatteryFull, FaMicrophoneAlt, FaGlobeAmericas } from "react-icons/fa";

const features = [
    {
        icon: <FaBluetoothB />,
        title: "Seamless Connection",
        desc: "Bluetooth 5.3 ensuring instant pairing and zero dropouts up to 50ft.",
        color: "blue"
    },
    {
        icon: <FaBatteryFull />,
        title: "All-Day Battery",
        desc: "Up to 50 hours of listening time with a quick 5-minute charge giving 4 hours.",
        color: "green"
    },
    {
        icon: <FaMicrophoneAlt />,
        title: "Crystal Clear Calls",
        desc: "Bi-directional microphones isolate your voice from background noise.",
        color: "purple"
    },
    {
        icon: <FaGlobeAmericas />,
        title: "Adaptive Sound",
        desc: "Automatically adjusts EQ based on your environment's acoustic signature.",
        color: "orange"
    }
];

const colorMap = {
    blue: "group-hover:text-blue-400 group-hover:shadow-blue-500/50",
    green: "group-hover:text-green-400 group-hover:shadow-green-500/50",
    purple: "group-hover:text-purple-400 group-hover:shadow-purple-500/50",
    orange: "group-hover:text-orange-400 group-hover:shadow-orange-500/50"
};

export default function Features() {
    const containerRef = useRef(null);
    const cardsRef = useRef([]);
    const headingRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Heading animation
            if (headingRef.current) {
                gsap.from(headingRef.current.children, {
                    scrollTrigger: {
                        trigger: headingRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse",
                    },
                    y: 30,
                    opacity: 0,
                    stagger: 0.1,
                    duration: 0.8,
                    ease: "power2.out",
                    immediateRender: false
                });
            }

            // Cards animation
            const cards = cardsRef.current.filter(Boolean);
            if (cards.length > 0) {
                gsap.from(cards, {
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 80%",
                        toggleActions: "play none none reverse",
                    },
                    y: 40,
                    opacity: 0,
                    stagger: 0.05,
                    duration: 0.8,
                    ease: "power2.out",
                    immediateRender: false
                });
            }
        }, containerRef);

        // Force a refresh after a short delay to account for layout shifts
        const timeout = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);

        return () => {
            ctx.revert();
            clearTimeout(timeout);
        };
    }, []);

    return (
        <section ref={containerRef} className="relative py-32 overflow-hidden bg-black">
            {/* Decorative Elements */}
            <div className="absolute top-1/2 left-0 w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px]" />
            <div className="absolute top-1/4 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px]" />

            <div className="container mx-auto px-4 relative z-10">
                <div ref={headingRef} className="text-center mb-20">
                    <div className="inline-block mb-4 px-6 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20">
                        <span className="text-indigo-400 font-semibold text-sm tracking-widest uppercase">Premium Features</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 text-white">
                        Features that Matter
                    </h2>
                    <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                        Designed for the audiophile in you, packed with technology that disappears into pure, immersive sound.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((item, i) => (
                        <div
                            key={i}
                            ref={(el) => (cardsRef.current[i] = el)}
                            className="group relative p-8 bg-zinc-900/40 rounded-[2.5rem] border border-white/5 hover:border-indigo-500/30 hover:bg-zinc-900/60 transition-all duration-700 backdrop-blur-xl"
                        >
                            {/* Glow Effect on Hover */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 bg-indigo-600/5 rounded-[2.5rem] blur-2xl -z-10" />

                            {/* Inner Border Glow */}
                            <div className="absolute inset-0 rounded-[2.5rem] border border-white/0 group-hover:border-indigo-500/20 transition-all duration-700 pointer-events-none" />

                            {/* Icon Container */}
                            <div className={`relative w-16 h-16 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-3xl mb-8 transform group-hover:scale-110 group-hover:-translate-y-2 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20 transition-all duration-500 ${colorMap[item.color]}`}>
                                {item.icon}
                            </div>

                            <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-indigo-300 transition-colors duration-300">
                                {item.title}
                            </h3>

                            <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
