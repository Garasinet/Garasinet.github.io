/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Wifi, 
  Zap, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  ArrowRight,
  ChevronRight,
  Signal,
  CheckCircle2,
  Users,
  Sun,
  Moon
} from "lucide-react";
import React, { useState, type ReactNode, useEffect } from "react";

const APP_NAME = "Garasi Net";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showSkeletons, setShowSkeletons] = useState(false);
  const [progress, setProgress] = useState(0);

  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    }
    return "light";
  });

  useEffect(() => {
    const start = Date.now();
    const duration = 1500;
    
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const nextProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(nextProgress);
      
      if (nextProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setLoading(false);
          // Briefly show skeletons as real data "populates"
          setShowSkeletons(true);
          setTimeout(() => setShowSkeletons(false), 800);
        }, 200);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <div className="min-h-screen font-sans selection:bg-brand-primary/10 selection:text-brand-primary scroll-smooth">
      {/* Smooth Top Progress Bar */}
      {loading && (
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="fixed top-0 left-0 h-[3px] bg-brand-primary z-[110] shadow-[0_0_10px_var(--color-brand-primary)]"
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
        />
      )}

      <AnimatePresence mode="wait">
        {loading && <GlobalLoader key="loader" progress={progress} />}
      </AnimatePresence>
      
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          <Hero />
          <Stats />
          <Services />
          {showSkeletons ? <PricingSkeleton /> : <Pricing />}
          <Testimonials />
          <Contact theme={theme} />
          <Footer />
          <LatencyIndicator />
        </motion.div>
      )}
    </div>
  );
}

