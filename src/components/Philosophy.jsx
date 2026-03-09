import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
    const sectionRef = useRef(null);
    const textRef = useRef(null);
    const imgRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax on texture
            gsap.to(imgRef.current, {
                yPercent: 20,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            });

            // Word-by-word reveal
            const words = textRef.current?.querySelectorAll('.word');
            if (words?.length) {
                gsap.set(words, { opacity: 0, y: 30 });
                gsap.to(words, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    stagger: 0.05,
                    scrollTrigger: {
                        trigger: textRef.current,
                        start: 'top 80%',
                    },
                });
            }
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const wrapWords = (text, className = '') =>
        text.split(' ').map((w, i) => (
            <span key={i} className={`word inline-block mr-[0.25em] ${className}`}>
                {w}
            </span>
        ));

    return (
        <section
            ref={sectionRef}
            id="about"
            className="relative overflow-hidden bg-[#0A0A14] section-pad"
        >
            {/* Parallax texture */}
            <div ref={imgRef} className="absolute inset-0 scale-110">
                <img
                    src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=70&fit=crop"
                    alt=""
                    className="w-full h-full object-cover opacity-[0.06]"
                />
            </div>

            {/* Plasma grid lines */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: 'linear-gradient(#7B61FF 1px, transparent 1px), linear-gradient(90deg, #7B61FF 1px, transparent 1px)',
                    backgroundSize: '80px 80px',
                }}
            />

            <div ref={textRef} className="relative z-10 max-w-5xl mx-auto">
                {/* Label */}
                <div className="flex items-center gap-3 mb-12">
                    <div className="h-px w-12 bg-[#7B61FF]" />
                    <span className="text-mono text-xs text-[#7B61FF] tracking-widest uppercase">Our Philosophy</span>
                </div>

                {/* Contrast statement 1 */}
                <p className="font-sora text-lg md:text-xl text-[#F0EFF4]/40 mb-6 leading-relaxed">
                    {wrapWords('Most tech companies focus on:')}
                    <span className="word inline-block mr-[0.25em] text-[#F0EFF4]/60 italic">shipping features fast,</span>
                    {wrapWords('chasing trends, and scaling without substance.')}
                </p>

                {/* Contrast statement 2 */}
                <p className="font-sora text-3xl md:text-5xl lg:text-6xl text-[#F0EFF4] font-bold leading-tight mb-6">
                    {wrapWords('We focus on:')}
                </p>
                <p className="text-drama text-5xl md:text-7xl lg:text-8xl leading-tight mb-12">
                    {wrapWords('"', 'text-[#F0EFF4]/30')}
                    <span className="word inline-block mr-[0.25em] plasma-glow">Precision</span>
                    {wrapWords('— every system', 'text-[#F0EFF4]')}
                    {wrapWords('engineered to endure."', 'text-[#F0EFF4]/50')}
                </p>

                {/* Stats row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-[#F0EFF4]/10">
                    {[
                        { stat: '10+', label: 'Projects Delivered' },
                        { stat: '99.9%', label: 'Uptime Guaranteed' },
                        { stat: '3×', label: 'Faster Deployment' },
                        { stat: '100%', label: 'Client Satisfaction' },
                    ].map(({ stat, label }) => (
                        <div key={label}>
                            <p className="font-sora font-bold text-4xl md:text-5xl gradient-plasma mb-1">{stat}</p>
                            <p className="font-sora text-sm text-[#F0EFF4]/50">{label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
