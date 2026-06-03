'use client';
import { useEffect, useRef, useState } from 'react';
import { FileText, Building2, Users, TrendingUp, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: FileText,
    id: 'project-funding',
    tag: 'WHAT WE DO',
    title: 'Project Planning & Funding',
    subtitle: 'From Idea to Sanctioned Capital',
    leads: ['Kumar Shambhu', 'CA Sagar Saxena', 'Ambrish Rai'],
    color: 'from-blue-600/20 to-navy-800/30',
    accent: '#4d90fe',
    offerings: [
      { title: 'Bankable DPRs & Feasibility Reports', desc: 'End-to-end project structure crafted to match credit evaluation standards of PSU and private banks — built the way a bank thinks, not the way a consultant guesses.' },
      { title: 'CMA Data as per RBI Frameworks', desc: 'Financial projections formatted strictly as per current RBI frameworks — zero rework at the bank level.' },
      { title: 'Term Loans, CC, CGTMSE, SIDBI & NBFC', desc: 'Structuring and sourcing of Term Loans, Cash Credit, CGTMSE, SIDBI, and NBFC lending packages.' },
      { title: 'Legal, Technical & Valuation Liaison', desc: 'Smooth end-to-end coordination with legal teams, technical appraisers, and asset valuers across all lenders.' },
    ],
  },
  {
    icon: Building2,
    id: 'real-estate',
    tag: 'WHAT WE DO',
    title: 'Real Estate Planning & Funding',
    subtitle: 'Residential & Commercial Capital Access',
    leads: ['Kumar Shambhu'],
    color: 'from-amber-600/20 to-navy-800/30',
    accent: '#C9A84C',
    offerings: [
      { title: 'Residential & Commercial Viability Reports', desc: 'Comprehensive project reports acceptable to institutional lenders — structured for both regulatory compliance and bank approval.' },
      { title: 'Institutional Funding Tie-ups', desc: 'Direct access to bank and NBFC relationships for builder and developer finance across the NCR region.' },
      { title: 'Investment Analysis & Due Diligence', desc: 'In-depth financial and legal due diligence for property investments — protecting capital before it is deployed.' },
      { title: 'Deal Structuring', desc: 'Optimal capital stack design to minimise promoter equity burden while maintaining bankability and regulatory compliance.' },
    ],
  },
  {
    icon: Users,
    id: 'training',
    tag: 'WHAT WE DO',
    title: 'Functional & Behavioural Training',
    subtitle: 'Teams That Close. Leaders That Inspire.',
    leads: ['Deepak Sharma'],
    color: 'from-purple-600/20 to-navy-800/30',
    accent: '#a78bfa',
    offerings: [
      { title: 'Sales Training & Detailed Frameworks', desc: 'Hands-on training covering target setting, high-value closing techniques, objection handling, and content development and delivery.' },
      { title: 'Leadership Programs for MSMEs', desc: 'High-energy motivational and operational sessions for MSME owners, management teams, and corporate workforces.' },
      { title: 'Banking & Credit Product Training', desc: 'Specialised domain training for NBFC frontline teams, DSAs, and mortgage specialists — designed by practitioners from within the sector.' },
      { title: 'Performance Coaching', desc: 'Personalised one-on-one coaching for senior professionals and business owners requiring leadership or performance development support.' },
    ],
  },
  {
    icon: TrendingUp,
    id: 'investment',
    tag: 'WHAT WE DO',
    title: 'Investment Planning',
    subtitle: 'Strategic Capital Allocation for Growth',
    leads: ['CA Sagar Saxena', 'Ambrish Rai', 'Kumar Shambhu'],
    color: 'from-emerald-600/20 to-navy-800/30',
    accent: '#34d399',
    offerings: [
      { title: 'Corporate & Business Expansion Advisory', desc: 'Tailored investment strategy for business expansion and surplus capital deployment — designed around your specific risk appetite and return expectations.' },
      { title: 'Commercial & Residential Portfolios', desc: 'Curated property investment portfolios aligned with client IRR targets, market timing, and capital availability.' },
      { title: 'Pitch Deck Creation', desc: 'Investor-grade presentation materials to attract institutional and private equity capital — built on financial substance, not cosmetics.' },
      { title: 'Capital Restructuring', desc: 'Complex debt restructuring, refinancing, and balance sheet optimisation for growth-stage and established businesses.' },
    ],
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const svc = services[active];

  return (
    <section id="services" className="relative py-24 lg:py-32 bg-navy-900 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 geo-pattern opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="section-tag">What We Do</span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-semibold text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Our Services
          </h2>
          <div className="gold-divider w-24 mx-auto mt-6 mb-6" />
          <p className="text-white/50 max-w-xl mx-auto text-base">
            Four integrated verticals. One firm that stays with you from the first conversation through to final closure.
          </p>
        </div>

        {/* Tab selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-on-scroll">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  active === i
                    ? 'bg-gold-500 text-navy-950 shadow-lg shadow-gold-500/30'
                    : 'glass-card text-white/60 hover:text-white hover:border-gold-500/30'
                }`}
              >
                <Icon size={15} />
                <span className="hidden sm:inline">{s.title}</span>
                <span className="sm:hidden">{s.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Service Detail Panel */}
        <div className={`glass-card rounded-2xl overflow-hidden bg-gradient-to-br ${svc.color} animate-on-scroll`}>
          <div className="p-8 lg:p-12">
            <div className="flex flex-wrap items-start justify-between gap-6 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl" style={{ background: `${svc.accent}20` }}>
                    <svc.icon size={22} style={{ color: svc.accent }} />
                  </div>
                  <span className="text-xs tracking-widest uppercase font-semibold" style={{ color: svc.accent }}>
                    {svc.tag}
                  </span>
                </div>
                <h3 className="text-3xl lg:text-4xl font-semibold text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {svc.title}
                </h3>
                <p className="text-white/50 mt-1">{svc.subtitle}</p>
              </div>
              <div>
                <p className="text-xs text-white/40 mb-2 tracking-wide uppercase">Vertical Leads</p>
                <div className="flex flex-wrap gap-2">
                  {svc.leads.map((lead) => (
                    <span key={lead} className="px-3 py-1 rounded-full text-xs font-medium border"
                      style={{ borderColor: `${svc.accent}40`, color: svc.accent, background: `${svc.accent}10` }}>
                      {lead}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="gold-divider mb-8" />

            <div className="grid sm:grid-cols-2 gap-5">
              {svc.offerings.map((o, i) => (
                <div key={i} className="p-5 rounded-xl transition-all duration-300 hover:bg-white/5 border border-white/5 hover:border-white/10 group">
                  <h4 className="text-base font-semibold text-white mb-2 group-hover:text-gold-400 transition-colors flex items-center gap-2">
                    <ArrowRight size={14} style={{ color: svc.accent }} />
                    {o.title}
                  </h4>
                  <p className="text-sm text-white/50 leading-relaxed">{o.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#schedule" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold">
                Book a Call — No Obligation <ArrowRight size={15} />
              </a>
              <a href="#contact" className="btn-outline inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium">
                Enquire About This Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
