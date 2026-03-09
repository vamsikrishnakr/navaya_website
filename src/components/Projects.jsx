import { useEffect, useRef, useState } from "react";

const MobileIllustration = ({ accent }) => (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <defs>
            <radialGradient id="glow1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.3" />
                <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="screen1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accent} stopOpacity="0.15" />
                <stop offset="100%" stopColor={accent} stopOpacity="0.03" />
            </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="160" fill="url(#glow1)" />
        <rect x="130" y="60" width="140" height="280" rx="22" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <rect x="138" y="80" width="124" height="220" rx="6" fill="url(#screen1)" />
        <rect x="170" y="68" width="60" height="8" rx="4" fill="rgba(255,255,255,0.08)" />
        <rect x="150" y="100" width="60" height="6" rx="3" fill={accent} opacity="0.6" />
        <rect x="150" y="114" width="90" height="4" rx="2" fill="rgba(255,255,255,0.15)" />
        <rect x="150" y="124" width="70" height="4" rx="2" fill="rgba(255,255,255,0.1)" />
        {[0, 1, 2, 3, 4, 5].map(i => (
            <rect key={i} x={150 + (i % 3) * 36} y={148 + Math.floor(i / 3) * 36} width="26" height="26" rx="8"
                fill={i === 1 ? accent : "rgba(255,255,255,0.07)"} opacity={i === 1 ? 0.5 : 1}
                stroke={i === 1 ? accent : "rgba(255,255,255,0.08)"} strokeWidth="1" />
        ))}
        <rect x="150" y="270" width="100" height="16" rx="8" fill="rgba(255,255,255,0.05)" />
        {[0, 1, 2].map(i => (
            <circle key={i} cx={170 + i * 30} cy="278" r="4" fill={i === 1 ? accent : "rgba(255,255,255,0.2)"} />
        ))}
        <rect x="168" y="324" width="64" height="4" rx="2" fill="rgba(255,255,255,0.15)" />
        <circle cx="310" cy="120" r="20" fill="rgba(255,255,255,0.03)" stroke={accent} strokeWidth="1" strokeDasharray="4 3" />
        <circle cx="90" cy="260" r="14" fill="rgba(255,255,255,0.03)" stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="320" cy="280" r="8" fill={accent} opacity="0.2" />
        <circle cx="80" cy="140" r="5" fill={accent} opacity="0.3" />
        <ellipse cx="200" cy="200" rx="170" ry="170" stroke={accent} strokeWidth="0.5" strokeOpacity="0.15" strokeDasharray="6 8" />
    </svg>
);

const WebIllustration = ({ accent }) => (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <defs>
            <radialGradient id="glow2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.25" />
                <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="160" fill="url(#glow2)" />
        <rect x="60" y="100" width="280" height="200" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
        <rect x="60" y="100" width="280" height="32" rx="14" fill="rgba(255,255,255,0.06)" />
        <rect x="60" y="118" width="280" height="14" fill="rgba(255,255,255,0.06)" />
        {[0, 1, 2].map(i => (
            <circle key={i} cx={80 + i * 16} cy="116" r="5" fill={["#FF6B6B", "#FFD93D", "#6BCB77"][i]} opacity="0.7" />
        ))}
        <rect x="120" y="110" width="160" height="12" rx="6" fill="rgba(255,255,255,0.07)" />
        <rect x="128" y="114" width="60" height="4" rx="2" fill={accent} opacity="0.4" />
        <rect x="80" y="148" width="240" height="70" rx="6" fill="rgba(255,255,255,0.03)" />
        <rect x="96" y="162" width="100" height="10" rx="5" fill={accent} opacity="0.5" />
        <rect x="96" y="178" width="140" height="6" rx="3" fill="rgba(255,255,255,0.12)" />
        <rect x="96" y="190" width="110" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
        <rect x="96" y="206" width="60" height="14" rx="7" fill={accent} opacity="0.4" />
        {[0, 1, 2].map(i => (
            <rect key={i} x={80 + i * 82} y="232" width="70" height="52" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        ))}
        {[0, 1, 2].map(i => (
            <rect key={i} x={92 + i * 82} y="244" width="46" height="4" rx="2" fill={accent} opacity={0.2 + i * 0.15} />
        ))}
        <rect x="280" y="160" width="90" height="60" rx="8" fill="rgba(7,7,16,0.8)" stroke={accent} strokeWidth="1" strokeOpacity="0.4" />
        <rect x="290" y="172" width="40" height="3" rx="1.5" fill={accent} opacity="0.6" />
        <rect x="290" y="181" width="60" height="3" rx="1.5" fill="rgba(255,255,255,0.2)" />
        <rect x="290" y="190" width="50" height="3" rx="1.5" fill="rgba(255,255,255,0.15)" />
        <rect x="290" y="199" width="35" height="3" rx="1.5" fill={accent} opacity="0.4" />
        <ellipse cx="200" cy="200" rx="165" ry="165" stroke={accent} strokeWidth="0.5" strokeOpacity="0.12" strokeDasharray="8 10" />
    </svg>
);

