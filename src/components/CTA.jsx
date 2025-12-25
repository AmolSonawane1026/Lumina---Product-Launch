"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { FaShieldAlt, FaShippingFast, FaHeadset } from "react-icons/fa";

export default function CTA() {
    const containerRef = useRef(null);
    const contentRef = useRef(null);
    const buttonRef = useRef(null);
    const orbRef1 = useRef(null);
    const orbRef2 = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Content stagger reveal
            if (contentRef.current) {
                gsap.from(contentRef.current.children, {
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 70%",
                        toggleActions: "play none none reverse",
                    },
                    y: 60,
                    opacity: 0,
                    stagger: 0.1,
                    duration: 1,
                    ease: "power3.out",
                    immediateRender: false
                });
            }

            // Parallax background elements
            gsap.to(orbRef1.current, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.2,
                },
                y: -100,
                x: 50,
            });

            gsap.to(orbRef2.current, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.5,
                },
                y: 100,
                x: -50,
            });

            // Pulse effect for the premium button
            if (buttonRef.current) {
                gsap.to(buttonRef.current, {
                    boxShadow: "0 0 40px rgba(99, 102, 241, 0.4)",
                    scale: 1.02,
                    duration: 1.5,
                    repeat: -1,
                    yoyo: true,
                    ease: "power1.inOut"
                });
            }
        }, containerRef);

        const timeout = setTimeout(() => ScrollTrigger.refresh(), 400);
        return () => {
            ctx.revert();
            clearTimeout(timeout);
        };
    }, []);

    return (
        <section ref={containerRef} className="relative py-32 bg-black overflow-hidden flex items-center justify-center">
            {/* Dynamic Parallax Background Orbs */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div ref={orbRef1} className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] opacity-60" />
                <div ref={orbRef2} className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[140px] opacity-40" />

                {/* Micro-particle Grid */}
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                        backgroundSize: '80px 80px'
                    }}
                />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-5xl mx-auto">
                    {/* Main Glassmorphism Card */}
                    <div className="relative group p-10 md:p-20 rounded-[3rem] overflow-hidden border border-white/5 bg-zinc-900/40 backdrop-blur-[60px] text-center shadow-[0_0_80px_rgba(0,0,0,0.8)]">

                        {/* Decorative Top Beam */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

                        <div ref={contentRef} className="relative z-20">
                            {/* Premium Badge */}
                            <div className="inline-flex items-center gap-3 mb-8 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                                <span className="flex h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,1)] animate-pulse" />
                                <span className="text-white font-bold text-[9px] tracking-[0.3em] uppercase opacity-70">Limited Production Run</span>
                            </div>

                            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter text-white leading-none">
                                <span className="block mb-1">Ready to</span>
                                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-purple-400">Listen?</span>
                            </h2>

                            <p className="text-lg md:text-xl text-neutral-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                                Join the elite circle of audiophiles. The X1 Series isn't just a headphone; it's a sensory evolution.
                            </p>

                            {/* Price & Action Section */}
                            <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-16">
                                <div className="text-center md:text-left flex items-center gap-5">
                                    <div className="flex flex-col">
                                        <span className="text-7xl md:text-8xl font-black text-white leading-none">$399</span>
                                        <p className="text-indigo-400 font-bold mt-1.5 flex items-center gap-2 justify-center md:justify-start text-xs uppercase tracking-widest">
                                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
                                            Special Pre-order price
                                        </p>
                                    </div>
                                    <div className="h-16 w-px bg-white/10 hidden md:block" />
                                    <div className="flex flex-col items-start opacity-40">
                                        <span className="text-2xl font-bold line-through">$499</span>
                                        <span className="text-[10px] font-bold tracking-widest uppercase">MSRP</span>
                                    </div>
                                </div>

                                <button
                                    ref={buttonRef}
                                    className="group relative px-10 py-6 bg-white text-black rounded-2xl font-black text-xl hover:bg-neutral-100 transition-all duration-500 transform hover:scale-105 active:scale-95 shadow-[0_20px_40px_-10px_rgba(255,255,255,0.2)] overflow-hidden"
                                >
                                    <span className="relative z-10 flex items-center gap-3 uppercase tracking-tighter">
                                        Reserve Your Unit
                                        <svg className="w-6 h-6 transition-transform group-hover:translate-x-2 duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out" />
                                </button>
                            </div>

                            {/* Ultra-Modern Trust Indicators */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto border-t border-white/5 pt-10">
                                {[
                                    { icon: <FaShieldAlt />, title: "Full Protection", desc: "2-Year Concierge Warranty" },
                                    { icon: <FaShippingFast />, title: "Global Priority", desc: "Express Delivery" },
                                    { icon: <FaHeadset />, title: "Expert Support", desc: "24/7 Professional Help" }
                                ].map((item, i) => (
                                    <div key={i} className="group flex flex-col items-center">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl text-indigo-400 mb-4 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20 transition-all duration-500">
                                            {item.icon}
                                        </div>
                                        <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                                        <p className="text-neutral-500 text-[9px] font-medium tracking-wide uppercase">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
