// import { useEffect, useRef, useState } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// // ── Card 1: Diagnostic Shuffler (Smarter Tech) ───────────────────
// function DiagnosticShuffler() {
//     const items = [
//         { label: 'AI-Driven Systems', value: '94.2%', tag: 'accuracy' },
//         { label: 'Intelligent Automation', value: '3.8×', tag: 'efficiency' },
//         { label: 'Predictive Analytics', value: '12ms', tag: 'latency' },
//     ];
//     const [stack, setStack] = useState(items);

//     useEffect(() => {
//         const interval = setInterval(() => {
//             setStack(prev => {
//                 const next = [...prev];
//                 next.unshift(next.pop());
//                 return next;
//             });
//         }, 3000);
//         return () => clearInterval(interval);
//     }, []);

//     return (
//         <div className="bg-[#12121A] border border-[#7B61FF]/20 rounded-[2.5rem] p-8 flex flex-col gap-6 h-full transition-all duration-500 hover:border-[#7B61FF]/40 group hover:shadow-2xl hover:shadow-[#7B61FF]/10">
//             <div className="flex items-center justify-between">
//                 <h3 className="font-sora font-bold text-xl text-[#F0EFF4]">Smarter Systems</h3>
//                 <span className="text-mono text-[10px] text-[#7B61FF] bg-[#7B61FF]/10 px-3 py-1 rounded-full border border-[#7B61FF]/20">AI CORE v2.0</span>
//             </div>
//             <p className="font-sora text-sm text-[#F0EFF4]/50 leading-relaxed">Neural architectures that evolve with your data, providing sub-millisecond precision.</p>

//             <div className="relative h-48 mt-4">
//                 {stack.map((item, i) => (
//                     <div
//                         key={item.label}
//                         className="shuffler-card absolute inset-x-0 bg-[#1A1A24] border border-white/10 rounded-2xl px-6 py-5 flex items-center justify-between shadow-xl"
//                         style={{
//                             top: `${i * 16}px`,
//                             zIndex: stack.length - i,
//                             opacity: i === 0 ? 1 : i === 1 ? 0.6 : 0.3,
//                             transform: `scale(${1 - i * 0.05}) translateY(${i * 6}px)`,
//                             transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
//                         }}
//                     >
//                         <div>
//                             <p className="font-sora font-semibold text-sm text-[#F0EFF4] group-hover:text-white transition-colors">{item.label}</p>
//                             <p className="text-mono text-[10px] text-[#7B61FF] uppercase mt-1 tracking-widest font-bold">{item.tag}</p>
//                         </div>
//                         <p className="font-sora font-bold text-2xl text-[#F0EFF4] plasma-glow">{item.value}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// // ── Card 2: Telemetry Typewriter (Faster Tech) ───────────────────
// function TelemetryTypewriter() {
//     const messages = [
//         '> Deploy pipeline initiated...',
//         '> Build time: 1.2s ✓',
//         '> Edge nodes: 48 active ✓',
//         '> Cache hit ratio: 99.4% ✓',
//         '> Response time: 8ms ✓',
//         '> Zero downtime deploy complete.',
//         '> Scaling to 1000 req/s...',
//         '> Auto-healing triggered ✓',
//     ];

//     const [lines, setLines] = useState(['']);
//     const [msgIdx, setMsgIdx] = useState(0);
//     const [charIdx, setCharIdx] = useState(0);
//     const feedRef = useRef(null);

//     useEffect(() => {
//         const currentMsg = messages[msgIdx % messages.length];
//         if (charIdx < currentMsg.length) {
//             const t = setTimeout(() => {
//                 setLines(prev => {
//                     const next = [...prev];
//                     next[next.length - 1] = currentMsg.slice(0, charIdx + 1);
//                     return next;
//                 });
//                 setCharIdx(c => c + 1);
//             }, 40);
//             return () => clearTimeout(t);
//         } else {
//             const t = setTimeout(() => {
//                 setLines(prev => [...prev.slice(-6), '']);
//                 setMsgIdx(m => m + 1);
//                 setCharIdx(0);
//             }, 1200);
//             return () => clearTimeout(t);
//         }
//     }, [charIdx, msgIdx, messages]);

