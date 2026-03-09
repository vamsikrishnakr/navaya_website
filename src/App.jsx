import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="font-sora bg-[#0A0A14]">
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
