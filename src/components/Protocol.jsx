import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ── SVG Animation 1: Rotating Concentric Circles ─────────────────
function ConcentricCircles() {
    return (
        <svg viewBox="0 0 200 200" className="w-full h-full" style={{ maxHeight: '160px' }}>
            <g transform="translate(100,100)">
                {[70, 52, 36, 20].map((r, i) => (
                    <circle
                        key={r}
                        cx="0" cy="0" r={r}
                        fill="none"
                        stroke="#7B61FF"
                        strokeWidth={i === 0 ? 0.5 : 1}
                        strokeDasharray={i % 2 === 0 ? '4 6' : 'none'}
                        opacity={0.15 + i * 0.15}
                        className="rotate-slow"
                        style={{ animationDuration: `${10 + i * 4}s`, animationDirection: i % 2 === 0 ? 'normal' : 'reverse' }}
                    />
                ))}
                <circle cx="0" cy="0" r="6" fill="#7B61FF" opacity="0.8" />
                <circle cx="0" cy="0" r="3" fill="#F0EFF4" />
                {/* Orbiting dot */}
                <circle cx="52" cy="0" r="4" fill="#7B61FF" className="rotate-slow" style={{ animationDuration: '6s', transformOrigin: '0 0' }} />
            </g>
        </svg>
    );
}

// ── SVG Animation 2: Laser Grid Scanner ──────────────────────────
function LaserScanner() {
    const beamRef = useRef(null);
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(beamRef.current, {
                y: 150,
                duration: 2,
                ease: 'power1.inOut',
                repeat: -1,
                yoyo: true,
            });
        });
        return () => ctx.revert();
    }, []);

    const dots = [];
    for (let row = 0; row < 6; row++) {
        for (let col = 0; col < 9; col++) {
            dots.push({ x: col * 22 + 10, y: row * 28 + 10 });
        }
    }

    return (
        <div className="relative w-full overflow-hidden" style={{ height: '160px' }}>
            <svg viewBox="0 0 210 160" className="w-full h-full">
                {dots.map((d, i) => (
                    <circle key={i} cx={d.x} cy={d.y} r="2" fill="#7B61FF" opacity="0.2" />
                ))}
                <g ref={beamRef}>
                    <line x1="0" y1="0" x2="210" y2="0" stroke="#7B61FF" strokeWidth="1.5" opacity="0.8" />
                    <line x1="0" y1="0" x2="210" y2="0" stroke="#b8adff" strokeWidth="6" opacity="0.1" />
                </g>
            </svg>
        </div>
    );
}

// ── SVG Animation 3: EKG Waveform ────────────────────────────────
function EKGWaveform() {
    return (
        <div className="w-full overflow-hidden" style={{ height: '160px' }}>
            <svg viewBox="0 0 400 160" className="w-full h-full">
                {/* Background grid */}
                {[40, 80, 120].map(y => (
                    <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#7B61FF" strokeWidth="0.3" opacity="0.2" />
                ))}
                {/* EKG path */}
                <path
                    d="M0,80 L40,80 L50,80 L60,20 L70,140 L80,60 L90,80 L120,80 L130,80 L140,20 L150,140 L160,60 L170,80 L200,80 L210,80 L220,20 L230,140 L240,60 L250,80 L280,80 L290,80 L300,20 L310,140 L320,60 L330,80 L400,80"
                    fill="none"
                    stroke="#7B61FF"
                    strokeWidth="2"
                    className="ekg-line"
                />
                {/* Glow copy */}
                <path
                    d="M0,80 L40,80 L50,80 L60,20 L70,140 L80,60 L90,80 L120,80 L130,80 L140,20 L150,140 L160,60 L170,80 L200,80 L210,80 L220,20 L230,140 L240,60 L250,80 L280,80 L290,80 L300,20 L310,140 L320,60 L330,80 L400,80"
                    fill="none"
                    stroke="#b8adff"
                    strokeWidth="6"
                    opacity="0.15"
                    className="ekg-line"
                    style={{ animationDelay: '0.15s' }}
                />
            </svg>
        </div>
    );
}

// ── Protocol Cards ────────────────────────────────────────────────
const cards = [
    {
        num: '01',
        title: 'Discover',
        desc: 'We begin with deep-dive technical archaeology — mapping your systems, constraints, and competitive landscape to uncover the highest-leverage opportunities.',
        visual: ConcentricCircles,
        bg: '#0D0D1A',
    },
    {
        num: '02',
        title: 'Engineer',
        desc: 'Every architecture decision is made with surgical intent. We design systems for resilience, speed, and maintainability — not just the demo.',
        visual: LaserScanner,
        bg: '#0A0A14',
    },
    {
        num: '03',
        title: 'Deploy',
        desc: 'Zero-downtime launches with automated health checks, rollback protocols, and real-time telemetry. Velocity without compromise.',
        visual: EKGWaveform,
        bg: '#050508',
    },
];

export default function Protocol() {
    const containerRef = useRef(null);
    const cardRefs = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            cardRefs.current.forEach((card, i) => {
                if (!card || i === 0) return;
                ScrollTrigger.create({
                    trigger: card,
                    start: 'top top+=80',
                    end: '+=1',
                    onEnter: () => {
                        // Scale down previous cards
                        for (let j = 0; j < i; j++) {
                            gsap.to(cardRefs.current[j], {
                                scale: 0.92 - j * 0.02,
                                filter: 'blur(4px)',
                                opacity: 0.5,
                                duration: 0.5,
                                ease: 'power2.inOut',
                            });
                        }
                    },
                    onLeaveBack: () => {
                        for (let j = 0; j < i; j++) {
                            gsap.to(cardRefs.current[j], {
                                scale: 1,
                                filter: 'blur(0px)',
                                opacity: 1,
                                duration: 0.5,
                                ease: 'power2.inOut',
                            });
                        }
                    },
                });
            });

            // Entrance animations
            cardRefs.current.forEach((card, i) => {
                if (!card) return;
                gsap.from(card, {
                    y: 60,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                    },
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="process-steps" className="bg-[#0A0A14] section-pad">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-px w-12 bg-[#7B61FF]" />
                    <span className="text-mono text-xs text-[#7B61FF] tracking-widest uppercase">Our Process</span>
                </div>
                <h2 className="font-sora font-bold text-4xl md:text-5xl text-[#F0EFF4] mb-16 leading-tight">
                    Three acts,<br />
                    <span className="text-drama text-5xl md:text-6xl plasma-glow">one instrument.</span>
                </h2>

                {/* Stacking cards */}
                <div className="flex flex-col gap-6">
                    {cards.map((card, i) => {
                        const Visual = card.visual;
                        return (
                            <div
                                key={card.num}
                                ref={el => cardRefs.current[i] = el}
                                className="rounded-4xl overflow-hidden border border-[#7B61FF]/15 shadow-xl"
                                style={{ background: card.bg, willChange: 'transform, opacity, filter' }}
                            >
                                <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                    <div>
                                        <p className="text-mono text-[#7B61FF] text-xs tracking-widest mb-4">{card.num}</p>
                                        <h3 className="font-sora font-bold text-3xl md:text-4xl text-[#F0EFF4] mb-4">{card.title}</h3>
                                        <p className="font-sora text-[#F0EFF4]/55 text-sm leading-relaxed">{card.desc}</p>
                                    </div>
                                    <div className="flex items-center justify-center p-4">
                                        <div className="w-full max-w-xs">
                                            <Visual />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
