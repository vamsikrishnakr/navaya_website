import { Github, Twitter, Linkedin } from 'lucide-react';

const navCols = [
    {
        title: 'Company',
        links: ['About', 'Work', 'Process', 'Contact'],
    },
    {
        title: 'Services',
        links: ['Mobile Apps', 'Website', 'Digital  arketing', 'UI / UX'],
    },
    {
        title: 'Legal',
        links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
    },
];

export default function Footer() {
    const scrollTo = (id) => {
        document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="bg-[#060609] rounded-t-[4rem] mt-0 pt-20 pb-10 px-6 md:px-16">
            <div className="max-w-6xl mx-auto">
                {/* Top grid */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16 pb-16 border-b border-[#F0EFF4]/8">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <p className="font-sora font-bold text-3xl text-[#F0EFF4] mb-3">
                            Navaya<span className="text-[#7B61FF]">.</span>
                        </p>
                        <p className="font-sora text-sm text-[#F0EFF4]/40 leading-relaxed max-w-xs mb-8">
                            Engineering digital systems that are smarter by design, faster in execution, and stronger under pressure.
                        </p>
                        {/* Socials */}
                        <div className="flex gap-3">
                            {[Github, Twitter, Linkedin].map((Icon, i) => (
                                <button
                                    key={i}
                                    className="w-10 h-10 rounded-2xl bg-[#F0EFF4]/5 flex items-center justify-center text-[#F0EFF4]/50 hover:text-[#7B61FF] hover:bg-[#7B61FF]/10 transition-all duration-200 link-lift"
                                >
                                    <Icon size={16} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Nav columns */}
                    {navCols.map((col) => (
                        <div key={col.title}>
                            <p className="text-mono text-[10px] text-[#F0EFF4]/30 tracking-widest uppercase mb-5">{col.title}</p>
                            <ul className="flex flex-col gap-3">
                                {col.links.map((link) => (
                                    <li key={link}>
                                        <button
                                            onClick={() => scrollTo(link)}
                                            className="link-lift font-sora text-sm text-[#F0EFF4]/50 hover:text-[#F0EFF4] transition-colors text-left"
                                        >
                                            {link}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="font-sora text-xs text-[#F0EFF4]/30">
                        © {new Date().getFullYear()} Navaya Tech. All rights reserved.
                    </p>

                    {/* System Operational */}
                    <div className="flex items-center gap-3 bg-[#F0EFF4]/5 px-4 py-2 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-green-400 pulse-dot flex-shrink-0" />
                        <span className="text-mono text-[10px] text-green-400 tracking-widest uppercase">
                            All Systems Operational
                        </span>
                    </div>

                    <p className="text-mono text-[10px] text-[#F0EFF4]/20 tracking-widest">
                        v2.4.0 · BUILD_2024
                    </p>
                </div>
            </div>
        </footer>
    );
}
