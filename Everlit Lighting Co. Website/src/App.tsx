import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, ChevronDown, ChevronRight,
  Phone, Mail, MapPin, CheckCircle2, Menu, X, ArrowRight,
  Lightbulb, Home, Building, Trees, Wrench, Star,
  XCircle, Sparkles
} from 'lucide-react';

// ==========================================
// EVERLIT LOGO
// ==========================================
const EverlitLogo = ({ size = "md", className = "" }: { size?: "sm" | "md" | "lg" | "xl", className?: string }) => {
  const s = {
    sm: { title: "text-2xl", sub: "text-[9px]", lights: "h-10 w-32", spacing: "mt-0.5" },
    md: { title: "text-3xl", sub: "text-[11px]", lights: "h-12 w-40", spacing: "mt-1" },
    lg: { title: "text-5xl", sub: "text-[14px]", lights: "h-16 w-56", spacing: "mt-2" },
    xl: { title: "text-5xl sm:text-7xl md:text-8xl", sub: "text-[13px] sm:text-[20px] md:text-[24px]", lights: "h-16 w-56 sm:h-24 sm:w-80", spacing: "mt-2 sm:mt-3" }
  }[size];

  return (
    <div className={`flex flex-col items-center relative select-none ${className}`}>
      <div className="relative flex flex-col items-center">
        <h1 className={`text-[#D4A843] font-bold tracking-[0.05em] leading-none ${s.title}`} style={{ fontFamily: '"Playfair Display", serif', textShadow: '0 2px 4px rgba(0,0,0,0.5), 0 0 20px rgba(212,168,67,0.2)' }}>EVERLIT</h1>
        <p className={`text-[#D4A843] font-medium tracking-[0.4em] leading-none ${s.spacing} ${s.sub}`} style={{ fontFamily: 'Inter, sans-serif', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>LIGHTING CO.</p>
        <div className={`mt-2 ${s.lights}`}>
          <svg viewBox="0 0 300 80" className="w-full h-full overflow-visible">
            <path d="M 20 5 Q 150 75 280 5" fill="none" stroke="#0a1a0a" strokeWidth="1.5" />
            {[
              { x: 45, y: 18, color: "#FF1E1E", glow: "rgba(255,30,30,0.8)", r: 7 },
              { x: 85, y: 38, color: "#16FF16", glow: "rgba(22,255,22,0.8)", r: 7 },
              { x: 125, y: 49, color: "#FFD700", glow: "rgba(255,215,0,0.8)", r: 7 },
              { x: 165, y: 52, color: "#FFFFFF", glow: "rgba(255,255,255,0.9)", r: 8 },
              { x: 205, y: 49, color: "#16FF16", glow: "rgba(22,255,22,0.8)", r: 7 },
              { x: 245, y: 38, color: "#FFD700", glow: "rgba(255,215,0,0.8)", r: 7 },
              { x: 285, y: 18, color: "#FF1E1E", glow: "rgba(255,30,30,0.8)", r: 7 }
            ].map((b, i) => (
              <g key={i} transform={`translate(${b.x}, ${b.y})`}>
                <circle cx="0" cy="0" r={b.r * 2} fill={b.glow} filter="blur(8px)" opacity="0.6" />
                <circle cx="0" cy="0" r={b.r * 1.2} fill={b.glow} filter="blur(4px)" opacity="0.8" />
                <path d={`M -${b.r/2} -2 Q 0 ${b.r*2} ${b.r/2} -2 L ${b.r/2} -4 L -${b.r/2} -4 Z`} fill={b.color} />
                <circle cx="0" cy="0" r={b.r} fill={b.color} />
                <ellipse cx={-b.r/3} cy={-b.r/3} rx={b.r/4} ry={b.r/2} fill="white" opacity="0.4" transform="rotate(-20)" />
                <rect x="-3" y="-8" width="6" height="4" fill="#111" rx="1" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SNOWFALL COMPONENT
// ==========================================
const SNOWFLAKES = Array.from({ length: 60 }, () => ({
  left: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 10,
}));

const Snowfall = () => (
  <div className="snowfall" aria-hidden="true">
    {SNOWFLAKES.map((flake, i) => (
      <div
        key={i}
        className="snowflake"
        style={{
          left: `${flake.left}%`,
          width: `${flake.size}px`,
          height: `${flake.size}px`,
          animationDuration: `${flake.duration}s`,
          animationDelay: `${flake.delay}s`,
        }}
      />
    ))}
  </div>
);

// ==========================================
// HERO VIDEO
// ==========================================
declare global { interface Window { Vimeo?: any } }

const HeroVideo = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<any>(null);
  const hasPausedRef = useRef(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const initPlayer = () => {
      if (!iframeRef.current || !window.Vimeo) { setTimeout(initPlayer, 30); return; }
      try {
        const player = new window.Vimeo.Player(iframeRef.current);
        playerRef.current = player;
        player.ready().then(() => {
          player.on('playing', () => setReady(true));
          player.getDuration().then((d: number) => {
            player.on('timeupdate', ({ seconds }: { seconds: number }) => {
              if (!hasPausedRef.current && d - seconds <= 0.15) { hasPausedRef.current = true; player.pause(); }
            });
          });
        });
      } catch (_) { setReady(true); }
    };
    setTimeout(initPlayer, 0);
    return () => { try { playerRef.current?.off('timeupdate'); playerRef.current?.off('playing'); } catch (_) {} };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none bg-brand-dark">
      <div className="absolute transition-opacity duration-200" style={{ opacity: ready ? 1 : 0, top: '50%', left: '50%', width: '100vw', height: '56.25vw', minWidth: '177.78vh', minHeight: '100vh', transform: 'translate(-50%, -50%)' }}>
        <iframe ref={iframeRef} src="https://player.vimeo.com/video/1195696747?background=1&autoplay=1&muted=1&loop=0&byline=0&title=0&portrait=0&dnt=1&playsinline=1&color=D4A843&api=1&quality=auto" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen loading="eager" title="Everlit Background Video" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none', pointerEvents: 'none' }} />
      </div>
    </div>
  );
};

// ==========================================
// SERVICE AREAS PAGE
// ==========================================
const ServiceAreas = ({ onQuote }: { onQuote: () => void }) => {
  return (
    <div className="pt-32 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-brand-green font-semibold tracking-wider uppercase text-sm mb-3">Coverage</p>
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 glow-gold-strong">Our Service Areas</h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Based in Logan, Utah, we provide premium holiday lighting services within a <span className="text-brand-gold font-semibold">50-mile radius</span>. From Cache Valley to the Ogden area, we've got you covered.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative rounded-2xl overflow-hidden border border-brand-border bg-brand-deep shadow-2xl h-[400px] md:h-[500px] group">
            <div className="absolute inset-0 bg-brand-dark z-0">
               <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d800000.0000000000!2d-112.56936353158021!3d41.4883495804368!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87547e2469d76377%3A0xc3f6064f20835f8d!2sLogan%2C%20UT!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" width="100%" height="100%" style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2) grayscale(0.7)' }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10"><div className="w-[220px] h-[220px] md:w-[280px] md:h-[280px] border-2 border-brand-green/40 bg-brand-green/5 rounded-full flex items-center justify-center animate-pulse"><div className="bg-brand-green text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-tighter">50 Mile Radius</div></div></div>
            <div className="absolute top-[52%] left-[49%] -translate-x-1/2 -translate-y-1/2 z-20"><div className="relative"><div className="absolute inset-0 w-8 h-8 bg-brand-gold rounded-full blur-md animate-ping opacity-75"></div><div className="relative w-4 h-4 bg-brand-gold rounded-full border-2 border-white shadow-lg"></div></div></div>
          </motion.div>
          <div className="space-y-8">
            <div className="dark-card p-8">
              <h3 className="text-2xl font-serif text-white mb-4 glow-gold">Primary Regions</h3>
              <ul className="grid grid-cols-2 gap-y-3 gap-x-6 text-white/70">
                {["Cache Valley", "Ogden", "Layton", "Salt Lake City", "Bountiful", "North Salt Lake", "Brigham City", "Tremonton", "Morgan", "Huntsville", "Garden City", "Franklin, ID"].map(city => (<li key={city} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-green" /><span className="text-sm md:text-base">{city}</span></li>))}
              </ul>
            </div>
            <div className="dark-card p-8">
              <h3 className="text-2xl font-serif text-white mb-4 glow-gold">Our Service Promise</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6">Not sure if you're within our range? Give us a call anyway! We often take on special projects and larger commercial displays outside our standard 75-mile radius.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={onQuote} className="flex-1 bg-brand-green text-white text-center py-3 rounded-lg font-bold hover:bg-brand-greenLight hover:text-brand-dark transition-all shadow-lg glow-green-box">Check My Zip Code</button>
                <a href="tel:5551234567" className="flex-1 border border-brand-border text-white text-center py-3 rounded-lg font-semibold hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4 text-brand-gold" /> (555) 123-4567
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// FAQ ACCORDION
// ==========================================
const faqData = [
  { q: "How much does professional Christmas light installation cost?", a: "Every home is unique! We offer free custom design consultations and provide transparent pricing based on your roofline, trees, and desired coverage." },
  { q: "Do I need to buy the lights or do you provide them?", a: "We provide everything — all commercial-grade LED lights, clips, timers, extension cords, and supplies are included in your package." },
  { q: "What happens if lights go out or get damaged?", a: "We offer free maintenance visits. If a bulb goes out or a storm damages your display, we'll fix it within 48 hours at no extra cost." },
  { q: "When do you take the lights down?", a: "We schedule takedown in January. Our crew carefully removes everything, labels it, and stores it in our climate-controlled facility." },
  { q: "How early should I book?", a: "We recommend booking by early October. Our calendar fills up fast — especially weekends in November!" },
];

const FAQItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-brand-border">
      <button onClick={() => setOpen(!open)} className="w-full flex justify-between items-center py-5 text-left group">
        <span className="text-lg font-medium text-white group-hover:text-brand-gold transition-colors pr-4">{q}</span>
        <ChevronDown className={`w-5 h-5 text-brand-gold flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
            <p className="pb-5 text-white/60 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ==========================================
// LIGHTING AREA PICKER
// ==========================================
const lightingAreas = [
  { label: "Rooflines", img: "https://images.pexels.com/photos/10636078/pexels-photo-10636078.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { label: "Roof Ridges", img: "https://images.pexels.com/photos/1472673/pexels-photo-1472673.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { label: "Trees", img: "https://images.pexels.com/photos/11787098/pexels-photo-11787098.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { label: "Landscapes", img: "https://images.pexels.com/photos/9333842/pexels-photo-9333842.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { label: "Commercial", img: "https://images.pexels.com/photos/19321919/pexels-photo-19321919.jpeg?auto=compress&cs=tinysrgb&w=400" },
];

const LightingAreaPicker = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (label: string) => setSelected((prev) => prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]);
  return (
    <div>
      <label className="block text-xs font-medium text-white/50 mb-3 uppercase tracking-wider">Click Which Areas You'd Like Lit Up</label>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
        {lightingAreas.map((area) => {
          const active = selected.includes(area.label);
          return (
            <button key={area.label} type="button" onClick={() => toggle(area.label)} className={`relative rounded-lg overflow-hidden border-2 transition-all duration-300 group focus:outline-none ${active ? 'border-brand-green shadow-[0_0_12px_rgba(56,161,105,0.4)] scale-[1.03]' : 'border-brand-border hover:border-white/30'}`}>
              <div className="aspect-square overflow-hidden"><img src={area.img} alt={area.label} loading="lazy" decoding="async" className={`w-full h-full object-cover transition-all duration-300 ${active ? 'brightness-110' : 'brightness-75 group-hover:brightness-100'}`} /></div>
              {active && <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-brand-green rounded-full flex items-center justify-center shadow-md"><CheckCircle2 className="w-3.5 h-3.5 text-white" /></div>}
              <div className={`absolute inset-x-0 bottom-0 py-1.5 text-center text-[10px] sm:text-xs font-semibold tracking-wide uppercase transition-colors ${active ? 'bg-brand-green/90 text-white' : 'bg-black/60 text-white/80'}`}>{area.label}</div>
            </button>
          );
        })}
      </div>
      {selected.length > 0 && <p className="text-brand-green text-xs mt-2.5 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" />Selected: {selected.join(', ')}</p>}
    </div>
  );
};

// ==========================================
// ANIMATION VARIANTS
// ==========================================
const heroStagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.4, delayChildren: 0.3 } } };
const logoReveal = { hidden: { opacity: 0, scale: 0.8, filter: 'blur(10px)' }, visible: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 1.2 } } };
const ctaReveal = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };
const proofReveal = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.8 } } };

// ==========================================
// MAIN APP
// ==========================================
export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'coverage'>('home');

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return; ticking = true;
      window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 50);
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page: 'home' | 'coverage') => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuoteClick = (e?: any) => {
    if (e?.preventDefault) e.preventDefault();
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="font-sans text-white bg-brand-dark overflow-x-hidden min-h-screen flex flex-col">
      {/* NAV */}
      <nav className={`fixed w-full z-50 transition-all duration-500 border-b ${isScrolled || currentPage !== 'home' ? 'glass-nav py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-brand-gold/10' : 'bg-transparent py-5 border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <button onClick={() => navigateTo('home')} className="flex items-center group py-1 text-left">
              <div className="md:hidden leading-none"><span className="block font-serif text-xl font-bold tracking-[0.12em] text-brand-gold glow-gold">EVERLIT</span><span className="block text-[8px] tracking-[0.32em] text-brand-gold/90 uppercase">Lighting Co.</span></div>
              <div className="hidden md:block"><EverlitLogo size="sm" /></div>
            </button>
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => navigateTo('home')} className={`text-sm font-medium transition-colors ${currentPage === 'home' ? 'text-brand-gold' : 'text-white/70 hover:text-brand-gold'}`}>Home</button>
              <button onClick={() => navigateTo('coverage')} className={`text-sm font-medium transition-colors ${currentPage === 'coverage' ? 'text-brand-gold' : 'text-white/70 hover:text-brand-gold'}`}>Coverage</button>
              {currentPage === 'home' && ['Services', 'Process', 'Compare', 'FAQ'].map(i => <a key={i} href={`#${i.toLowerCase()}`} className="text-sm font-medium text-white/70 hover:text-brand-gold">{i}</a>)}
              <button onClick={handleQuoteClick} className="bg-brand-green text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-brand-greenLight hover:text-brand-dark transition-all duration-300 glow-green-box">Get a Free Quote</button>
            </div>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white/80 hover:text-brand-gold p-2">{mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden fixed top-[72px] left-0 w-full z-40 glass-nav border-t border-brand-gold/10">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <button onClick={() => navigateTo('home')} className="block w-full text-left px-3 py-4 text-base font-medium text-white/80 border-b border-white/5">Home</button>
              <button onClick={() => navigateTo('coverage')} className="block w-full text-left px-3 py-4 text-base font-medium text-white/80 border-b border-white/5">Coverage</button>
              {currentPage === 'home' && ['Services', 'Process', 'Compare', 'FAQ'].map(i => <a key={i} href={`#${i.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-white/80 border-b border-white/5">{i}</a>)}
              <div className="mt-4 px-3"><button onClick={handleQuoteClick} className="block w-full text-center bg-brand-green text-white px-6 py-3 rounded-lg font-semibold">Get a Free Quote</button></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">
        {currentPage === 'home' ? (
          <>
            <section className="relative h-[100svh] min-h-[560px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
              <HeroVideo /><Snowfall /><div className="absolute inset-0 z-[1] bg-black/50 pointer-events-none" />
              <div className="relative z-20 max-w-4xl mx-auto px-5 text-center">
                <motion.div initial="hidden" animate="visible" variants={heroStagger} className="flex flex-col items-center">
                  <motion.div variants={logoReveal} className="mb-3 relative"><div className="absolute inset-0 blur-3xl bg-black/35 rounded-full scale-125" /><EverlitLogo size="xl" className="relative drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] [filter:drop-shadow(0_0_40px_rgba(212,168,67,0.45))]" /></motion.div>
                  <motion.p variants={ctaReveal} className="text-lg sm:text-xl md:text-2xl text-white/90 font-light mb-2">Full-Service Holiday Lighting</motion.p>
                  <motion.p variants={ctaReveal} className="text-sm sm:text-base md:text-lg text-white/60 mb-5 max-w-xl mx-auto">The best lights at the best price, with professional all-inclusive installation and storage.</motion.p>
                  <motion.div variants={ctaReveal} className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full">
                    <button onClick={handleQuoteClick} className="w-full sm:w-auto bg-brand-green text-white px-8 py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-brand-greenLight hover:text-brand-dark transition-all duration-300 shadow-[0_0_20px_rgba(56,161,105,0.4)] flex items-center justify-center gap-2">
                      Get My Free Quote <ArrowRight className="w-5 h-5" />
                    </button>
                    <a href="tel:5551234567" className="w-full sm:w-auto bg-black/50 backdrop-blur-md border-2 border-white/50 text-white px-8 py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                      <Phone className="w-5 h-5 text-brand-gold" /> (555) 123-4567
                    </a>
                  </motion.div>
                  <motion.div variants={proofReveal} className="mt-5 sm:mt-8 flex items-center justify-center gap-x-4 gap-y-2 sm:gap-6 text-white/50 text-xs sm:text-sm flex-wrap">
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-brand-green" /> Licensed & Insured</span>
                    <span className="hidden sm:block text-white/20">•</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-brand-green" /> 500+ Homes</span>
                    <span className="hidden sm:block text-white/20">•</span>
                    <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-brand-gold fill-brand-gold" /> 5-Star Rated</span>
                  </motion.div>
                </motion.div>
              </div>
            </section>
            <section className="bg-brand-deep py-10 border-y border-brand-border/50"><div className="max-w-7xl mx-auto px-4"><div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">{[{icon:Star,t:"Fully Insured",s:"Peace of mind"},{icon:Star,t:"Custom Design",s:"Tailored to you"},{icon:Lightbulb,t:"Pro Grade",s:"Commercial LED"},{icon:Calendar,t:"Takedown",s:"January removal"}].map((f,i)=>(<div key={i} className="flex flex-col items-center"><f.icon className="h-7 w-7 text-brand-gold mb-3"/><h3 className="text-white font-medium text-sm glow-gold">{f.t}</h3><p className="text-white/40 text-xs mt-1">{f.s}</p></div>))}</div></div></section>
            <section className="relative py-24 bg-gradient-to-b from-brand-dark to-brand-deep overflow-hidden"><Snowfall /><div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center"><motion.div initial={{opacity:0,x:-40}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.7}}><p className="text-brand-green font-semibold text-sm mb-3 uppercase">Why Everlit?</p><h2 className="text-4xl md:text-5xl font-serif mb-6">Want Amazing Lights But <span className="text-gradient">Don't Have Time?</span></h2><p className="text-white/60 text-lg mb-8">We handle everything — from design to takedown — so you can enjoy the magic of the season stress-free.</p><button onClick={handleQuoteClick} className="bg-brand-green text-white px-8 py-4 rounded-lg font-bold hover:bg-brand-greenLight hover:text-brand-dark transition-all group glow-green-box">We'd Love to Help You <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform"/></button></motion.div><div className="relative"><img src="https://images.pexels.com/photos/10636078/pexels-photo-10636078.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Lit house" className="rounded-2xl shadow-2xl w-full" /><div className="absolute -bottom-6 -left-6 bg-brand-green text-white px-6 py-4 rounded-xl shadow-xl glow-green-box"><p className="text-3xl font-bold">500+</p><p className="text-sm text-white/80">Homes Transformed</p></div></div></div></section>
            <section id="services" className="py-24 bg-brand-deep"><div className="max-w-7xl mx-auto px-4"><div className="text-center mb-16"><p className="text-brand-green font-semibold text-sm mb-3 uppercase">Our Services</p><h2 className="text-4xl md:text-5xl font-serif mb-4">All-Inclusive <span className="text-gradient">Holiday Lighting</span></h2></div><div className="grid md:grid-cols-3 gap-8">{[{icon:Home,t:"Residential",d:"Custom rooflines and window outlines.",img:"https://images.pexels.com/photos/10636078/pexels-photo-10636078.jpeg?auto=compress&cs=tinysrgb&w=600"},{icon:Building,t:"Commercial",d:"Festive displays for storefronts.",img:"https://images.pexels.com/photos/9333842/pexels-photo-9333842.jpeg?auto=compress&cs=tinysrgb&w=600"},{icon:Trees,t:"Landscape",d:"Bushes and trees brought to life.",img:"https://images.pexels.com/photos/19321919/pexels-photo-19321919.jpeg?auto=compress&cs=tinysrgb&w=600"}].map((s,i)=>(<motion.div key={i} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.5,delay:i*0.15}} className="group dark-card overflow-hidden"><div className="relative h-52 overflow-hidden"><div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-all z-10"/><img src={s.img} alt={s.t} className="w-full h-full object-cover group-hover:scale-110 transition-all"/></div><div className="p-7"><div className="flex items-center gap-3 mb-3"><s.icon className="w-5 h-5 text-brand-green"/><h3 className="text-xl font-serif">{s.t}</h3></div><p className="text-white/50 text-sm mb-5">{s.d}</p><button onClick={handleQuoteClick} className="text-brand-green font-semibold flex items-center text-sm hover:text-brand-greenLight transition-colors">Get a Quote <ChevronRight className="w-4 h-4 ml-1"/></button></div></motion.div>))}</div></div></section>
            <section id="process" className="py-24 bg-brand-dark"><Snowfall/><div className="max-w-7xl mx-auto px-4"><div className="text-center mb-16"><h2 className="text-4xl md:text-5xl font-serif">Dream Lights in <span className="text-gradient">Three Easy Steps</span></h2></div><div className="grid md:grid-cols-3 gap-8">{[{s:"01",icon:Lightbulb,t:"Design Consultation",d:"Custom lighting plan tailored to your home."},{s:"02",icon:Wrench,t:"Professional Installation",d:"Insured crew installs everything perfectly."},{s:"03",icon:Calendar,t:"Removal & Storage",d:"Careful pack-up and off-season storage."}].map((item,i)=>(<motion.div key={i} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.5}} className="dark-card p-8 text-center"><div className="text-6xl font-serif font-bold text-brand-green/20 mb-4">{item.s}</div><div className="w-16 h-16 bg-brand-green/15 rounded-2xl flex items-center justify-center mx-auto mb-5 text-brand-green"><item.icon className="w-7 h-7"/></div><h3 className="text-xl font-serif mb-3">{item.t}</h3><p className="text-white/50 text-sm">{item.d}</p></motion.div>))}</div></div></section>
            <section id="compare" className="py-24 bg-brand-deep"><div className="max-w-5xl mx-auto px-4 text-center mb-16"><h2 className="text-4xl md:text-5xl font-serif">How Everlit <span className="text-gradient">Compares</span></h2></div><motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="dark-card overflow-hidden max-w-5xl mx-auto"><div className="overflow-x-auto"><table className="w-full text-sm text-center"><thead><tr className="border-b border-brand-border"><th className="text-left p-4 text-white/40">Feature</th><th className="p-4 text-white/40">Handyman</th><th className="p-4 text-white/40">Other Companies</th><th className="p-4 text-brand-gold font-bold">Everlit</th></tr></thead><tbody>{["Free Design", "Supplies Included", "Warrantied", "Free Maintenance", "Storage Included", "Pro LEDs"].map((f,i)=>(<tr key={i} className="border-b border-brand-border/50 hover:bg-white/[0.02] transition-colors"><td className="p-4 text-left text-white/70 font-medium">{f}</td><td className="p-4"><XCircle className="w-5 h-5 text-red-400/60 mx-auto"/></td><td className="p-4">{i<2?<CheckCircle2 className="w-5 h-5 text-white/30 mx-auto"/>:<XCircle className="w-5 h-5 text-red-400/60 mx-auto"/>}</td><td className="p-4"><CheckCircle2 className="w-5 h-5 text-brand-green mx-auto"/></td></tr>))}</tbody></table></div></motion.div></section>
            <section id="faq" className="py-24 bg-brand-deep"><div className="max-w-3xl mx-auto px-4"><div className="text-center mb-16"><h2 className="text-4xl md:text-5xl font-serif">Frequently Asked <span className="text-gradient">Questions</span></h2></div><div className="dark-card p-6 md:p-10">{faqData.map((faq,i)=><FAQItem key={i} q={faq.q} a={faq.a}/>)}</div></div></section>
            <section id="quote" className="py-24 bg-brand-dark"><Snowfall/><div className="max-w-7xl mx-auto px-4"><motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-center mb-12"><h2 className="text-4xl md:text-5xl font-serif">Ready to Make Your Home <span className="text-gradient">The Talk of the Neighborhood?</span></h2><p className="text-white/50 text-lg mt-4">Fill out the form below for a custom quote.</p></motion.div><div className="dark-card overflow-hidden flex flex-col lg:flex-row max-w-5xl mx-auto"><div className="lg:w-2/5 p-10 bg-brand-surface border-b lg:border-b-0 lg:border-r border-brand-border"><EverlitLogo size="md" className="mb-8" /><div className="space-y-6">{[{icon:Phone,l:"Call Us",v:"(555) 123-4567"},{icon:Mail,l:"Email",v:"info@everlitlighting.com"},{icon:MapPin,l:"Service Area",v:"Greater Metro Area"}].map((item,i)=>(<div key={i} className="flex items-center gap-4"><div className="w-12 h-12 bg-brand-dark border border-brand-border rounded-xl flex items-center justify-center text-brand-green"><item.icon className="w-5 h-5" /></div><div><p className="text-xs text-white/40 uppercase tracking-wider mb-0.5">{item.l}</p><p className="text-white font-medium">{item.v}</p></div></div>))}</div></div><div className="lg:w-3/5 p-10"><form className="space-y-5" onSubmit={(e)=>e.preventDefault()}><div className="grid md:grid-cols-2 gap-5"><div><label className="block text-xs font-medium text-white/50 mb-2 uppercase tracking-wider">First Name</label><input type="text" className="input-dark" placeholder="John" /></div><div><label className="block text-xs font-medium text-white/50 mb-2 uppercase tracking-wider">Last Name</label><input type="text" className="input-dark" placeholder="Doe" /></div></div><div className="grid md:grid-cols-2 gap-5"><div><label className="block text-xs font-medium text-white/50 mb-2 uppercase tracking-wider">Email</label><input type="email" className="input-dark" placeholder="john@example.com" /></div><div><label className="block text-xs font-medium text-white/50 mb-2 uppercase tracking-wider">Phone</label><input type="tel" className="input-dark" placeholder="(555) 000-0000" /></div></div><div><label className="block text-xs font-medium text-white/50 mb-2 uppercase tracking-wider">Property Address</label><input type="text" className="input-dark" placeholder="123 Main St, City, State" /></div><LightingAreaPicker /><div><label className="block text-xs font-medium text-white/50 mb-2 uppercase tracking-wider">Additional Details</label><textarea rows={3} className="textarea-dark" placeholder="Tell us about your vision..."></textarea></div><button type="button" className="w-full bg-brand-green text-white py-4 rounded-lg font-bold text-lg hover:bg-brand-greenLight hover:text-brand-dark transition-all duration-300 glow-green-box glow-pulse flex items-center justify-center gap-2"><Sparkles className="w-5 h-5" /> Get My Free Quote</button></form></div></div></div></section>
          </>
        ) : (
          <ServiceAreas onQuote={handleQuoteClick} />
        )}
      </main>
      <footer className="bg-brand-dark pt-16 pb-8 border-t border-brand-border/50 text-white"><div className="max-w-7xl mx-auto px-4"><div className="grid md:grid-cols-4 gap-12 mb-12"><div><EverlitLogo size="md" className="mb-6" /><p className="text-white/40 text-sm leading-relaxed">Premium holiday lighting installations. We handle every detail so you never have to lift a finger.</p></div><div><h4 className="font-serif text-lg mb-6 text-white">Quick Links</h4><ul className="space-y-3 text-sm text-white/40"><li><button onClick={()=>navigateTo('home')} className="hover:text-brand-green">Home</button></li><li><button onClick={()=>navigateTo('coverage')} className="hover:text-brand-green">Coverage</button></li>{['Services', 'Process', 'Compare', 'FAQ'].map(l=>(<li key={l}><a href={`#${l.toLowerCase()}`} onClick={(e)=>{if(currentPage!=='home'){e.preventDefault();navigateTo('home');setTimeout(()=>document.getElementById(l.toLowerCase())?.scrollIntoView({behavior:'smooth'}),100);}}} className="hover:text-brand-green">{l}</a></li>))}</ul></div><div><h4 className="font-serif text-lg mb-6 text-white">Services</h4><ul className="space-y-3 text-sm text-white/40"><li><a href="#services" className="hover:text-brand-green transition-colors">Residential Lighting</a></li><li><a href="#services" className="hover:text-brand-green transition-colors">Commercial Displays</a></li><li><a href="#services" className="hover:text-brand-green transition-colors">Landscape & Trees</a></li><li><a href="#services" className="hover:text-brand-green transition-colors">Event Lighting</a></li></ul></div><div><h4 className="font-serif text-lg mb-6 text-white">Connect</h4><ul className="space-y-3 text-sm text-white/40"><li className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-green/60" /> (555) 123-4567</li><li className="flex items-center gap-2"><Mail className="w-4 h-4 text-brand-green/60" /> info@everlitlighting.com</li></ul></div></div><div className="border-t border-brand-border/50 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/30"><p>&copy; {new Date().getFullYear()} Everlit Lighting Co. All rights reserved.</p></div></div></footer>
    </div>
  );
}
