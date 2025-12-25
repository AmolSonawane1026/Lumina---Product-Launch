"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

export default function Showcase() {
    const containerRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (textRef.current) {
                gsap.from(textRef.current.children, {
                    scrollTrigger: {
                        trigger: textRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse",
                    },
                    y: 30,
                    opacity: 0,
                    stagger: 0.1,
                    duration: 1,
                    ease: "power3.out",
                    immediateRender: false
                });
            }
        }, containerRef);

        const timeout = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 150);

        return () => {
            ctx.revert();
            clearTimeout(timeout);
        };
    }, []);

    return (
        <section ref={containerRef} className="py-32 bg-black relative overflow-hidden">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">

                {/* Parallax Image Wrapper */}
                <div className="relative h-[400px] w-full md:h-[600px] flex justify-center items-center overflow-hidden">
                    <div className="relative w-full h-full transform transition-all hover:scale-105 duration-1000 [mask-image:radial-gradient(circle,black_60%,transparent_100%)]">
                        <Image
                            src="/images/hero_headphones.png"
                            alt="Lumina Detail View"
                            fill
                            className="object-contain opacity-90 scale-125 mix-blend-screen md:mix-blend-normal"
                            style={{ filter: 'brightness(1.2) contrast(1.1) saturate(1.1)' }}
                        />
                    </div>
                    {/* Decorative Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-indigo-500/20 rounded-full blur-[120px] -z-10 animate-pulse" />
                </div>

                {/* Text Content */}
                <div ref={textRef} className="flex flex-col gap-8">
                    <div>
                        <span className="text-indigo-400 font-medium tracking-widest uppercase text-sm mb-2 block">Premium Materials</span>
                        <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-neutral-400">
                            Engineered for <br /> Perfection.
                        </h2>
                    </div>

                    <p className="text-xl text-neutral-400 font-light leading-relaxed max-w-lg">
                        Crafted with lightweight aerospace-grade aluminum and soft memory-foam ear cups. The X1 Series redefines comfort, allowing you to get lost in the sound for hours.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                        {[
                            { title: "ANC Pro", desc: "Active Noise Cancellation" },
                            { title: "48h Battery", desc: "All-day listening time" },
                            { title: "Zero Lag", desc: "Ultra-low latency mode" },
                            { title: "Spatial", desc: "360° immersive audio" }
                        ].map((feature, i) => (
                            <div key={i} className="border-l border-white/10 pl-4">
                                <h3 className="text-white font-semibold text-lg">{feature.title}</h3>
                                <p className="text-sm text-neutral-500">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