//     useEffect(() => {
//         if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight;
//     }, [lines]);

//     return (
//         <div className="bg-[#12121A] border border-[#7B61FF]/20 rounded-[2.5rem] p-8 flex flex-col gap-6 h-full transition-all duration-500 hover:border-[#7B61FF]/40 hover:shadow-2xl hover:shadow-[#7B61FF]/10">
//             <div className="flex items-center justify-between">
//                 <h3 className="font-sora font-bold text-xl text-[#F0EFF4]">Faster Delivery</h3>
//                 <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20">
//                     <span className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot" />
//                     <span className="text-mono text-[9px] text-green-500 uppercase tracking-widest font-bold">Latency Live</span>
//                 </div>
//             </div>
//             <p className="font-sora text-sm text-[#F0EFF4]/50 leading-relaxed">Proprietary edge networking that bypasses public congestion for record speeds.</p>

//             <div
//                 ref={feedRef}
//                 className="bg-[#05050A] border border-white/5 rounded-2xl p-5 h-48 overflow-hidden font-mono text-[11px] leading-relaxed relative group"
//             >
//                 <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-[#05050A] to-transparent z-10 opacity-50" />
//                 <div className="space-y-1.5 relative z-0">
//                     {lines.map((line, i) => (
//                         <div key={i} className="flex">
//                             <span className={line.includes('✓') ? 'text-green-400' : 'text-[#F0EFF4]/70'}>
//                                 {line}
//                             </span>
//                             {i === lines.length - 1 && (
//                                 <span className="cursor-blink ml-1">_</span>
//                             )}
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// }

// // ── Card 3: Protocol Scheduler (Stronger Tech) ────────────
// function CursorScheduler() {
//     const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
//     const [active, setActive] = useState(new Set());
//     const [cursorDay, setCursorDay] = useState(null);
//     const [clicking, setClicking] = useState(false);
//     const [saved, setSaved] = useState(false);

//     useEffect(() => {
//         const sequence = [1, 3, 4, 5]; // Mon, Wed, Thu, Fri
//         let step = 0;

//         const runStep = () => {
//             if (step < sequence.length) {
//                 const day = sequence[step];
//                 setCursorDay(day);
//                 setTimeout(() => {
//                     setClicking(true);
//                     setTimeout(() => {
//                         setClicking(false);
//                         setActive(prev => new Set([...prev, day]));
//                         step++;
//                         setTimeout(runStep, 700);
//                     }, 200);
//                 }, 500);
//             } else {
//                 setSaved(true);
//                 setTimeout(() => {
//                     setActive(new Set());
//                     setSaved(false);
//                     setCursorDay(null);
//                     step = 0;
//                     setTimeout(runStep, 1500);
//                 }, 2000);
//             }
//         };

//         const t = setTimeout(runStep, 1000);
//         return () => clearTimeout(t);
//     }, []);

//     return (
//         <div className="bg-[#12121A] border border-[#7B61FF]/20 rounded-[2.5rem] p-8 flex flex-col gap-6 h-full transition-all duration-500 hover:border-[#7B61FF]/40 hover:shadow-2xl hover:shadow-[#7B61FF]/10">
//             <div className="flex items-center justify-between">
//                 <h3 className="font-sora font-bold text-xl text-[#F0EFF4]">Stronger Reliability</h3>
//                 <span className="text-mono text-[10px] text-[#7B61FF] bg-[#7B61FF]/10 px-3 py-1 rounded-full border border-[#7B61FF]/20 font-bold uppercase">99.99% SLA</span>
//             </div>
//             <p className="font-sora text-sm text-[#F0EFF4]/50 leading-relaxed">Immutable infrastructure and self-healing nodes that never sleep.</p>

