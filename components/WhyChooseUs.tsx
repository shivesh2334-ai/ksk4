'use client';
import { useEffect, useRef } from 'react';
import { Building, BookOpen, Layers, ShieldCheck, Lock } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

const reasons = [
  {
    icon: Building,
    title: 'Institutional insiders, not outsiders',
    body: 'Our advisors have spent decades working within mainstream banking and corporate environments — not observing them from the outside. This means we understand credit committees, documentation standards, compliance requirements, and lender psychology from the inside. When we structure a proposal for you, it is built the way a bank thinks, not the way a consultant guesses.',
  },
  {
    icon: BookOpen,
    title: '80+ years of combined expertise, applied to your specific situation',
    body: 'Every engagement at KSK draws on a team with over 80 years of combined experience across project finance, real estate, investment strategy, and corporate training. But experience alone is not enough — what matters is how it is applied. We take time to understand the unique contours of your business, your industry, and your goals before recommending any course of action.',
  },
  {
    icon: Layers,
    title: 'Customised, not templated',
    body: 'Many advisory firms offer off-the-shelf solutions. We do not. Whether you are a growing MSME seeking your first term loan, a real estate developer evaluating a new project, or a corporate team looking to sharpen its sales force, our approach is built around your specific requirements. We adapt our frameworks to your context, not the other way around.',
  },
  {
    icon: ShieldCheck,
    title: 'End-to-end accountability',
    body: 'We do not hand you a report and leave. Our team stays involved from the first conversation through to final closure — whether that means a sanctioned loan, a completed investment analysis, or a trained and motivated sales team. You have direct access to senior advisors at every stage, not junior staff working from a checklist.',
  },
  {
    icon: Lock,
    title: 'Trust built on professional integrity',
    body: 'All client engagements are handled with complete confidentiality and professional discretion. Your business information, financial data, and strategic plans are shared with no third party without your explicit consent. This is not just a policy — it is a professional standard our team has upheld across decades of client-facing work in regulated institutional environments.',
  },
];

export default function WhyChooseUs() {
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
    <section id="why-choose-us" className="relative py-24 lg:py-32 bg-navy-950 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 geo-pattern opacity-20" />
      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold-500/3 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="section-tag">Why Choose Us</span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-semibold text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            The KSK Difference
          </h2>
          <div className="gold-divider w-24 mx-auto mt-6 mb-6" />
          <p className="text-white/50 max-w-2xl mx-auto text-base leading-relaxed">
            Professional Experience, Personalised Service.
          </p>
          <p className="text-white/40 max-w-2xl mx-auto text-sm mt-3 leading-relaxed">
            Choosing an advisory partner is not just a commercial decision — it is a decision about who you trust with your business plans, your financial future, and your growth ambitions.
          </p>
        </div>

        {/* Reasons list */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <div
                key={i}
                className="glass-card glass-card-hover rounded-2xl p-7 animate-on-scroll flex gap-6 items-start"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={20} className="text-gold-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {r.title}
                  </h3>
                  <p className="text-sm text-white/55 leading-relaxed">{r.body}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA block */}
        <div className="mt-16 glass-card rounded-2xl p-10 text-center animate-on-scroll relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 via-transparent to-gold-500/5" />
          <div className="relative">
            <p className="text-2xl lg:text-3xl font-semibold text-white mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Ready to move forward?
            </p>
            <p className="text-white/50 text-sm mb-8 max-w-lg mx-auto">
              Connect with us and let's talk about what you're building.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="#schedule" className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold">
                Book a Call <ArrowRight size={16} />
              </a>
              <a href="#contact" className="btn-outline inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-medium">
                Send an Enquiry
              </a>
            </div>
            <p className="text-white/25 text-xs mt-5 italic">No obligation. No jargon. Just a straight conversation about your goals.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
