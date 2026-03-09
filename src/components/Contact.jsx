import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, MapPin, Mail, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
    const sectionRef = useRef(null);
    const [form, setForm] = useState({ name: '', email: '', company: '', project: '', message: '' });
    const [sent, setSent] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.contact-col', {
                y: 50,
                opacity: 0,
                duration: 0.9,
                ease: 'power3.out',
                stagger: 0.15,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                },
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => setSent(false), 4000);
        setForm({ name: '', email: '', company: '', project: '', message: '' });
    };

    const inputClass = `w-full bg-[#0D0D1E] border border-[#7B61FF]/20 rounded-2xl px-5 py-3.5 font-sora text-sm text-[#F0EFF4] placeholder-[#F0EFF4]/30 focus:outline-none focus:border-[#7B61FF]/60 transition-colors`;

    return (
        <section ref={sectionRef} id="contact" className="bg-[#0A0A14] section-pad">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-px w-12 bg-[#7B61FF]" />
                    <span className="text-mono text-xs text-[#7B61FF] tracking-widest uppercase">Let's Build</span>
                </div>
                <h2 className="font-sora font-bold text-4xl md:text-5xl text-[#F0EFF4] mb-16 leading-tight">
                    Ready to engineer<br />
                    <span className="text-drama text-5xl md:text-6xl plasma-glow">something precise?</span>
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                    {/* Left info col */}
                    <div className="contact-col lg:col-span-2 flex flex-col gap-10">
                        <div>
                            <h3 className="font-sora font-bold text-xl text-[#F0EFF4] mb-2">Start with a conversation</h3>
                            <p className="font-sora text-sm text-[#F0EFF4]/50 leading-relaxed">
                                Tell us what you're building. We'll respond within 24 hours with a discovery call slot and initial thoughts.
                            </p>
                        </div>

                        <div className="flex flex-col gap-5">
                            {[
                                { icon: Mail, label: 'Email', val: 'navayatech@gmail.com' },
                                { icon: Phone, label: 'Call', val: '+91 9390559964' },
                                { icon: MapPin, label: 'Base', val: 'Hyderabad, India' },
                            ].map(({ icon: Icon, label, val }) => (
                                <div key={label} className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-2xl bg-[#7B61FF]/15 flex items-center justify-center flex-shrink-0">
                                        <Icon size={16} className="text-[#7B61FF]" />
                                    </div>
                                    <div>
                                        <p className="text-mono text-[10px] text-[#F0EFF4]/30 uppercase tracking-widest">{label}</p>
                                        <p className="font-sora text-sm text-[#F0EFF4]/80">{val}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Response promise */}
                        {/* <div className="bg-[#0D0D1E] border border-[#7B61FF]/15 rounded-3xl p-5">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
                                <span className="text-mono text-xs text-green-400 tracking-widest">24H RESPONSE</span>
                            </div>
                            <p className="font-sora text-sm text-[#F0EFF4]/50">We respond to every serious enquiry within one business day, always with substance.</p>
                        </div> */}
                    </div>

                    {/* Right form col */}
                    <div className="contact-col lg:col-span-3">
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Your name"
                                    required
                                    value={form.name}
                                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                    className={inputClass}
                                />
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    required
                                    value={form.email}
                                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                                    className={inputClass}
                                />
                            </div>
                            <input
                                type="text"
                                placeholder="Company / Startup"
                                value={form.company}
                                onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                                className={inputClass}
                            />
                            <select
                                value={form.project}
                                onChange={e => setForm(f => ({ ...f, project: e.target.value }))}
                                className={inputClass}
                                style={{ color: form.project ? '#F0EFF4' : 'rgba(240,239,244,0.3)' }}
                            >
                                <option value="" disabled>Project type</option>
                                <option value="web">Web Application</option>
                                <option value="mobile">Mobile App</option>
                                <option value="infra">Infrastructure / DevOps</option>
                                <option value="ai">AI / ML Integration</option>
                                <option value="other">Other</option>
                            </select>
                            <textarea
                                placeholder="Describe your project and goals..."
                                required
                                rows={5}
                                value={form.message}
                                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                                className={`${inputClass} resize-none`}
                            />
                            <button
                                type="submit"
                                className={`btn-magnetic flex items-center justify-center gap-3 py-4 rounded-2xl font-sora font-bold text-sm transition-all duration-400 ${sent
                                    ? 'bg-green-500 text-white'
                                    : 'bg-[#7B61FF] text-white hover:bg-[#6A52E8]'
                                    }`}
                            >
                                <span className="btn-slide rounded-2xl" />
                                <span className="relative z-10">{sent ? 'Message Sent ✓' : 'Send Message'}</span>
                                {!sent && <Send size={15} className="relative z-10" />}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
