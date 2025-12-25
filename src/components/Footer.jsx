"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { FaTwitter, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa";

export default function Footer() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(containerRef.current.children, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 95%",
                    toggleActions: "play none none reverse",
                },
                y: 20,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: "power2.out",
                immediateRender: false
            });
        }, containerRef);

        const timeout = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 300);

        return () => {
            ctx.revert();
            clearTimeout(timeout);
        };
    }, []);

    return (
        <footer className="relative bg-black border-t border-white/5 overflow-hidden">
            {/* Gradient Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

            <div ref={containerRef} className="container mx-auto px-8 md:px-16 lg:px-32 py-20">
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <h3 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                            Lumina
                        </h3>
                        <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
                            Redefining audio excellence with cutting-edge technology and timeless design. Experience sound like never before.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { icon: <FaTwitter />, label: "Twitter" },
                                { icon: <FaInstagram />, label: "Instagram" },
                                { icon: <FaYoutube />, label: "YouTube" },
                                { icon: <FaLinkedin />, label: "LinkedIn" }
                            ].map((social, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    aria-label={social.label}
                                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-indigo-600/20 hover:border-indigo-500/50 transition-all duration-300"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Products */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Products</h4>
                        <ul className="space-y-3">
                            {["X1 Series", "Pro Edition", "Accessories", "Gift Cards"].map((item, i) => (
                                <li key={i}>
                                    <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Support</h4>
                        <ul className="space-y-3">
                            {["Help Center", "Warranty", "Contact Us", "Returns"].map((item, i) => (
                                <li key={i}>
                                    <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © All rights reserved. | Created by - <a href="https://www.amolsonawane.pro/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-medium">Amol Sonawane</a>
                    </p>
                    <div className="flex gap-6 text-sm">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors">Cookies</a>
                    </div>
                </div>
            </div>

            {/* Decorative Bottom Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
        </footer>
    );
}