function PricingSkeleton() {
  return (
    <section className="py-32 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <div className="skeleton h-10 w-64 mx-auto" />
          <div className="skeleton h-4 w-96 mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card-polish p-8 bg-container border-border-subtle flex flex-col gap-6">
              <div className="skeleton h-4 w-12" />
              <div className="skeleton h-10 w-32" />
              <div className="skeleton h-8 w-40" />
              <div className="space-y-3 mt-4">
                {[...Array(4)].map((_, j) => (
                  <div key={j} className="skeleton h-3 w-full" />
                ))}
              </div>
              <div className="skeleton h-12 w-full mt-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GlobalLoader({ progress }: { progress: number; key?: string }) {
  return (
    <motion.div 
      exit={{ opacity: 0, scale: 1.1 }}
      className="fixed inset-0 z-[100] bg-surface flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Tech Net */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(var(--color-brand-primary) 1.5px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative w-full max-w-sm flex flex-col items-center">
        {/* Animated Scene */}
        <div className="h-48 w-full relative flex items-center justify-center mb-8">
          {/* Iron Pole */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute left-4 bottom-12 flex flex-col items-center"
          >
            <div className="w-2.5 h-20 bg-slate-400 dark:bg-slate-700 rounded-t-sm" />
            <div className="w-6 h-1.5 bg-slate-300 dark:bg-slate-800" />
            {/* Pole Light */}
            <div className="absolute top-2 -right-1 w-2 h-2 bg-brand-primary rounded-full animate-ping" />
          </motion.div>

          {/* Router / WiFi Model */}
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="relative z-10 w-24 h-24 bg-container rounded-3xl border-2 border-brand-primary/30 flex items-center justify-center shadow-2xl shadow-blue-500/10"
          >
             <div className="relative">
                <Wifi className="w-12 h-12 text-brand-primary" />
                {/* Signal Waves Animation */}
                <motion.div 
                  animate={{ scale: [1, 1.3], opacity: [0.5, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="absolute inset-0 bg-brand-primary/20 rounded-full"
                />
             </div>
          </motion.div>

          {/* Fiber Cable Installation Path */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <motion.path 
              d="M 40 120 L 160 120"
              fill="transparent"
              stroke="var(--color-brand-primary)"
              strokeWidth="3"
              strokeDasharray="120"
              initial={{ strokeDashoffset: 120 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ delay: 0.8, duration: 1, ease: "easeInOut" }}
            />
            {/* Light Pulse traveling through cable */}
            <motion.circle 
              r="4"
              fill="white"
              animate={{ 
                cx: [40, 160],
                opacity: [0, 1, 0] 
              }}
              transition={{ delay: 0.8, repeat: Infinity, duration: 1, ease: "linear" }}
              style={{ filter: 'blur(1px)' }}
            />
          </svg>
        </div>

        {/* Loading Progress Info */}
        <div className="text-center space-y-4">
          <div className="relative inline-block">
            <h2 className="text-2xl font-black italic tracking-tighter text-text-main uppercase">
              GARASI<span className="text-brand-primary">NET</span>
            </h2>
            <div className="absolute -bottom-1 left-0 h-0.5 bg-brand-primary transition-all duration-75" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-[10px] font-black text-brand-primary uppercase tracking-[0.5em] animate-pulse">
            Configuring Fiber Node...
          </p>
        </div>
      </div>

      {/* Decorative Floating Nodes */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-brand-primary/20 rounded-full"
          animate={{ 
            y: [0, -100], 
            x: [0, (i % 2 === 0 ? 50 : -50)],
            opacity: [0, 0.5, 0] 
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 3 + i, 
            delay: i * 0.5 
          }}
          style={{ 
            left: `${15 + (i * 15)}%`, 
            bottom: '-10px' 
          }}
        />
      ))}
    </motion.div>
  );
}

function Navbar({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll to change navbar opacity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "py-3 bg-surface/80 backdrop-blur-md border-b border-border-subtle" : "py-5 bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-1.5 sm:gap-2 group cursor-pointer">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-brand-primary flex items-center justify-center shadow-lg shadow-blue-200 dark:shadow-none group-hover:scale-110 transition-transform">
            <Wifi className="text-white w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span className="text-lg sm:text-xl font-black tracking-tighter text-text-main uppercase italic">
            GARASI<span className="text-brand-primary">NET</span>
          </span>
        </div>
        
        <div className="hidden lg:flex items-center gap-8">
          <NavLink href="#home">Beranda</NavLink>
          <NavLink href="#services">Layanan</NavLink>
          <NavLink href="#pricing">Paket</NavLink>
          <NavLink href="#contact">Kontak</NavLink>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={toggleTheme}
            className="flex items-center justify-center p-2 rounded-full bg-container text-text-alt hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-90 border border-border-subtle"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-500" />
            ) : (
              <Moon className="w-4 h-4 text-blue-600" />
            )}
            <span className="text-[10px] font-black uppercase tracking-widest hidden md:inline ml-2">{theme === "dark" ? "Bright" : "Dark"}</span>
          </button>
          <button 
            onClick={() => {
              const target = document.getElementById('package-30mbps');
              if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
            className="px-4 py-2 sm:px-6 sm:py-2.5 rounded-full bg-slate-900 dark:bg-brand-primary text-white text-[10px] sm:text-xs font-black transition-all hover:opacity-90 active:scale-95 shadow-lg shadow-slate-200 dark:shadow-none uppercase tracking-widest italic group overflow-hidden relative">
            <span className="relative z-10">Berlangganan</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const prefetchSection = () => {
    // Section pre-warming for content-visibility: auto
    if (href.startsWith('#')) {
      const targetId = href.substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        // Momentarily force visibility to trigger browser layout/rendering calculation
        target.style.contentVisibility = 'visible';
        setTimeout(() => {
          target.style.contentVisibility = '';
        }, 100);
      }
    }
  };

  return (
    <a 
      href={href} 
      onMouseEnter={prefetchSection}
      onFocus={prefetchSection}
      className="text-sm font-bold text-text-alt hover:text-brand-primary transition-colors relative group uppercase tracking-widest"
    >
      {children}
    </a>
  );
}

function Hero() {
  const [ping, setPing] = useState(15);
  const [history, setHistory] = useState(Array(15).fill(60)); // Reduced elements for performance
  
  const [isTesting, setIsTesting] = useState(false);
  const [testPhase, setTestPhase] = useState<'idle' | 'ping' | 'download' | 'upload' | 'complete'>('idle');
  const [downloadSpeed, setDownloadSpeed] = useState(0);
  const [uploadSpeed, setUploadSpeed] = useState(0);
  const [testPing, setTestPing] = useState(0);
  const [currentSpeedDisplay, setCurrentSpeedDisplay] = useState(0);

  useEffect(() => {
    if (isTesting) return;
    
    const interval = setInterval(() => {
      const newPing = Math.floor(Math.random() * 8) + 12;
      setPing(newPing);
      
      setHistory(prev => {
        const val = 100 - ((newPing - 12) * 5 + 35);
        return [...prev.slice(1), val];
      });
    }, 400); // Throttled update rate for smoother performance
    return () => clearInterval(interval);
  }, [isTesting]);

  const startSpeedTest = async () => {
    setIsTesting(true);
    setTestPhase('ping');
    setDownloadSpeed(0);
    setUploadSpeed(0);
    setCurrentSpeedDisplay(0);

    await new Promise(r => setTimeout(r, 1200));
    setTestPing(Math.floor(Math.random() * 5) + 8);
    setTestPhase('download');

    let dl = 0;
    const dlTarget = Math.floor(Math.random() * 50) + 150;
    const dlInterval = setInterval(() => {
      dl += (dlTarget - dl) * 0.15;
      setCurrentSpeedDisplay(Math.round(dl * 10) / 10);
    }, 80); // Throttled UI refresh
    await new Promise(r => setTimeout(r, 2000));
    clearInterval(dlInterval);
    setDownloadSpeed(dlTarget);
    setTestPhase('upload');

    let ul = 0;
    const ulTarget = Math.floor(Math.random() * 30) + 80;
    const ulInterval = setInterval(() => {
      ul += (ulTarget - ul) * 0.15;
      setCurrentSpeedDisplay(Math.round(ul * 10) / 10);
    }, 80);
    await new Promise(r => setTimeout(r, 2000));
    clearInterval(ulInterval);
    setUploadSpeed(ulTarget);
    setTestPhase('complete');
  };

  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden bg-surface transition-colors duration-500 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-extrabold uppercase tracking-widest">
            Tercepat di Kelasnya
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-text-main tracking-tight uppercase italic">
            Koneksi Stabil <br/> <span className="text-brand-primary">Tanpa Batas</span>
          </h1>
          <p className="text-lg text-text-alt max-w-md leading-relaxed font-semibold">
            Internet fiber optic ultra-cepat untuk kebutuhan gaming, streaming, hingga produktivitas kerja dari rumah.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href="#coverage" className="button-primary uppercase tracking-widest text-center relative group overflow-hidden">
              <span className="relative z-10">Cek Area</span>
              <div className="absolute inset-0 bg-white/10 translate-y-full hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a href="#pricing" className="button-secondary uppercase tracking-widest text-center flex flex-col items-center justify-center py-2 text-wrap">
              <span className="text-[10px] text-brand-primary font-black animate-pulse">FREE REGISTRASI</span>
              <span className="leading-none text-xs sm:text-base">Lihat Paket</span>
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative group"
        >
          {/* Static decoration for better performance */}
          <div className="absolute -inset-1 bg-linear-to-r from-brand-primary/10 to-blue-400/10 rounded-[32px] blur-lg pointer-events-none" />
          
          <div className="relative z-10 card-polish p-5 sm:p-7 overflow-hidden border-brand-primary/20 min-h-[420px] flex flex-col">
            <div className="absolute inset-x-0 top-0 bg-linear-to-b from-brand-primary/10 via-transparent to-transparent h-1/2 w-full animate-[scan_4s_linear_infinite] pointer-events-none opacity-40" />
            
            <div className="space-y-6 relative flex-1 flex flex-col">
              <div className="flex items-center justify-between border-b border-border-subtle/30 pb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isTesting ? 'bg-orange-500 animate-pulse' : 'bg-brand-primary animate-ping'}`} />
                  <span className="text-xs font-black text-text-main uppercase tracking-[0.2em]">
                    {isTesting ? 'Speed Test' : 'Live Data'}
                  </span>
                </div>
                <div className="flex flex-col items-end">
                  <span className={`px-2 py-0.5 ${isTesting ? 'bg-orange-500/10 text-orange-500' : 'bg-green-500/10 text-green-500'} text-[8px] font-black rounded border border-current/20 uppercase`}>
                    ● {isTesting ? 'Test' : 'Feed'}
                  </span>
                </div>
              </div>

              <div className="flex-1 bg-slate-950/5 dark:bg-slate-950/60 rounded-xl border border-border-subtle/20 relative overflow-hidden flex flex-col items-center justify-center">
                {!isTesting ? (
                  <>
                    <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-full h-px bg-white absolute" style={{ top: `${(i + 1) * 20}%` }} />
                      ))}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-between px-2">
                      {history.map((h, i) => (
                        <motion.div 
                          key={i}
                          initial={false}
                          animate={{ height: `${h}%`, opacity: (i / history.length) * 0.8 + 0.2 }}
                          transition={{ type: "tween", duration: 0.3 }}
                          className={`w-2 sm:w-2.5 rounded-full will-change-[height,opacity] ${i === history.length - 1 ? "bg-brand-primary" : "bg-brand-primary/30"}`}
                        >
                          {i === history.length - 1 && <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_white]" />}
                        </motion.div>
                      ))}
                    </div>
                    <button 
                      onClick={startSpeedTest}
                      className="absolute bottom-4 bg-brand-primary text-white text-[9px] font-black px-5 py-2 rounded-lg uppercase tracking-wider transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20"
                    >
                      Start Test
                    </button>
                  </>
                ) : (
                  <div className="w-full text-center py-4">
                    <div className="relative inline-flex items-center justify-center mb-4">
                      <svg className="w-32 h-32 transform -rotate-90">
                        <circle cx="64" cy="64" r="58" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="6" fill="transparent" />
                        <motion.circle 
                          cx="64" cy="64" r="58" 
                          stroke="currentColor" 
                          strokeWidth="6" 
                          fill="transparent"
                          strokeDasharray="364"
                          animate={{ strokeDashoffset: 364 - (364 * Math.min(currentSpeedDisplay / 250, 1)) }}
                          transition={{ type: "tween", duration: 0.1 }}
                          className="text-brand-primary"
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                         <span className="text-3xl font-black text-text-main tabular-nums italic">{currentSpeedDisplay.toFixed(0)}</span>
                         <span className="text-[8px] font-black text-brand-primary uppercase mt-1 tracking-widest">Mbps</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3 px-6">
                      <div className="text-center">
                        <p className="text-[8px] text-text-alt uppercase font-bold">Ping</p>
                        <p className="text-sm font-black text-brand-primary italic">{testPing || '--'} <span className="text-[10px] opacity-70">ms</span></p>
                      </div>
                      <div className="text-center">
                        <p className="text-[8px] text-text-alt uppercase font-bold">Down</p>
                        <p className="text-sm font-black text-brand-primary italic">{downloadSpeed ? Math.round(downloadSpeed) : (testPhase === 'download' ? Math.round(currentSpeedDisplay) : '--')}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[8px] text-text-alt uppercase font-bold">Up</p>
                        <p className="text-sm font-black text-brand-primary italic">{uploadSpeed ? Math.round(uploadSpeed) : (testPhase === 'upload' ? Math.round(currentSpeedDisplay) : '--')}</p>
                      </div>
                    </div>

                    {testPhase === 'complete' && (
                      <button onClick={() => setIsTesting(false)} className="mt-4 text-brand-primary text-[9px] font-black uppercase tracking-widest hover:underline">
                        Close
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-surface rounded-xl border border-border-subtle/50 flex flex-col items-center justify-center text-center">
                  <p className="text-[8px] text-text-alt font-black uppercase tracking-widest mb-0.5">Node</p>
                  <span className="text-lg font-black text-brand-primary italic">JKT-01</span>
                </div>
                <div className="p-3 bg-surface rounded-xl border border-border-subtle/50 flex flex-col items-center justify-center text-center">
                  <p className="text-[8px] text-text-alt font-black uppercase tracking-widest mb-0.5">Media</p>
                  <span className="text-lg font-black text-text-main italic tracking-tighter uppercase font-mono">FIBER</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { label: "Speed Maksimal", value: "1 Gbps", icon: Zap },
    { label: "Uptime Garansi", value: "99.9%", icon: Clock },
    { label: "Teknisi Siaga", value: "24/7", icon: ShieldCheck },
    { label: "Pelanggan Puas", value: "2,500+", icon: Users },
  ];

  return (
    <section className="py-12 border-y border-border-subtle bg-surface transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center sm:text-left">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            className="flex flex-col sm:flex-row items-center sm:space-x-6 justify-center"
          >
            <div className="hidden sm:flex w-12 h-12 rounded-full bg-container items-center justify-center text-brand-primary">
              <stat.icon size={20} />
            </div>
            <div>
              <p className="text-3xl font-extrabold text-text-main tracking-tighter uppercase italic">{stat.value}</p>
              <p className="text-[10px] text-text-alt uppercase font-bold tracking-widest">{stat.label}</p>
            </div>
            {i < stats.length - 1 && <div className="hidden lg:block w-px h-10 bg-border-subtle ml-auto"></div>}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const highlights = [
    {
      title: "Fiber Optic",
      desc: "Teknologi kabel serat optik terbaru untuk kestabilan tanpa hambatan cuaca.",
      icon: Wifi
    },
    {
      title: "Tanpa Batas Kuota",
      desc: "Download & Streaming sepuasnya tanpa takut FUP (Fair Usage Policy).",
      icon: Globe
    },
    {
      title: "Keamanan Terjamin",
      desc: "Dilengkapi dengan sistem proteksi jaringan tingkat perusahaan.",
      icon: ShieldCheck
    }
  ];

  return (
    <section id="services" className="py-32 px-6 bg-container transition-colors duration-500 scroll-mt-20 [content-visibility:auto]">
      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-20 space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-text-main tracking-tight uppercase italic underline decoration-brand-primary decoration-4 underline-offset-8">Kenapa Memilih Kami?</h2>
          <p className="text-text-alt max-w-2xl mx-auto text-lg leading-relaxed font-bold">
            Kami memberikan pengalaman internet yang melegakan tanpa distraksi teknis.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5, borderColor: "var(--color-brand-primary)" }}
              className="p-10 card-polish border border-transparent shadow-none hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <div className="w-16 h-16 rounded-3xl bg-surface flex items-center justify-center text-brand-primary mb-8 border border-border-subtle mx-auto shadow-sm">
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-extrabold text-text-main mb-4 uppercase tracking-tighter italic">{item.title}</h3>
              <p className="text-text-alt leading-relaxed font-semibold">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Basic",
      speed: "30 Mbps",
      price: "100.000",
      originalPrice: "150.000",
      features: ["Unlimited Kuota", "Fiber Connect", "24/7 Support", "Free Registrasi"],
      highlight: true
    },
    {
      name: "Value",
      speed: "40 Mbps",
      price: "120.000",
      originalPrice: "170.000",
      features: ["Unlimited Kuota", "Fiber Connect", "Faster Latency", "Support Prioritas", "Free Registrasi"],
      highlight: false
    },
    {
      name: "Performance",
      speed: "50 Mbps",
      price: "220.000",
      features: ["Unlimited Kuota", "Ideal for Gaming", "Stable Streaming", "Priority Onboarding", "Free Registrasi"],
      highlight: false
    },
    {
      name: "Elite",
      speed: "60 Mbps",
      price: "330.000",
      features: ["Unlimited Kuota", "Dedicated Bandwidth", "Elite Security", "Instant Support", "Free Registrasi"],
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="py-32 px-6 relative bg-surface transition-colors duration-500 scroll-mt-20 [content-visibility:auto]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-text-main tracking-tight uppercase italic underline decoration-brand-primary decoration-4 underline-offset-8">Paket Internet Pilihan</h2>
          <div className="inline-block px-4 py-1.5 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-brand-primary text-xs font-black uppercase tracking-widest animate-bounce mb-4">
            PROMO KHUSUS: FREE REGISTRASI UNTUK SEMUA PAKET
          </div>
          <p className="text-text-alt max-w-2xl mx-auto font-bold text-lg">
            Pilih paket yang sesuai dengan gaya hidup digital Anda.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              id={plan.speed === "30 Mbps" ? "package-30mbps" : undefined}
              className={`relative p-8 card-polish flex flex-col hover:border-brand-primary transition-all duration-300 ${plan.highlight ? "ring-2 ring-brand-primary border-transparent" : "border-border-subtle"}`}
            >
              {plan.highlight && (
                <div className="absolute top-0 right-6 -translate-y-1/2 px-4 py-1.5 rounded-full bg-brand-primary text-white text-[8px] font-extrabold uppercase tracking-widest italic shadow-xl">
                  Best Value
                </div>
              )}
              <div className="mb-6">
                <div className="text-text-alt font-extrabold mb-1 uppercase tracking-widest text-[8px]">{plan.name}</div>
                <div className="text-4xl font-extrabold text-brand-primary mb-2 italic tracking-tighter">{plan.speed}</div>
                
                {plan.originalPrice && (
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-[7px] font-bold text-text-alt uppercase opacity-50">IDR</span>
                    <span className="text-sm font-bold text-text-alt line-through opacity-50 italic">{plan.originalPrice}</span>
                  </div>
                )}

                <div className="flex items-baseline gap-2">
                  <span className="text-[8px] font-extrabold text-text-alt font-mono italic">IDR</span>
                  <span className="text-4xl font-extrabold text-text-main italic tracking-tighter">{plan.price}</span>
                  <span className="text-text-alt text-[10px] font-bold uppercase tracking-widest">/bln</span>
                </div>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feat, idx) => (
                  <div key={idx} className={`flex items-center gap-3 text-text-alt text-[10px] font-extrabold uppercase tracking-widest ${feat === "Free Registrasi" ? "text-brand-primary" : ""}`}>
                    <CheckCircle2 className={`w-4 h-4 shrink-0 opacity-80 ${feat === "Free Registrasi" ? "text-brand-primary" : "text-brand-primary"}`} />
                    {feat}
                  </div>
                ))}
              </div>

              <button 
                onClick={() => {
                  const contact = document.getElementById('contact');
                  if (contact) contact.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`w-full py-4 rounded-xl font-extrabold uppercase tracking-widest transition-all active:scale-95 shadow-lg ${plan.highlight ? "bg-brand-primary text-white hover:opacity-90 shadow-blue-500/20" : "bg-container text-text-main hover:bg-slate-200 dark:hover:bg-slate-700 border border-border-subtle"}`}>
                Pilih Paket
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    {
      name: "Budi Santoso",
      role: "Freelancer",
      content: "Sejak ganti ke Garasi Net, kerja remot jadi makin lancar. Ping buat meeting online sangat stabil!",
      avatar: "https://picsum.photos/seed/p1/100/100"
    },
    {
      name: "Siska Amelia",
      role: "Pemilik Kafe",
      content: "Pelanggan makin betah nongkrong karena WiFi-nya kenceng. Gak pernah komplain lagi.",
      avatar: "https://picsum.photos/seed/p2/100/100"
    },
    {
      name: "Adit Junaedi",
      role: "Gamer",
      content: "Buat push rank aman banget, packet loss nol! Rekomen buat yang cari internet gaming.",
      avatar: "https://picsum.photos/seed/p3/100/100"
    }
  ];

  return (
    <section className="py-32 px-6 bg-container transition-colors duration-500 [content-visibility:auto]">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-text-main mb-20 tracking-tight underline decoration-brand-primary decoration-4 underline-offset-8 uppercase italic">Apa Kata Mereka?</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-10 card-polish text-left bg-surface border-border-subtle"
            >
              <p className="text-text-alt leading-relaxed mb-10 italic font-extrabold text-lg">
                "{item.content}"
              </p>
              <div className="flex items-center gap-5">
                <img 
                  src={item.avatar} 
                  alt={item.name} 
                  width="56"
                  height="56"
                  className="w-14 h-14 rounded-full ring-4 ring-container dark:ring-slate-800 shadow-xl object-cover" 
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div>
                  <div className="font-black text-text-main uppercase tracking-tighter text-lg italic">{item.name}</div>
                  <div className="text-[10px] text-brand-primary font-black uppercase tracking-widest border-b border-brand-primary inline-block">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ theme }: { theme: string }) {
  const [isFormDark, setIsFormDark] = useState(theme === 'dark');

  useEffect(() => {
    setIsFormDark(theme === 'dark');
  }, [theme]);

  const toggleFormTheme = () => setIsFormDark(!isFormDark);

  return (
    <section id="contact" className="py-32 px-6 bg-surface transition-colors duration-500 scroll-mt-20 [content-visibility:auto]">
      <div className="max-w-5xl mx-auto card-polish p-10 md:p-20 relative overflow-hidden bg-container border-border-subtle shadow-2xl transition-colors duration-500">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-primary/5 rounded-full blur-[100px] -z-10" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] -z-10" />

        <div className="flex flex-col gap-12 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left space-y-4">
              <h2 className="text-4xl md:text-5xl font-black text-text-main tracking-tight italic uppercase underline decoration-brand-primary decoration-4 underline-offset-8">Hubungi Kami</h2>
              <p className="text-text-alt text-lg leading-relaxed font-extrabold italic max-w-xl">
                Silakan isi formulir di bawah ini. Tim kami akan segera menghubungi Anda.
              </p>
            </div>
            
            <button 
              onClick={toggleFormTheme}
              className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-surface border border-border-subtle hover:border-brand-primary transition-all group active:scale-95 shadow-sm"
            >
              <div className="p-2 rounded-xl bg-container text-brand-primary group-hover:scale-110 transition-transform">
                {isFormDark ? <Sun size={16} /> : <Moon size={16} />}
              </div>
              <div className="text-left">
                <p className="text-[8px] font-black uppercase tracking-[0.2em] text-text-alt">Form Theme</p>
                <p className="text-xs font-black uppercase text-text-main">{isFormDark ? 'Bright Mode' : 'Dark Mode'}</p>
              </div>
            </button>
          </div>

          <div className="w-full flex justify-center">
            <div className={`w-full max-w-[640px] aspect-[640/900] sm:aspect-[640/812] relative bg-white rounded-2xl overflow-hidden shadow-inner border border-border-subtle transition-all duration-700 ${isFormDark ? 'bg-[#1a1a1a]' : 'bg-white'}`}>
              <iframe 
                src="https://docs.google.com/forms/d/e/1FAIpQLSdkGzkLTtRIW8Ags6PmrwJI6pPASvqEnxmmiOiCxF80VNNkRQ/viewform?embedded=true" 
                className="absolute inset-0 w-full h-full transition-all duration-700"
                style={{ 
                  filter: isFormDark ? 'invert(90%) hue-rotate(180deg) brightness(1) contrast(1.1)' : 'none',
                  backgroundColor: 'transparent'
                }}
                frameBorder="0" 
                marginHeight={0} 
                marginWidth={0}
                title="Google Form"
              >
                Memuat…
              </iframe>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 pt-8 border-t border-border-subtle/30">
            <ContactInfo icon={Phone} label="Hotline info" value="-" />
            <ContactInfo icon={Mail} label="Digital Support">
              <a 
                href="https://creator.voiceflow.com/share/69d6ec617fafcf0053568e8b/development" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block px-6 py-2.5 bg-brand-primary text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:scale-105 active:scale-95 transition-all italic shadow-lg shadow-blue-500/20 text-center"
              >
                Hubungi cs
              </a>
            </ContactInfo>
            <ContactInfo icon={MapPin} label="Headquarter" value="-" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfo({ icon: Icon, label, value, children }: { icon: any; label: string; value?: string; children?: ReactNode }) {
  return (
    <div className="flex items-center gap-6 group">
      <div className="w-16 h-16 rounded-2xl bg-surface flex items-center justify-center text-brand-primary border border-border-subtle shrink-0 shadow-sm group-hover:scale-110 transition-all group-hover:border-brand-primary">
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <div className="text-[10px] text-text-alt uppercase tracking-[0.2em] mb-2 font-black">{label}</div>
        {children ? children : (
          <div className="font-extrabold text-lg text-text-main tracking-tighter transition-colors group-hover:text-brand-primary">{value}</div>
        )}
      </div>
    </div>
  );
}function Footer() {
  return (
    <footer className="py-20 px-6 sm:px-12 border-t border-border-subtle bg-surface transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 md:gap-20 mb-20">
          <div className="col-span-2 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Wifi className="text-white w-7 h-7" />
              </div>
              <span className="text-3xl font-black tracking-tighter text-text-main uppercase italic">
                GARASI<span className="text-brand-primary">NET</span>
              </span>
            </div>
            <p className="text-text-alt max-w-sm leading-relaxed text-sm font-extrabold italic uppercase tracking-wider">
              Membangun masa depan digital Indonesia dengan konektivitas Fiber Optic tanpa batas dan layanan kelas dunia.
            </p>
          </div>

          <div>
            <h4 className="font-black text-text-main mb-8 uppercase text-xs tracking-[0.3em] italic border-b-2 border-brand-primary inline-block">Layanan</h4>
            <ul className="space-y-5 text-[11px] font-black text-text-alt uppercase tracking-widest">
              <li><a href="#" className="hover:text-brand-primary transition-all hover:translate-x-2 inline-block">Internet Rumah</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-all hover:translate-x-2 inline-block">Internet Bisnis</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-all hover:translate-x-2 inline-block">Dedicated Line</a></li>
            </ul>
          </div>

          <div id="coverage" className="scroll-mt-32">
            <h4 className="font-black text-text-main mb-8 uppercase text-xs tracking-[0.3em] italic border-b-2 border-brand-primary inline-block">Cakupan Wilayah</h4>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-4 text-[11px] font-black text-text-alt uppercase tracking-widest">
              <li className="hover:text-brand-primary cursor-default transition-colors flex items-center gap-2">-</li>
            </ul>
          </div>
        </div>

        {/* Fiber Cable Installation Animation */}
        <div className="py-12 flex flex-col items-center justify-center overflow-hidden relative group">
          <div className="text-[10px] text-brand-primary font-black uppercase tracking-[0.5em] italic mb-6 animate-pulse opacity-80">
            Network Infrastructure Expanding
          </div>
          <div className="relative w-full max-w-2xl h-24 bg-slate-950/5 dark:bg-slate-900/40 rounded-3xl border border-border-subtle/30 overflow-hidden flex items-center px-10">
            {/* Background Tech Detail */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
              <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(var(--color-brand-primary) 1.5px, transparent 0)', backgroundSize: '24px 24px' }} />
            </div>

            {/* Poles & Cable Container */}
            <motion.div 
              className="flex items-end gap-24 h-full pb-6"
              animate={{ x: [0, -112] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            >
              {[...Array(6)].map((_, i) => (
                <div key={i} className="relative flex flex-col items-center shrink-0">
                  {/* Iron Pole */}
                  <div className="w-1.5 h-12 bg-slate-400 dark:bg-slate-600 rounded-t-sm relative">
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-1 bg-slate-500 rounded-full" />
                    <div className="absolute top-2 w-full h-0.5 bg-white/20" />
                    {/* Node Light */}
                    <div className="absolute -right-1 top-2 w-1.5 h-1.5 bg-brand-primary rounded-full animate-pulse shadow-[0_0_8px_var(--color-brand-primary)]" />
                  </div>
                  {/* Pole Base */}
                  <div className="w-4 h-1 bg-slate-300 dark:bg-slate-700 mt-0.5" />
                </div>
              ))}
            </motion.div>

            {/* Fiber Cable - Stated/Static relative to frame but with flow effect */}
            <div className="absolute inset-x-0 top-[calc(50%-14px)] h-px">
              <div className="w-full h-0.5 bg-slate-800/20 dark:bg-white/10" />
              {/* The Glowing Fiber */}
              <div className="absolute top-0 w-full h-[3px] overflow-hidden">
                <motion.div 
                  className="w-[200%] h-full bg-linear-to-r from-transparent via-brand-primary to-transparent"
                  animate={{ x: ['-50%', '0%'] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                />
              </div>
              {/* Spark Detail */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute top-0 w-2 h-2 bg-white rounded-full blur-[2px] shadow-[0_0_10px_white]"
                  animate={{ 
                    x: ['0%', '100%'],
                    opacity: [0, 1, 0]
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 2, 
                    delay: i * 0.7, 
                    ease: "easeInOut" 
                  }}
                />
              ))}
            </div>
            
            {/* Overlay Gradient for Fade effect */}
            <div className="absolute inset-y-0 left-0 w-20 bg-linear-to-r from-slate-50 dark:from-slate-900 to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-20 bg-linear-to-l from-slate-50 dark:from-slate-900 to-transparent z-10" />
          </div>
          <div className="mt-4 flex gap-2">
             {[...Array(3)].map((_, i) => (
               <motion.div 
                key={i}
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                className="w-1 h-1 bg-brand-primary rounded-full" 
               />
             ))}
          </div>
        </div>

        <div className="pt-10 border-t border-border-subtle flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-text-alt font-black uppercase tracking-[0.4em] italic opacity-60">
          <div>© {new Date().getFullYear()} {APP_NAME} Network. Precision Technology Group.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-primary">Privacy</a>
            <a href="#" className="hover:text-brand-primary">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function LatencyIndicator() {
  const [latency, setLatency] = useState<number | null>(null);

  useEffect(() => {
    const checkLatency = async () => {
      try {
        const start = performance.now();
        await fetch("/ping.txt", { cache: "no-store" });
        const end = performance.now();
        setLatency(Math.round(end - start));
      } catch (e) {
        setLatency(null);
      }
    };

    checkLatency();
    const interval = setInterval(checkLatency, 5000);
    return () => clearInterval(interval);
  }, []);

  if (latency === null) return null;

  const getStatusColor = () => {
    if (latency < 50) return "bg-green-500 shadow-[0_0_8px_#22c55e]";
    if (latency < 150) return "bg-amber-500 shadow-[0_0_8px_#f59e0b]";
    return "bg-red-500 shadow-[0_0_8px_#ef4444]";
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] bg-surface/80 backdrop-blur-md border border-border-subtle rounded-full px-4 py-2 flex items-center gap-3 shadow-2xl pointer-events-none transition-all">
      <div className={`w-2 h-2 rounded-full ${getStatusColor()} animate-pulse`} />
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-alt italic flex items-center gap-2">
        <span className="opacity-50">Local Latency</span>
        <span className="text-text-main">{latency}ms</span>
      </span>
    </div>
  );
}
