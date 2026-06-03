'use client';
import { useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';

const differentiators = [
  {
    number: '01',
    title: 'Bankers who think like businesses',
    desc: 'Our leadership spent careers inside institutional banking. We understand exactly what lenders look for and structure proposals accordingly — not theoretically.',
  },
  {
    number: '02',
    title: '80+ years of combined institutional depth',
    desc: 'Across credit sanctioning, project finance, real estate, and corporate training. Our team brings cross-vertical experience that few advisory firms can match.',
  },
  {
    number: '03',
    title: 'End-to-end execution, not just advice',
    desc: 'From DPR drafting to bank liaison to portfolio structuring, we stay with clients through every phase — not just the opening consultation.',
  },
  {
    number: '04',
    title: 'MSME-focused schemes expertise',
    desc: 'Deep familiarity with CGTMSE, SIDBI, and NBFC pathways means we unlock funding routes that larger firms often overlook or misapply.',
  },
];

export default function About() {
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
    <section id="about" className="relative py-24 lg:py-32 bg-navy-950 overflow-hidden" ref={ref}>
      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-gold-500/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top intro block */}
        <div className="max-w-3xl mx-auto text-center mb-20 animate-on-scroll">
          <span className="section-tag">About KSK Advisors</span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-semibold text-white leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            A Specialist Advisory Firm Built on Decades of{' '}
            <span className="text-gold-gradient">Frontline Banking Experience</span>
          </h2>
          <div className="gold-divider w-24 mx-auto mt-8 mb-8" />
          <p className="text-white/60 leading-relaxed text-base">
            KSK Advisors bridges the gap between ambitious businesses and the capital, structure, and talent they need to grow — combining deep institutional knowledge with hands-on project execution across <strong className="text-white/75">funding, real estate, investment strategy, and workforce development.</strong>
          </p>
          <p className="text-white/50 leading-relaxed text-base mt-4">
            Operating from <strong className="text-white/70">Indirapuram, Ghaziabad</strong>, we serve MSMEs, real estate developers, and corporate teams across Delhi-NCR and beyond. We have spent careers on the other side of the table — inside India's leading banks, sanctioning credit, structuring large-ticket projects, and evaluating hundreds of proposals each year. That insider perspective is your unfair advantage.
          </p>
        </div>

        {/* WHY KSK — differentiators */}
        <div className="animate-on-scroll mb-6">
          <div className="text-center mb-12">
            <span className="section-tag">Why KSK</span>
            <h3 className="mt-4 text-3xl lg:text-4xl font-semibold text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              What Sets Us Apart
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {differentiators.map((item, i) => (
              <div key={item.number} className="glass-card glass-card-hover rounded-2xl p-7 animate-on-scroll flex gap-5"
                style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="flex-shrink-0">
                  <span className="text-5xl font-light text-gold-500/20" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {item.number}
                  </span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {item.title}
                  </h4>
                  <p className="text-sm text-white/55 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
