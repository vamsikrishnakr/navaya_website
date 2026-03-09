import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import heroVideo from "../assets/background.mp4";
export default function Hero() {
    const h1Ref = useRef(null);
    const h2Ref = useRef(null);
    const subRef = useRef(null);
    const ctaRef = useRef(null);
    const badgeRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set([badgeRef.current, h1Ref.current, h2Ref.current, subRef.current, ctaRef.current], {
                opacity: 0, y: 20,
            });
            gsap.to([badgeRef.current, h1Ref.current, h2Ref.current, subRef.current, ctaRef.current], {
                opacity: 1,
                y: 0,
                duration: 1.1,
                ease: 'power3.out',
                stagger: 0.12,
                delay: 0.3,
            });
        });
        return () => ctx.revert();
    }, []);

    return (
        <section
            id="hero"
            className="relative w-full h-[100dvh] flex flex-col justify-end pt-24 md:pt-28 pb-16 md:pb-24 px-6 md:px-16 overflow-hidden"
        >
            {/* Background image */}
            <div className="absolute inset-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover object-center"
                >
                    <source src={heroVideo} type="video/mp4" />
                </video>l̥
                {/* Gradient overlay: deep void bottom, transparent top */}
                {/* <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A14] via-[#0A0A14]/75 to-[#0A0A14]/20" />*/}
                {/* Plasma vignette */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#7B61FF]/10 via-transparent to-transparent" />
            </div>

            {/* Content — bottom-left */}
            <div className="relative z-10 max-w-4xl pt-40 md:pt-52 lg:pt-64">                {/* Badge */}
                <div ref={badgeRef} className="flex items-center gap-2 mb-6">
                    <span className="w-2 h-12 rounded-full bg-[#7B61FF] pulse-dot" />
                    <span className="text-mono text-xs text-[#7B61FF] tracking-widest uppercase">
                        Est. 2024 · Hyderabad, India
                    </span>
                </div>

                {/* Headline */}

                <div className="overflow-hidden mb-2">
                    <p
                        ref={h1Ref}
                        className="font-sora font-extrabold text-8xl md:text-7xl lg:text-8xl text-[#F0EFF4] leading-none tracking-tight"
                    >
                        Technology beyond
                    </p>
                </div>
                <div className="overflow-hidden mb-8">
                    <p
                        ref={h2Ref}
                        className="text-drama text-6xl md:text-9xl lg:text-[6rem] leading-none plasma-glow"
                    >
                        Limits.
                    </p>
                </div>

                {/* Subline */}
                <p
                    ref={subRef}
                    className="font-sora text-base md:text-lg text-[#F0EFF4]/60 max-w-lg mb-10 leading-relaxed"
                >
                    Navaya Tech  - Build Smarter ,Faster and Stronger Tech.
                </p>

                {/* CTA row */}
                <div ref={ctaRef} className="flex flex-wrap gap-4">
                    <button
                        onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                        className="btn-magnetic flex items-center gap-2 bg-[#7B61FF] text-white font-sora font-semibold px-8 py-4 rounded-full text-base"
                    >
                        <span className="btn-slide rounded-full" />
                        <span className="relative z-10">View Our Work</span>
                        <ArrowRight size={16} className="relative z-10" />
                    </button>
                    <button
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="btn-magnetic flex items-center gap-2 border border-[#F0EFF4]/20 text-[#F0EFF4] font-sora font-medium px-8 py-4 rounded-full text-base hover:border-[#7B61FF]/50 transition-colors"
                    >
                        <span className="btn-slide rounded-full" style={{ background: 'rgba(123,97,255,0.1)' }} />
                        <span className="relative z-10">Get a Quotation</span>
                    </button>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 right-8 md:right-16 flex flex-col items-center gap-2 opacity-40">
                <div className="w-px h-16 bg-gradient-to-b from-transparent to-[#7B61FF]" />
                <span className="text-mono text-[10px] tracking-widest uppercase text-[#F0EFF4] rotate-90 origin-center translate-x-8">Scroll</span>
            </div>
        </section>
    );
}
