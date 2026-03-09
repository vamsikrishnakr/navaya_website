// import { useEffect, useRef } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { Check, Zap, Shield, ArrowRight } from 'lucide-react';

// gsap.registerPlugin(ScrollTrigger);

// const tiers = [
//     {
//         name: 'Essential',
//         price: 'From ₹80K',
//         period: '/ project',
//         desc: 'Ideal for startups and MVPs that need to move fast without cutting corners.',
//         features: [
//             'Up to 10 screens / endpoints',
//             'React or Next.js frontend',
//             'REST API development',
//             '2-week sprint delivery',
//             '30-day post-launch support',
//         ],
//         icon: Zap,
//         highlight: false,
//     },
//     {
//         name: 'Performance',
//         price: 'From ₹2.5L',
//         period: '/ project',
//         desc: 'For growth-stage companies that need robust, scalable systems built to last.',
//         features: [
//             'Full-stack architecture',
//             'Custom design system',
//             'CI/CD pipeline setup',
//             'Performance optimization',
//             'Real-time features',
//             '60-day dedicated support',
//         ],
//         icon: Shield,
//         highlight: true,
//     },
//     {
//         name: 'Enterprise',
//         price: 'Custom',
//         period: 'quote',
//         desc: 'End-to-end technology partnership for complex, mission-critical systems.',
//         features: [
//             'Dedicated engineering squad',
//             'Infrastructure architecture',
//             'Security hardening',
//             'Compliance & audit support',
//             'SLA guarantees',
//             'Ongoing retainer available',
//         ],
//         icon: ArrowRight,
//         highlight: false,
//     },
// ];

// export default function Pricing() {
//     const sectionRef = useRef(null);

//     useEffect(() => {
//         const ctx = gsap.context(() => {
//             gsap.from('.pricing-card', {
//                 y: 60,
//                 opacity: 0,
//                 duration: 0.9,
//                 ease: 'power3.out',
//                 stagger: 0.15,
//                 scrollTrigger: {
//                     trigger: sectionRef.current,
//                     start: 'top 80%',
//                 },
//             });
//         }, sectionRef);
//         return () => ctx.revert();
//     }, []);

//     return (
//         <section ref={sectionRef} id="pricing" className="bg-[#F0EFF4] section-pad">
//             <div className="max-w-6xl mx-auto">
//                 {/* Header */}
//                 <div className="flex items-center gap-3 mb-4">
//                     <div className="h-px w-12 bg-[#7B61FF]" />
//                     <span className="text-mono text-xs text-[#7B61FF] tracking-widest uppercase">Engagement</span>
//                 </div>
//                 <h2 className="font-sora font-bold text-4xl md:text-5xl text-graphite mb-4 leading-tight">
//                     Transparent,<br />
//                     <span className="text-drama text-5xl md:text-6xl" style={{ color: '#7B61FF', fontStyle: 'italic' }}>without compromise.</span>
//                 </h2>
//                 <p className="font-sora text-graphite/50 text-sm max-w-md mb-16 leading-relaxed">
//                     Every engagement begins with a discovery call. We scope precisely, quote accurately, and deliver on time.
//                 </p>

//                 {/* Tiers */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
//                     {tiers.map((tier) => {
//                         const Icon = tier.icon;
//                         return (
//                             <div
//                                 key={tier.name}
//                                 className={`pricing-card rounded-4xl p-8 flex flex-col gap-6 transition-all duration-300 ${tier.highlight
//                                     ? 'bg-[#0A0A14] shadow-2xl shadow-[#7B61FF]/20 md:scale-105 border-2 border-[#7B61FF]/40'
//                                     : 'bg-white border border-graphite/10 hover:shadow-lg'
//                                     }`}
//                             >
//                                 {/* Tier tag */}
//                                 <div className="flex items-center justify-between">
//                                     <span className={`font-sora font-bold text-xs uppercase tracking-widest ${tier.highlight ? 'text-[#7B61FF]' : 'text-graphite/50'}`}>
//                                         {tier.name}
//                                     </span>
//                                     <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${tier.highlight ? 'bg-[#7B61FF]' : 'bg-graphite/8'}`}>
//                                         <Icon size={14} className={tier.highlight ? 'text-white' : 'text-graphite'} />
//                                     </div>
//                                 </div>

//                                 {/* Price */}
//                                 <div>
//                                     <p className={`font-sora font-extrabold text-4xl ${tier.highlight ? 'text-[#F0EFF4]' : 'text-graphite'}`}>
//                                         {tier.price}
//                                     </p>
//                                     <p className={`font-sora text-xs mt-1 ${tier.highlight ? 'text-[#F0EFF4]/40' : 'text-graphite/40'}`}>
//                                         {tier.period}
//                                     </p>
//                                 </div>

//                                 {/* Desc */}
//                                 <p className={`font-sora text-sm leading-relaxed ${tier.highlight ? 'text-[#F0EFF4]/60' : 'text-graphite/60'}`}>
//                                     {tier.desc}
//                                 </p>

//                                 {/* Features */}
//                                 <ul className="flex flex-col gap-3 flex-1">
//                                     {tier.features.map((f) => (
//                                         <li key={f} className="flex items-start gap-3">
//                                             <Check size={14} className={`mt-0.5 flex-shrink-0 ${tier.highlight ? 'text-[#7B61FF]' : 'text-graphite/40'}`} />
//                                             <span className={`font-sora text-sm ${tier.highlight ? 'text-[#F0EFF4]/70' : 'text-graphite/70'}`}>{f}</span>
//                                         </li>
//                                     ))}
//                                 </ul>

//                                 {/* CTA */}
//                                 <button
//                                     onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
//                                     className={`btn-magnetic w-full py-3.5 rounded-2xl font-sora font-semibold text-sm transition-all duration-300 ${tier.highlight
//                                         ? 'bg-[#7B61FF] text-white hover:bg-[#6A52E8]'
//                                         : 'bg-graphite/8 text-graphite hover:bg-graphite/15'
//                                         }`}
//                                 >
//                                     <span className="btn-slide rounded-2xl" />
//                                     <span className="relative z-10">Get a Quote</span>
//                                 </button>
//                             </div>
//                         );
//                     })}
//                 </div>
//             </div>
//         </section>
//     );
// }
