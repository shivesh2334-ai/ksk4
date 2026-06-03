'use client';
import { useEffect, useRef } from 'react';
import { Search, ClipboardList, Handshake, CheckCircle } from 'lucide-react';

const steps = [
  {
    number: '1',
    icon: Search,
    title: 'Discovery & Needs Assessment',
    desc: 'We begin with an in-depth conversation to understand your business objectives, financial position, and the outcome you need. No forms, no checklists — just a straight conversation about your goals.',
    duration: 'Day 1–2',
  },
  {
    number: '2',
    icon: ClipboardList,
    title: 'Structured Proposal & Roadmap',
    desc: 'Our specialists develop a customised action plan aligned with current regulatory and market standards — a bankable DPR, investment strategy, or training programme tailored to your specific requirements.',
    duration: 'Days 3–10',
  },
  {
    number: '3',
    icon: Handshake,
    title: 'Execution & Liaison',
    desc: 'We manage all coordination — with banks, legal teams, valuers, and NBFC partners — ensuring nothing stalls in the phases where most engagements lose momentum.',
    duration: 'Weeks 2–6',
  },
  {
    number: '4',
    icon: CheckCircle,
    title: 'Closure & Ongoing Support',
    desc: 'We see the engagement through to successful closure: sanction, disbursal, or training completion. We remain available for follow-on needs as your business grows.',
    duration: 'Week 6+',
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="relative py-24 lg:py-32 bg-navy-900 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 geo-pattern opacity-20" />
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-500/15 to-transparent hidden lg:block" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="section-tag">How We Work</span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-semibold text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Our Engagement Process
          </h2>
          <div className="gold-divider w-24 mx-auto mt-6 mb-6" />
          <p className="text-white/40 max-w-xl mx-auto text-sm">
            A structured, proven process refined over 80+ years of combined experience — designed to get your project funded faster.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative animate-on-scroll" style={{ transitionDelay: `${i * 100}ms` }}>
                {/* connector */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-9 left-[calc(100%-0px)] w-full h-px bg-gradient-to-r from-gold-500/30 to-transparent z-0 pointer-events-none" style={{ left: 'calc(100% - 20px)', width: '40px' }} />
                )}
                <div className="glass-card glass-card-hover rounded-2xl p-6 relative z-10 h-full flex flex-col">
                  {/* Number + icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-5xl font-light text-white/5" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                      <Icon size={18} className="text-gold-500" />
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed flex-grow">{step.desc}</p>

                  <span className="inline-block mt-5 px-3 py-1 rounded-full text-xs text-gold-500 bg-gold-500/10 border border-gold-500/20">
                    {step.duration}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center animate-on-scroll">
          <p className="text-white/40 text-sm mb-6 italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            "No obligation. No jargon. Just a straight conversation about your goals."
          </p>
          <a href="#schedule" className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold">
            Book a Call
          </a>
        </div>
      </div>
    </section>
  );
}