//             <div className="bg-[#1A1A24] border border-white/10 rounded-2xl p-6">
//                 <div className="grid grid-cols-7 gap-2 mb-6">
//                     {days.map((d, i) => (
//                         <div key={i} className="flex flex-col items-center gap-2">
//                             <span className="font-sora text-[9px] text-[#F0EFF4]/40 font-bold uppercase tracking-tighter">{d}</span>
//                             <div
//                                 className={`w-full aspect-square rounded-lg flex items-center justify-center transition-all duration-300 ${active.has(i)
//                                     ? 'bg-[#7B61FF] text-white scale-110 shadow-lg shadow-[#7B61FF]/40'
//                                     : cursorDay === i
//                                         ? `bg-[#7B61FF]/30 ${clicking ? 'scale-90' : 'scale-100'}`
//                                         : 'bg-white/5 border border-white/5'
//                                     }`}
//                             >
//                                 {active.has(i) && (
//                                     <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
//                                         <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
//                                     </svg>
//                                 )}
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//                 <div
//                     className={`w-full py-3 rounded-xl font-sora font-bold text-[11px] uppercase tracking-widest text-center transition-all duration-500 flex items-center justify-center gap-2 ${saved
//                         ? 'bg-green-500/20 text-green-400 border border-green-500/30'
//                         : 'bg-[#7B61FF]/10 text-[#7B61FF] border border-[#7B61FF]/20'
//                         }`}
//                 >
//                     {saved && <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />}
//                     {saved ? 'System Optimized' : 'Auto-Optimizing...'}
//                 </div>
//             </div>
//         </div>
//     );
// }

// // ── Main Features Section ─────────────────────────────────────────
// export default function Features() {
//     const sectionRef = useRef(null);

//     useEffect(() => {
//         gsap.registerPlugin(ScrollTrigger);
//         const ctx = gsap.context(() => {
//             gsap.from('.feature-card-wrap', {
//                 y: 60,
//                 opacity: 0,
//                 duration: 1.2,
//                 ease: 'power4.out',
//                 stagger: 0.2,
//                 scrollTrigger: {
//                     trigger: sectionRef.current,
//                     start: 'top 75%',
//                 },
//             });
//         }, sectionRef);
//         return () => ctx.revert();
//     }, []);

//     return (
//         <section ref={sectionRef} id="process" className="bg-[#0A0A14] section-pad relative overflow-hidden">
//             {/* Background Accent */}
//             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#7B61FF]/5 rounded-full blur-[120px] pointer-events-none" />

//             <div className="max-w-6xl mx-auto relative z-10">
//                 {/* Header */}
//                 <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20">
//                     <div className="max-w-2xl">
//                         <div className="flex items-center gap-3 mb-6">
//                             <div className="h-[2px] w-12 bg-gradient-to-r from-[#7B61FF] to-transparent" />
//                             <span className="text-mono text-xs text-[#7B61FF] tracking-[0.2em] uppercase font-bold">Technological Edge</span>
//                         </div>
//                         <h2 className="font-sora font-extrabold text-5xl md:text-6xl text-[#F0EFF4] leading-[1.1] tracking-tight">
//                             Engineered for <br />
//                             <span className="text-drama italic text-6xl md:text-7xl plasma-glow">maximum impact.</span>
//                         </h2>
//                     </div>
//                     <p className="font-sora text-[#F0EFF4]/40 text-lg max-w-sm leading-relaxed border-l border-[#7B61FF]/20 pl-6">
//                         We don't just build software. We architect high-velocity systems for the next generation of scale.
//                     </p>
//                 </div>

//                 {/* Cards Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                     <div className="feature-card-wrap h-full"><DiagnosticShuffler /></div>
//                     <div className="feature-card-wrap h-full"><TelemetryTypewriter /></div>
//                     <div className="feature-card-wrap h-full"><CursorScheduler /></div>
//                 </div>

