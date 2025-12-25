"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function Immersive() {
    const sectionRef = useRef(null);
    const triggerRef = useRef(null);
    const slidesRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const texts = slidesRef.current;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: triggerRef.current,
                    start: "top top",
                    end: "+=3000",
                    scrub: 1,
                    pin: true,
                    toggleActions: "play none none reverse",
                    anticipatePin: 1
                },
            });

            // Sequence: Hide 1st, Show 2nd, Hide 2nd, Show 3rd
            tl.to(texts[0], { opacity: 0, filter: "blur(10px)", scale: 0.9, duration: 1 })
                .fromTo(texts[1],
                    { opacity: 0, filter: "blur(10px)", scale: 1.1 },
                    { opacity: 1, filter: "blur(0px)", scale: 1, duration: 1 })
                .to(texts[1], { opacity: 0, filter: "blur(10px)", scale: 0.9, duration: 1 })
                .fromTo(texts[2],
                    { opacity: 0, filter: "blur(10px)", scale: 1.1 },
                    { opacity: 1, filter: "blur(0px)", scale: 1, duration: 1 });

        }, sectionRef);

        const timeout = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);

        return () => {
            ctx.revert();
            clearTimeout(timeout);
        };
    }, []);

    return (
        <section ref={sectionRef} className="relative z-10 w-full bg-black">
            <div ref={triggerRef} className="h-screen w-full flex items-center justify-center overflow-hidden relative">

                {/* Background Gradient Orbs */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-900/40 blur-[150px] rounded-full animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-900/30 blur-[150px] rounded-full animate-pulse" />
                </div>

                <div className="relative z-20 container mx-auto text-center h-full flex flex-col justify-center items-center">
                    {[
                        "Sound that surrounds you.",
                        "Silence that defines you.",
                        "Total Immersion."
                    ].map((text, i) => (
                        <h2
                            key={i}
                            ref={el => (slidesRef.current[i] = el)}
                            className={`text-5xl md:text-8xl font-black tracking-tight absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-4 text-center bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-600
                   ${i === 0 ? 'opacity-100' : 'opacity-0'}
                 `}
                        >
                            {text}
                        </h2>
                    ))}
                </div>
            </div>
        </section>
    );
}