const UIUXIllustration = ({ accent }) => (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <defs>
            <radialGradient id="glow3" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.25" />
                <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="155" fill="url(#glow3)" />
        <rect x="70" y="90" width="260" height="220" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.09)" strokeWidth="1.5" />
        <rect x="70" y="90" width="36" height="220" rx="12" fill="rgba(255,255,255,0.05)" />
        {[0, 1, 2, 3, 4].map(i => (
            <rect key={i} x="79" y={108 + i * 36} width="18" height="18" rx="5"
                fill={i === 2 ? accent : "rgba(255,255,255,0.08)"} opacity={i === 2 ? 0.5 : 1} />
        ))}
        <rect x="118" y="106" width="200" height="130" rx="8" fill="rgba(255,255,255,0.04)" stroke={accent} strokeWidth="1" strokeOpacity="0.3" />
        {[accent, "#fff", "rgba(255,255,255,0.3)", "rgba(255,255,255,0.1)"].map((c, i) => (
            <circle key={i} cx={130 + i * 22} cy="124" r="8" fill={c} opacity={0.6} />
        ))}
        <rect x="124" y="144" width="80" height="8" rx="4" fill={accent} opacity="0.5" />
        <rect x="124" y="158" width="120" height="5" rx="2.5" fill="rgba(255,255,255,0.15)" />
        <rect x="124" y="168" width="100" height="5" rx="2.5" fill="rgba(255,255,255,0.1)" />
        <rect x="124" y="184" width="78" height="36" rx="6" fill="rgba(255,255,255,0.05)" stroke={accent} strokeWidth="1" strokeOpacity="0.4" />
        <rect x="134" y="197" width="58" height="10" rx="5" fill={accent} opacity="0.35" />
        <line x1="118" y1="102" x2="118" y2="240" stroke={accent} strokeWidth="0.5" strokeOpacity="0.3" strokeDasharray="4 3" />
        <line x1="318" y1="102" x2="318" y2="240" stroke={accent} strokeWidth="0.5" strokeOpacity="0.3" strokeDasharray="4 3" />
        <path d="M270 170 L280 190 L274 188 L272 196 L268 188 L262 190 Z" fill={accent} opacity="0.8" />
        <rect x="118" y="248" width="200" height="48" rx="8" fill="rgba(255,255,255,0.04)" />
        {["W", "H", "X", "Y"].map((l, i) => (
            <g key={l}>
                <text x={130 + i * 46} y="267" fontFamily="monospace" fontSize="8" fill="rgba(255,255,255,0.3)">{l}</text>
                <rect x={128 + i * 46} y="270" width="34" height="18" rx="4" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            </g>
        ))}
        <ellipse cx="200" cy="200" rx="165" ry="165" stroke={accent} strokeWidth="0.5" strokeOpacity="0.1" strokeDasharray="6 9" />
    </svg>
);

