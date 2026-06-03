'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, TrendingUp, Shield, Users, ChevronDown } from 'lucide-react';

const stats = [
  { value: 80, suffix: '+', label: 'Years Combined Experience' },
  { value: 4, suffix: '', label: 'Specialist Verticals' },
  { value: 22, suffix: '+', label: 'Years Mainstream Banking' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

function Counter({ value, suffix, prefix = '' }: { value: number; suffix: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) { setCount(value); clearInterval(timer); }
            else setCount(Math.floor(current));
          }, 2000 / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref} className="tabular-nums">{prefix}{count}{suffix}</span>;
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-hero-gradient">
      <div className="absolute inset-0 geo-pattern opacity-40" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-navy-700/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-gold-500/5 blur-[100px]" />
      <div className="absolute top-24 left-8 w-20 h-20 border-t border-l border-gold-500/20" />
      <div className="absolute top-24 right-8 w-20 h-20 border-t border-r border-gold-500/20" />
      <div className="absolute bottom-24 left-8 w-20 h-20 border-b border-l border-gold-500/20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="max-w-4xl">
          {/* Category badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <div className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
            <span className="text-xs font-semibold tracking-widest uppercase text-gold-400">
              Institutional Advisory
            </span>
          </div>

          {/* Firm name */}
          <div className="mb-4">
            <span className="text-gold-500/60 text-sm tracking-[0.3em] uppercase font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              KSK Advisors
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display font-semibold leading-[1.05] mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            <span className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white block">Banking Experience.</span>
            <span className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-gold-gradient block">Business Results.</span>
          </h1>

          {/* Descriptor */}
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mb-4 leading-relaxed font-light">
            A specialist advisory firm built on decades of frontline banking and corporate experience.
          </p>
          <p className="text-base text-white/45 max-w-2xl mb-10 leading-relaxed">
            We bridge the gap between ambitious businesses and the capital, structure, and talent they need to grow — combining deep institutional knowledge with hands-on project execution across <span className="text-white/65">funding, real estate, investment strategy, and workforce development.</span>
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-16">
            <a href="#schedule" className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold animate-pulse-gold">
              Book a Call <ArrowRight size={18} />
            </a>
            <a href="#services" className="btn-outline inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-medium">
              Our Services
            </a>
            <a
              href="https://wa.me/919891216570?text=Hello%20KSK%20Advisors%2C%20I%20am%20interested%20in%20your%20services."
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl text-base font-medium bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/20 transition-all duration-300"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp Us
            </a>
          </div>

          {/* Trust pillars */}
          <div className="flex flex-wrap gap-6 mb-16">
            {[
              { icon: Shield, text: '22+ Years Banking Credential' },
              { icon: TrendingUp, text: 'MSME & Corporate Funding' },
              { icon: Users, text: '4 Specialist Verticals' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-white/50">
                <Icon size={15} className="text-gold-500" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card rounded-xl p-5 text-center">
              <div className="text-3xl lg:text-4xl font-semibold text-gold-gradient mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                <Counter value={stat.value} suffix={stat.suffix} prefix={stat.prefix ?? ''} />
              </div>
              <div className="text-xs text-white/40 tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} />
      </div>
    </section>
  );
}
