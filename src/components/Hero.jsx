"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";

export default function Hero() {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            tl.from(imageRef.current, {
                scale: 1.2,
                opacity: 0,
                duration: 2,
            })
                .from(textRef.current.children, {
                    y: 50,
                    opacity: 0,
                    stagger: 0.2,
                    duration: 1.5,
                }, "-=1.5");
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full h-screen flex items-center justify-center overflow-hidden px-4 md:px-8">
            {/* Background Ambience */}
            <div className="absolute inset-0 z-0 select-none pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black z-10" />
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px]" />
            </div>

            <div className="container mx-auto max-w-7xl z-10 grid md:grid-cols-2 gap-16 items-center">
                <div ref={textRef} className="order-2 md:order-1 flex flex-col items-start md:pl-8">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-500">
                        Lumina
                        <br />
                        X1 Series
                    </h1>
                    <p className="text-lg md:text-xl lg:text-2xl text-gray-400 mb-8 max-w-md font-light leading-relaxed">
                        Silence the noise. Amplify the emotion. <br />
                        The future of sound is here.
                    </p>
                    <div className="flex gap-4 flex-wrap">
                        <button className="px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-all transform hover:scale-105 active:scale-95 shadow-lg">
                            Pre-order Now
                        </button>
                        <button className="px-8 py-4 border border-white/20 text-white rounded-full font-medium hover:bg-white/10 transition-all backdrop-blur-sm">
                            Watch Film
                        </button>
                    </div>
                </div>

                <div className="order-1 md:order-2 flex justify-center items-center relative">
                    <div ref={imageRef} className="relative w-[280px] h-[280px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] [mask-image:radial-gradient(circle,black_70%,transparent_100%)]">
                        <Image
                            src="/images/hero_headphones.png"
                            alt="Lumina Headphones"
                            fill
                            className="object-contain scale-110 mix-blend-screen md:mix-blend-normal"
                            style={{ filter: 'brightness(1.1) contrast(1.1) saturate(1.1)' }}
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