const MarketingIllustration = ({ accent }) => (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <defs>
            <radialGradient id="glow4" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.25" />
                <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="155" fill="url(#glow4)" />
        <rect x="70" y="110" width="260" height="180" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
        {[0, 1, 2, 3].map(i => (
            <line key={i} x1="90" y1={130 + i * 36} x2="310" y2={130 + i * 36} stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
        ))}
        {[60, 90, 50, 110, 80, 130, 100].map((h, i) => (
            <rect key={i} x={98 + i * 32} y={238 - h} width="22" height={h} rx="4"
                fill={i === 5 || i === 6 ? accent : "rgba(255,255,255,0.08)"}
                opacity={i === 5 ? 0.7 : i === 6 ? 0.5 : 1} />
        ))}
        <polyline points="98,208 130,188 162,218 194,168 226,188 258,138 290,158" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[98, 130, 162, 194, 226, 258, 290].map((x, i) => {
            const ys = [208, 188, 218, 168, 188, 138, 158];
            return <circle key={i} cx={x} cy={ys[i]} r="4" fill={accent} opacity="0.8" />;
        })}
        <rect x="70" y="306" width="76" height="50" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        <rect x="162" y="306" width="76" height="50" rx="8" fill="rgba(255,255,255,0.04)" stroke={accent} strokeWidth="1" strokeOpacity="0.4" />
        <rect x="254" y="306" width="76" height="50" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        {["3.2x", "+84%", "12k"].map((v, i) => (
            <text key={v} x={108 + i * 92} y={328} textAnchor="middle" fontFamily="monospace" fontSize="13" fill={i === 1 ? accent : "white"} opacity={i === 1 ? 0.9 : 0.5} fontWeight="bold">{v}</text>
        ))}
        {["ROAS", "Growth", "Reach"].map((l, i) => (
            <text key={l} x={108 + i * 92} y={344} textAnchor="middle" fontFamily="monospace" fontSize="8" fill="rgba(255,255,255,0.25)">{l}</text>
        ))}
        <ellipse cx="200" cy="200" rx="165" ry="165" stroke={accent} strokeWidth="0.5" strokeOpacity="0.12" strokeDasharray="6 9" />
    </svg>
);

const HospitalityIllustration = ({ accent }) => (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <defs>
            <radialGradient id="glow5" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.2" />
                <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="155" fill="url(#glow5)" />
        <rect x="110" y="140" width="180" height="180" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
        <rect x="100" y="132" width="200" height="14" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <rect x="190" y="118" width="20" height="20" rx="2" fill={accent} opacity="0.3" />
        {[0, 1, 2, 3].map(row => [0, 1, 2].map(col => (
            <rect key={`${row}-${col}`} x={128 + col * 52} y={158 + row * 36} width="32" height="24" rx="4"
                fill={row === 1 && col === 1 ? accent : "rgba(255,255,255,0.06)"}
                stroke="rgba(255,255,255,0.08)" strokeWidth="1"
                opacity={row === 1 && col === 1 ? 0.35 : 1} />
        )))}
        <rect x="178" y="284" width="44" height="36" rx="4" fill="rgba(255,255,255,0.06)" stroke={accent} strokeWidth="1" strokeOpacity="0.5" />
        <circle cx="216" cy="302" r="3" fill={accent} opacity="0.7" />
        <rect x="270" y="120" width="100" height="80" rx="10" fill="rgba(7,7,16,0.9)" stroke={accent} strokeWidth="1" strokeOpacity="0.5" />
        <text x="320" y="140" textAnchor="middle" fontFamily="monospace" fontSize="9" fill={accent} opacity="0.8">BOOKING</text>
        <rect x="280" y="148" width="80" height="6" rx="3" fill={accent} opacity="0.3" />
        <rect x="280" y="160" width="60" height="4" rx="2" fill="rgba(255,255,255,0.15)" />
        <rect x="280" y="170" width="50" height="4" rx="2" fill="rgba(255,255,255,0.1)" />
        <rect x="280" y="182" width="80" height="12" rx="6" fill={accent} opacity="0.4" />
        {[0, 1, 2, 3, 4].map(i => (
            <text key={i} x={86 + i * 14} y="132" fontFamily="sans-serif" fontSize="10" fill={accent} opacity="0.6">★</text>
        ))}
        <ellipse cx="200" cy="200" rx="168" ry="168" stroke={accent} strokeWidth="0.5" strokeOpacity="0.1" strokeDasharray="6 9" />
    </svg>
);

