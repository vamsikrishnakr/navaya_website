import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const navRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 80);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const links = ['Services', 'Process', 'About', 'Contact'];

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setMenuOpen(false);
    };

    return (
        <>
            <nav
                ref={navRef}
                className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between gap-8 px-6 py-3 transition-all duration-500 rounded-full border ${scrolled
                    ? 'bg-[#0A0A14]/85 backdrop-blur-xl border-[#7B61FF]/30 shadow-lg shadow-[#7B61FF]/15'
                    : 'bg-[#0A0A14]/70 backdrop-blur-md border-white/10'
                    }`}
                style={{ width: 'min(700px, 94vw)' }}
            >
                {/* Logo */}
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="font-sora font-bold text-lg tracking-tight text-[#F0EFF4] whitespace-nowrap"
                >
                    Navaya<span className="text-[#7B61FF]">.</span>
                </button>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-6">
                    {links.map((l) => (
                        <button
                            key={l}
                            onClick={() => scrollTo(l.toLowerCase())}
                            className="link-lift font-sora text-sm font-medium transition-colors text-[#F0EFF4]/80 hover:text-[#7B61FF]"
                        >
                            {l}
                        </button>
                    ))}
                </div>

                {/* CTA */}
                <button
                    onClick={() => scrollTo('contact')}
                    className="hidden md:flex btn-magnetic items-center gap-2 bg-[#7B61FF] text-white font-sora font-semibold text-sm px-5 py-2.5 rounded-full"
                >
                    <span className="btn-slide rounded-full" />
                    <span className="relative z-10">Get Quote</span>
                </button>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="fixed inset-0 z-40 bg-[#0A0A14]/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8">
                    {links.map((l) => (
                        <button
                            key={l}
                            onClick={() => scrollTo(l.toLowerCase())}
                            className="font-sora text-3xl font-bold text-[#F0EFF4] hover:text-[#7B61FF] transition-colors"
                        >
                            {l}
                        </button>
                    ))}
                    <button
                        onClick={() => scrollTo('contact')}
                        className="btn-magnetic mt-4 bg-[#7B61FF] text-white font-sora font-semibold px-8 py-4 rounded-full text-lg"
                    >
                        <span className="btn-slide rounded-full" />
                        <span className="relative z-10">Get Quote</span>
                    </button>
                </div>
            )}
        </>
    );
}
