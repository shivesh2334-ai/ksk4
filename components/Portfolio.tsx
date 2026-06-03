'use client';
import { useEffect, useRef, useState } from 'react';
import { Building2, TrendingUp, Clock, CheckCircle, ArrowUpRight } from 'lucide-react';

const clients = [
  {
    name: 'Satya Group',
    sector: 'Real Estate Developer',
    project: 'Residential Township Funding',
    status: 'Active',
    stage: 'DPR Finalised — Bank Appraisal Stage',
    value: '₹45 Cr+',
    description: 'Comprehensive DPR and CMA preparation for a mixed-use residential township in NCR. Coordinating institutional funding tie-up with two PSU banks.',
    tags: ['DPR', 'Institutional Funding', 'CMA Data'],
    color: 'from-amber-500/10 to-transparent',
    accent: '#C9A84C',
  },
  {
    name: 'Vastu Homes',
    sector: 'Residential Developer',
    project: 'Project Loan Syndication',
    status: 'Active',
    stage: 'Credit Sanction in Progress',
    value: '₹28 Cr+',
    description: 'End-to-end project loan structuring for affordable housing segment. Leveraging PMAY and NBFC tie-ups to optimise the capital stack.',
    tags: ['Project Loan', 'NBFC', 'PMAY'],
    color: 'from-emerald-500/10 to-transparent',
    accent: '#34d399',
  },
  {
    name: 'Gulshan Group',
    sector: 'Premium Real Estate',
    project: 'Commercial Asset Funding',
    status: 'Active',
    stage: 'Feasibility Report Submitted',
    value: '₹80 Cr+',
    description: 'Viability and feasibility report for a premium commercial complex. Institutional pitch prepared; lender discussions underway with two major private banks.',
    tags: ['Commercial', 'Feasibility Report', 'Private Bank'],
    color: 'from-blue-500/10 to-transparent',
    accent: '#4d90fe',
  },
  {
    name: 'Aditya Group',
    sector: 'Real Estate Conglomerate',
    project: 'Multi-Phase Investment Strategy',
    status: 'Active',
    stage: 'Investment Advisory — Ongoing',
    value: '₹120 Cr+',
    description: 'Strategic investment advisory for multi-phase residential and commercial development. Portfolio analysis, capital restructuring, and IRR optimisation across three projects.',
    tags: ['Investment Planning', 'Portfolio Strategy', 'Capital Restructuring'],
    color: 'from-purple-500/10 to-transparent',
    accent: '#a78bfa',
  },
];

const statusColor: Record<string, string> = {
  Active: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Completed: 'bg-gold-500/20 text-gold-400 border-gold-500/30',
};

export default function Portfolio() {
  const [hovered, setHovered] = useState<number | null>(null);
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
    <section id="portfolio" className="relative py-24 lg:py-32 bg-navy-900" ref={ref}>
      <div className="absolute inset-0 geo-pattern opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div className="animate-on-scroll">
            <span className="section-tag">Active Portfolio</span>
            <h2
              className="mt-4 text-4xl lg:text-5xl font-semibold text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Work in Progress.<br />
              <span className="text-gold-gradient">Results in Motion.</span>
            </h2>
          </div>
          <div className="animate-on-scroll flex items-center gap-2 px-4 py-2 rounded-full glass-card">
            <Clock size={14} className="text-gold-500" />
            <span className="text-xs text-white/50 tracking-wide">Updated May 2025</span>
          </div>
        </div>

        {/* Client cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {clients.map((client, i) => (
            <div
              key={client.name}
              className={`glass-card rounded-2xl overflow-hidden transition-all duration-400 animate-on-scroll cursor-pointer bg-gradient-to-br ${client.color} ${
                hovered === i ? 'border-gold-500/40 shadow-xl shadow-black/30 -translate-y-1' : ''
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="p-6 lg:p-8">
                {/* Header row */}
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Building2 size={14} style={{ color: client.accent }} />
                      <span className="text-xs text-white/40 tracking-wide">{client.sector}</span>
                    </div>
                    <h3
                      className="text-2xl font-semibold text-white"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {client.name}
                    </h3>
                    <p className="text-sm text-white/50 mt-0.5">{client.project}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statusColor[client.status]}`}>
                      {client.status === 'Active' ? (
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Active
                        </span>
                      ) : client.status}
                    </span>
                    <span
                      className="text-xl font-semibold"
                      style={{ color: client.accent, fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {client.value}
                    </span>
                  </div>
                </div>

                {/* Stage indicator */}
                <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-white/3 border border-white/5">
                  <TrendingUp size={13} style={{ color: client.accent }} />
                  <span className="text-xs text-white/60">{client.stage}</span>
                </div>

                <p className="text-sm text-white/50 leading-relaxed mb-5">{client.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {client.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium border"
                      style={{ borderColor: `${client.accent}30`, color: client.accent, background: `${client.accent}10` }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 lg:px-8 py-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-white/30">Confidential — KSK Portfolio</span>
                <a
                  href="#schedule"
                  className="flex items-center gap-1.5 text-xs font-medium hover:gap-2 transition-all"
                  style={{ color: client.accent }}
                >
                  Start a similar project
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-white/25 mt-8 animate-on-scroll">
          Project details shown with client permission. Specific financial figures are indicative and shared under NDA.
        </p>
      </div>
    </section>
  );
}