const ILLUSTRATIONS = [MobileIllustration, WebIllustration, UIUXIllustration, MarketingIllustration, HospitalityIllustration];

const services = [
    { number: "01", title: "Mobile App Development", tag: "iOS · Android · Flutter", desc: "High-performance native and cross-platform applications engineered for scale and delight.", accent: "#A78BFA" },
    { number: "02", title: "Website Development", tag: "Modern Web Systems", desc: "Conversion-focused web platforms built with performance-first architecture.", accent: "#67E8F9" },
    { number: "03", title: "UI UX Design", tag: "Product Experience", desc: "Human-centered interface systems crafted for clarity, emotion, and impact.", accent: "#FCA5A5" },
    { number: "04", title: "Digital Marketing", tag: "Growth Systems", desc: "Data-driven marketing engines built to scale revenue and brand visibility.", accent: "#86EFAC" },
    { number: "05", title: "Hospitality Solutions", tag: "Hotel Tech", desc: "Integrated booking, CRM and operations platforms for modern hospitality.", accent: "#FDE68A" },
];

function IntroSection() {
    const [visible, setVisible] = useState(false);
    useEffect(() => { const t = setTimeout(() => setVisible(true), 100); return () => clearTimeout(t); }, []);

    return (
        <section style={{ background: "#070710", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px clamp(24px, 8vw, 120px)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, opacity: 0.03, backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none" }} />
            <div style={{ position: "absolute", top: "20%", left: "10%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: "15%", right: "8%", width: "250px", height: "250px", borderRadius: "50%", background: "radial-gradient(circle, rgba(103,232,249,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />

            <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.8s, transform 0.8s cubic-bezier(.22,1,.36,1)", marginBottom: "32px", display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "40px", height: "1px", background: "rgba(167,139,250,0.6)" }} />
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)" }}>What we offer</span>
            </div>

            <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(52px, 8vw, 110px)", fontWeight: 300, color: "#fff", lineHeight: 0.95, letterSpacing: "-0.03em", marginBottom: "48px", maxWidth: "900px", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: "opacity 0.9s 0.1s, transform 0.9s 0.1s cubic-bezier(.22,1,.36,1)" }}>
                We build digital<br />
                <em style={{ fontStyle: "italic", color: "#A78BFA" }}>experiences</em> that<br />
                <span style={{ color: "rgba(255,255,255,0.4)" }}>move people.</span>
            </h1>

            <div style={{ display: "flex", gap: "clamp(40px, 8vw, 120px)", alignItems: "flex-start", flexWrap: "wrap", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.9s 0.2s, transform 0.9s 0.2s cubic-bezier(.22,1,.36,1)" }}>
                <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(15px, 1.6vw, 18px)", color: "rgba(255,255,255,0.45)", lineHeight: 1.75, maxWidth: "480px", fontWeight: 400 }}>
                    From idea to launch and beyond — we partner with ambitious brands to craft mobile apps, websites, marketing systems, and hospitality platforms that perform at every touchpoint. Five focused disciplines, one cohesive studio.
                </p>
                <div style={{ display: "flex", gap: "48px", flexWrap: "wrap" }}>
                    {[["5", "Core Services"], ["120+", "Projects Shipped"], ["8yr", "Studio Experience"]].map(([val, label]) => (
                        <div key={label}>
                            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 300, color: "#fff", lineHeight: 1, letterSpacing: "-0.03em" }}>{val}</div>
                            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginTop: "8px" }}>{label}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "56px", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)", transition: "opacity 0.9s 0.35s, transform 0.9s 0.35s cubic-bezier(.22,1,.36,1)" }}>
                {services.map(s => (
                    <span key={s.number} style={{ fontFamily: "'Syne', sans-serif", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: s.accent, border: `1px solid ${s.accent}40`, borderRadius: "100px", padding: "8px 16px", background: `${s.accent}08` }}>{s.title}</span>
                ))}
            </div>

            <div style={{ position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", opacity: visible ? 0.5 : 0, transition: "opacity 1s 0.6s" }}>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)" }}>Scroll to explore</span>
                <div style={{ width: "1px", height: "50px", background: "linear-gradient(to bottom, rgba(167,139,250,0.6), transparent)", animation: "pulseDown 2s ease-in-out infinite" }} />
            </div>
            <style>{`@keyframes pulseDown { 0%,100%{opacity:0.4;} 50%{opacity:1;} }`}</style>
        </section>
    );
}

function StackedServices() {
    const containerRef = useRef(null);
    const [progress, setProgress] = useState(0);
    const rafRef = useRef(null);
    const CARD_COUNT = services.length;

    useEffect(() => {
        const onScroll = () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => {
                const container = containerRef.current;
                if (!container) return;
                const rect = container.getBoundingClientRect();
                const totalScroll = container.offsetHeight - window.innerHeight;
                const scrolled = -rect.top;
                setProgress(Math.max(0, Math.min(1, scrolled / totalScroll)));
            });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(rafRef.current); };
    }, []);

    return (
        <div ref={containerRef} style={{ height: `${CARD_COUNT * 110 + 50}vh`, position: "relative", background: "#070710" }}>
            <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>

                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "2px", background: "rgba(255,255,255,0.05)", zIndex: 100 }}>
                    <div style={{ height: "100%", width: `${progress * 100}%`, background: "linear-gradient(90deg,#A78BFA,#67E8F9,#86EFAC)", transition: "width 0.05s linear" }} />
                </div>

                <div style={{ position: "absolute", right: "32px", top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: "10px", zIndex: 100 }}>
                    {services.map((s, i) => {
                        const cp = progress * CARD_COUNT;
                        const active = cp >= i && cp < i + 1;
                        return (
                            <div key={i} style={{ width: active ? "6px" : "4px", height: active ? "28px" : "4px", borderRadius: "100px", background: active ? s.accent : "rgba(255,255,255,0.18)", transition: "all 0.5s cubic-bezier(.22,1,.36,1)", boxShadow: active ? `0 0 10px ${s.accent}80` : "none" }} />
                        );
                    })}
                </div>

                {services.map((service, i) => {
                    const Illustration = ILLUSTRATIONS[i];
                    const cp = progress * CARD_COUNT;
                    const localP = Math.max(0, Math.min(1, cp - i));
                    const exitP = Math.max(0, Math.min(1, cp - (i + 0.55)));
                    const isVisible = localP > 0 && (i === CARD_COUNT - 1 || exitP < 1);
                    const translateY = (1 - localP) * 100;
                    const scale = 1 - exitP * 0.055;
                    const brightness = 1 - exitP * 0.55;
                    const borderR = exitP > 0.05 ? 20 : 0;

                    return (
                        <div key={service.number} style={{ position: "absolute", inset: 0, transform: `translateY(${translateY}%) scale(${scale})`, filter: `brightness(${brightness})`, zIndex: i + 1, borderRadius: `${borderR}px`, overflow: "hidden", visibility: isVisible ? "visible" : "hidden", background: "#0D0D1F", willChange: "transform, filter" }}>
                            <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 80% 70% at 70% 50%, ${service.accent}0A 0%, transparent 70%)` }} />
                            <div style={{ position: "absolute", inset: 0, opacity: 0.025, backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />

                            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 clamp(32px, 7vw, 100px)", gap: "clamp(40px, 6vw, 80px)" }}>
                                <div style={{ flex: "0 0 auto", maxWidth: "520px", zIndex: 2 }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "28px", opacity: localP, transform: `translateY(${(1 - localP) * 24}px)`, transition: "opacity 0.5s, transform 0.5s cubic-bezier(.22,1,.36,1)" }}>
                                        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "72px", fontWeight: 300, color: service.accent, opacity: 0.2, lineHeight: 1, letterSpacing: "-0.04em" }}>{service.number}</span>
                                        <div style={{ height: "40px", width: "1px", background: `${service.accent}30` }} />
                                        <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", color: service.accent, background: `${service.accent}12`, border: `1px solid ${service.accent}30`, padding: "6px 14px", borderRadius: "100px" }}>{service.tag}</span>
                                    </div>

                                    <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(42px, 5.5vw, 76px)", fontWeight: 300, color: "#fff", lineHeight: 0.95, letterSpacing: "-0.025em", marginBottom: "28px", opacity: localP, transform: `translateY(${(1 - localP) * 30}px)`, transition: "opacity 0.55s 0.05s, transform 0.55s 0.05s cubic-bezier(.22,1,.36,1)" }}>
                                        {service.title.split(" ").map((word, wi) => (
                                            <span key={wi} style={{ display: "block" }}>
                                                {wi === 1 ? <em style={{ fontStyle: "italic", color: service.accent }}>{word}</em> : word}
                                            </span>
                                        ))}
                                    </h2>

                                    <div style={{ height: "1px", background: `linear-gradient(90deg, ${service.accent}70, transparent)`, marginBottom: "28px", transform: `scaleX(${localP})`, transformOrigin: "left", transition: "transform 0.65s 0.1s cubic-bezier(.22,1,.36,1)" }} />

                                    <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(14px, 1.4vw, 17px)", color: "rgba(255,255,255,0.48)", lineHeight: 1.75, fontWeight: 400, marginBottom: "36px", opacity: localP, transform: `translateY(${(1 - localP) * 20}px)`, transition: "opacity 0.55s 0.12s, transform 0.55s 0.12s cubic-bezier(.22,1,.36,1)" }}>{service.desc}</p>

                                    <div style={{ opacity: localP, transform: `translateY(${(1 - localP) * 16}px)`, transition: "opacity 0.55s 0.18s, transform 0.55s 0.18s cubic-bezier(.22,1,.36,1)" }}>
                                        <button style={{ display: "inline-flex", alignItems: "center", gap: "12px", background: "transparent", border: `1px solid ${service.accent}50`, color: service.accent, fontFamily: "'Syne', sans-serif", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", padding: "14px 28px", borderRadius: "100px", cursor: "pointer", transition: "all 0.3s" }}
                                            onMouseEnter={e => { e.currentTarget.style.background = `${service.accent}18`; e.currentTarget.style.borderColor = service.accent; }}
                                            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = `${service.accent}50`; }}>
                                            Explore service
                                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 11.5L11.5 2.5M11.5 2.5H5M11.5 2.5V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        </button>
                                    </div>
                                </div>

                                <div style={{ flex: 1, maxWidth: "460px", aspectRatio: "1", opacity: localP * 0.9, transform: `translateY(${(1 - localP) * 40}px) scale(${0.9 + localP * 0.1})`, transition: "opacity 0.7s 0.1s, transform 0.7s 0.1s cubic-bezier(.22,1,.36,1)", position: "relative" }}>
                                    <div style={{ position: "absolute", inset: "10%", borderRadius: "50%", background: `radial-gradient(circle, ${service.accent}15 0%, transparent 70%)`, filter: "blur(20px)" }} />
                                    <Illustration accent={service.accent} />
                                </div>
                            </div>

                            <div style={{ position: "absolute", top: "clamp(20px, 3vw, 36px)", left: "clamp(32px, 7vw, 100px)", right: "clamp(32px, 7vw, 100px)", display: "flex", justifyContent: "space-between" }}>
                                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)" }}>Our Services</span>
                                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "14px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>{service.number} — 0{CARD_COUNT}</span>
                            </div>
                        </div>
                    );
                })}

                <div style={{ position: "absolute", bottom: "24px", left: "50%", transform: "translateX(-50%)", opacity: Math.max(0, 1 - progress * 15), transition: "opacity 0.3s", zIndex: 100, pointerEvents: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "9px", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)" }}>Scroll</span>
                    <div style={{ width: "1px", height: "36px", background: "linear-gradient(to bottom, rgba(167,139,250,0.5), transparent)", animation: "pulseScroll 1.8s ease-in-out infinite" }} />
                </div>
            </div>
            <style>{`@keyframes pulseScroll { 0%,100%{opacity:0.3;} 50%{opacity:0.9;} }`}</style>
        </div>
    );
}

export default function ServicesPage() {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Syne:wght@400;500;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: auto; }
        body { background: #070710; overflow-x: hidden; }
      `}</style>
            <IntroSection />
            <StackedServices />
        </>
    );
}
