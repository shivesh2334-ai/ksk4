'use client';
import { useEffect, useRef } from 'react';
import { Award, Mail } from 'lucide-react';

const team = [
  {
    initials: 'KS',
    name: 'Kumar Shambhu',
    role: 'Founder & Principal Advisor',
    experience: '22+ Years',
    verticals: ['Project Planning', 'Real Estate', 'Investment'],
    bio: '22+ years in mainstream banking, credit sanctioning, and real estate advisory. Primary point of contact for property-linked funding and investment portfolios.',
    credentials: ['Mainstream Banking Veteran', 'Credit Sanctioning Expert', 'Real Estate Advisory'],
    color: 'from-gold-500/20 to-transparent',
  },
  {
    initials: 'SS',
    name: 'CA Sagar Saxena',
    role: 'DPR Specialist & Investment Lead',
    experience: '25+ Years',
    verticals: ['Project Funding', 'DPR Preparation', 'Investment Planning'],
    bio: '25+ years as a DPR specialist with deep bank liaison experience. Shapes portfolio strategy and leads complex funding structures for growth-stage businesses.',
    credentials: ['Chartered Accountant', 'DPR & Bank Liaison Specialist', 'Complex Funding Structures'],
    color: 'from-blue-500/15 to-transparent',
  },
  {
    initials: 'AR',
    name: 'Ambrish Rai',
    role: 'Financial Modelling & MSME Expert',
    experience: '25+ Years',
    verticals: ['CMA Data', 'Financial Modelling', 'MSME Schemes'],
    bio: 'Two-and-a-half-decade-long experience as a specialist in CMA data preparation, financial modelling, and navigating MSME schemes. Ensures every proposal meets current credit evaluation standards.',
    credentials: ['CMA Data Expert', 'Financial Modelling Specialist', 'MSME Scheme Navigator'],
    color: 'from-emerald-500/15 to-transparent',
  },
  {
    initials: 'DS',
    name: 'Deepak Sharma',
    role: 'BFSI Training Consultant',
    experience: '20+ Years',
    verticals: ['Sales Training', 'Leadership Coaching', 'Mortgage Training'],
    bio: '20+ years in banking and finance. Currently a BFSI training consultant focused on team performance, leadership training and coaching, and mortgage training for Banks and NBFCs.',
    credentials: ['BFSI Training Consultant', 'Leadership & Performance Coach', 'Banking & Mortgage Trainer'],
    color: 'from-purple-500/15 to-transparent',
  },
];

export default function Team() {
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
    <section id="team" className="relative py-24 lg:py-32 bg-navy-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="section-tag">The Team</span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-semibold text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Key People Behind Your Outcomes
          </h2>
          <div className="gold-divider w-24 mx-auto mt-6 mb-6" />
          <p className="text-white/50 max-w-2xl mx-auto">
            Combined 80+ years of institutional experience across banking, project execution, wealth investments, and corporate training.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <div key={member.name} className="glass-card glass-card-hover rounded-2xl p-6 animate-on-scroll flex flex-col"
              style={{ transitionDelay: `${i * 100}ms` }}>
              {/* Avatar */}
              <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} border border-gold-500/20 flex items-center justify-center mb-5`}>
                <span className="text-2xl font-semibold text-gold-400" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {member.initials}
                </span>
                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center">
                  <Award size={10} className="text-navy-950" />
                </div>
              </div>

              <div className="mb-3">
                <h3 className="text-lg font-semibold text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {member.name}
                </h3>
                <p className="text-sm text-gold-500/80 font-medium mt-0.5">{member.role}</p>
                <p className="text-xs text-white/40 mt-1">{member.experience} experience</p>
              </div>

              <p className="text-xs text-white/50 leading-relaxed mb-4 flex-grow">{member.bio}</p>

              {/* Verticals */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {member.verticals.map((v) => (
                  <span key={v} className="px-2 py-0.5 rounded text-xs text-white/50 bg-white/5 border border-white/5">{v}</span>
                ))}
              </div>

              {/* Credentials */}
              <div className="border-t border-white/5 pt-4 space-y-1.5">
                {member.credentials.map((c) => (
                  <div key={c} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-gold-500 flex-shrink-0" />
                    <span className="text-xs text-white/40">{c}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <a href="mailto:kshambhu2006@gmail.com" className="flex items-center gap-1.5 text-xs text-white/40 hover:text-gold-400 transition-colors">
                  <Mail size={12} /><span>Get in touch</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Combined experience banner */}
        <div className="mt-12 glass-card rounded-2xl p-8 text-center animate-on-scroll">
          <p className="text-3xl lg:text-4xl font-semibold text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Combined <span className="text-gold-gradient">80+ Years</span> of Institutional Experience
          </p>
          <p className="text-white/40 mt-3 text-sm max-w-xl mx-auto">
            Across credit sanctioning, project finance, real estate, and corporate training — applied to your specific situation, not off the shelf.
          </p>
        </div>
      </div>
    </section>
  );
}