//                 {/* Bottom Stats / About Hybrid */}
//                 <div className="feature-card-wrap mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
//                     {[
//                         { label: 'Founded', val: '2024' },
//                         { label: 'Accuracy', val: '99.9%' },
//                         { label: 'Uptime', val: '24/7' },
//                         { label: 'Support', val: 'Elite' },
//                     ].map((s, i) => (
//                         <div key={i} className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 flex flex-col gap-1 hover:bg-white/[0.04] transition-colors">
//                             <span className="text-mono text-[10px] text-[#7B61FF] uppercase tracking-widest font-bold">{s.label}</span>
//                             <span className="font-sora font-extrabold text-2xl text-[#F0EFF4]">{s.val}</span>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function About() {
    const sectionRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            gsap.from(".about-animate", {
                y: 70,
                opacity: 0,
                duration: 1.2,
                ease: "power4.out",
                stagger: 0.18,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="about"
            className="bg-[#0A0A14] section-pad relative overflow-hidden"
        >
            {/* Background Accent Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#7B61FF]/5 rounded-full blur-[140px] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">

                {/* Header */}
                <div className="about-animate mb-20 max-w-3xl">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-[2px] w-12 bg-gradient-to-r from-[#7B61FF] to-transparent" />
                        <span className="text-mono text-xs text-[#7B61FF] tracking-[0.2em] uppercase font-bold">
                            About Navaya Tech
                        </span>
                    </div>

                    <h2 className="font-sora font-extrabold text-5xl md:text-6xl text-[#F0EFF4] leading-[1.1] tracking-tight">
                        Building technology that is <br />
                        <span className="text-drama italic text-6xl md:text-7xl plasma-glow">
                            smarter. faster. stronger.
                        </span>
                    </h2>

                    <p className="font-sora text-[#F0EFF4]/50 text-lg mt-8 leading-relaxed">
                        Navaya Tech is a Hyderabad-based technology company focused on
                        architecting high-performance digital ecosystems. We combine
                        intelligent automation, cloud-native systems, and precision
                        engineering to build platforms that scale without friction.
                    </p>
                </div>

                {/* Vision + Philosophy */}
                <div className="grid md:grid-cols-2 gap-16 mb-24">
                    <div className="about-animate">
                        <h3 className="font-sora font-bold text-2xl text-[#F0EFF4] mb-6">
                            Our Vision
                        </h3>
                        <p className="font-sora text-[#F0EFF4]/60 leading-relaxed">
                            To redefine how modern software systems are designed —
                            transforming complexity into velocity and performance into
                            competitive advantage.
                        </p>
                    </div>

                    <div className="about-animate">
                        <h3 className="font-sora font-bold text-2xl text-[#F0EFF4] mb-6">
                            Our Approach
                        </h3>
                        <p className="font-sora text-[#F0EFF4]/60 leading-relaxed">
                            We engineer with clarity. Every system we design is optimized
                            for resilience, scalability, and intelligent adaptability.
                            From startups to enterprise environments, our architecture
                            decisions are performance-first.
                        </p>
                    </div>
                </div>

                {/* Core Pillars */}
                <div className="about-animate mb-24">
                    <h3 className="font-sora font-bold text-3xl text-[#F0EFF4] mb-12">
                        Core Principles
                    </h3>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Smarter",
                                desc: "AI-driven systems that evolve with data and automate intelligently.",
                            },
                            {
                                title: "Faster",
                                desc: "Edge-optimized deployments and streamlined development cycles.",
                            },
                            {
                                title: "Stronger",
                                desc: "Immutable infrastructure with 24/7 reliability and fault tolerance.",
                            },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="bg-[#12121A] border border-[#7B61FF]/20 rounded-[2.5rem] p-8 transition-all duration-500 hover:border-[#7B61FF]/40 hover:shadow-2xl hover:shadow-[#7B61FF]/10"
                            >
                                <h4 className="font-sora font-bold text-xl text-[#F0EFF4] mb-4">
                                    {item.title}
                                </h4>
                                <p className="font-sora text-[#F0EFF4]/60 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Company Stats */}
                <div className="about-animate grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { label: "Founded", val: "2024" },
                        { label: "Location", val: "Hyderabad" },
                        { label: "Uptime", val: "99.99%" },
                        { label: "Support", val: "24/7" },
                    ].map((s, i) => (
                        <div
                            key={i}
                            className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 flex flex-col gap-1 hover:bg-white/[0.04] transition-colors"
                        >
                            <span className="text-mono text-[10px] text-[#7B61FF] uppercase tracking-widest font-bold">
                                {s.label}
                            </span>
                            <span className="font-sora font-extrabold text-2xl text-[#F0EFF4]">
                                {s.val}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Closing Statement */}
                <div className="about-animate mt-24 max-w-3xl">
                    <p className="text-drama italic text-5xl md:text-6xl plasma-glow leading-tight">
                        We don’t ship software.
                        We engineer systems that outperform.
                    </p>
                </div>

            </div>
        </section>
    );
}