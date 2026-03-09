import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import humsihaLogo from "../assets/humsiha.jpeg";
import nuggetsLogo from "../assets/logo.png";

gsap.registerPlugin(ScrollTrigger);

const clients = [
    {
        name: "Humsiha",
        industry: "E-Commerce Website",
        logo: humsihaLogo,
    },
    {
        name: "Nuggets",
        industry: "Technology Product",
        logo: nuggetsLogo,
    },
];

export default function Clients() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".client-card", {
                y: 50,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.2,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="clients"
            className="bg-[#0A0A14] section-pad"
        >
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-px w-12 bg-[#7B61FF]" />
                    <span className="text-mono text-xs text-[#7B61FF] tracking-widest uppercase">
                        Clients
                    </span>
                </div>

                <h2 className="font-heading font-bold text-4xl md:text-5xl text-[#F0EFF4] mb-16 leading-tight">
                    Brands that trust<br />
                    <span className="text-drama text-5xl md:text-6xl plasma-glow">
                        our engineering.
                    </span>
                </h2>

                {/* Client Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {clients.map((client) => (
                        <div
                            key={client.name}
                            className="client-card bg-[#0D0D1E] border border-[#7B61FF]/15 rounded-[2.5rem] p-10 flex flex-col items-center justify-center gap-6 hover:border-[#7B61FF]/40 transition-all duration-500"
                        >
                            <img
                                src={client.logo}
                                alt={client.name}
                                className="h-20 object-contain"
                            />

                            <div className="text-center">
                                <h3 className="font-heading text-2xl text-white">
                                    {client.name}
                                </h3>

                                <p className="text-white/50 text-sm mt-1">
                                    {client.industry}
                                </p>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}