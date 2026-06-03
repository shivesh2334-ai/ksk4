'use client';
import { useEffect, useRef, useState } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Malhotra',
    role: 'Managing Director',
    company: 'NCR Infra Projects',
    rating: 5,
    text: 'KSK Advisors transformed our bank relationship from months of back-and-forth to a clean sanction in 6 weeks. Their DPR was accepted without a single revision — something that had never happened to us before.',
    vertical: 'Project Funding',
    value: '₹18 Cr sanctioned',
  },
  {
    name: 'Priya Agarwal',
    role: 'Director',
    company: 'Skyline Developers',
    rating: 5,
    text: 'We had tried two other consultants before KSK. Kumar Shambhu sat with us for hours understanding our project, and what came out was a DPR that genuinely told our story to the bank. Highly recommended.',
    vertical: 'Real Estate Funding',
    value: '₹35 Cr structured',
  },
  {
    name: 'Vikas Tandon',
    role: 'CEO',
    company: 'TanVik Manufacturing',
    rating: 5,
    text: 'Deepak\'s sales training program was the best investment we made last year. Our team\'s conversion rate jumped 40% in three months. The real-world banking domain angle made all the difference.',
    vertical: 'Sales Training',
    value: '40% conversion uplift',
  },
  {
    name: 'Anita Srivastava',
    role: 'Founder',
    company: 'GreenTech MSME',
    rating: 5,
    text: 'Sagar\'s CMA data preparation was flawless. He understood our SIDBI application better than we did — and his financial projections held up perfectly under bank scrutiny. Funds in hand within 10 weeks.',
    vertical: 'MSME Funding',
    value: '₹2.5 Cr SIDBI loan',
  },
  {
    name: 'Mohit Bansal',
    role: 'CFO',
    company: 'Bansal Real Estate Group',
    rating: 5,
    text: 'The investment portfolio advisory from Ambrish and Sagar reshaped how we think about capital allocation. We\'ve now diversified into commercial assets with significantly better yield than before.',
    vertical: 'Investment Planning',
    value: 'Portfolio restructured',
  },
];

export default function Testimonials() {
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

  // Auto-rotate
  useEffect(() => {
    const timer = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[active];

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 bg-navy-950 overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-gold-500/15 to-transparent" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="section-tag">Client Voices</span>
          <h2
            className="mt-4 text-4xl lg:text-5xl font-semibold text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            What Our Clients <span className="text-gold-gradient">Say</span>
          </h2>
        </div>

        {/* Featured testimonial */}
        <div className="glass-card rounded-2xl p-8 lg:p-12 mb-8 relative overflow-hidden animate-on-scroll">
          <div className="absolute top-6 right-6 opacity-10">
            <Quote size={80} className="text-gold-500" />
          </div>

          <div className="flex gap-1 mb-6">
            {[...Array(t.rating)].map((_, i) => (
              <Star key={i} size={16} className="fill-gold-500 text-gold-500" />
            ))}
          </div>

          <blockquote
            className="text-xl lg:text-2xl text-white/80 leading-relaxed mb-8 font-light italic"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            "{t.text}"
          </blockquote>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500/20 to-navy-800 border border-gold-500/20 flex items-center justify-center">
                <span className="text-base font-semibold text-gold-400" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="font-semibold text-white text-sm">{t.name}</p>
                <p className="text-xs text-white/40">{t.role}, {t.company}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="px-3 py-1.5 rounded-lg text-xs text-white/50 bg-white/5 border border-white/5">
                {t.vertical}
              </span>
              <span className="px-3 py-1.5 rounded-lg text-xs text-gold-500 bg-gold-500/10 border border-gold-500/20">
                {t.value}
              </span>
            </div>
          </div>
        </div>

        {/* Dot selectors */}
        <div className="flex justify-center gap-3 mb-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`transition-all duration-300 rounded-full ${
                active === i ? 'w-8 h-2 bg-gold-500' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        {/* Mini cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 animate-on-scroll">
          {testimonials.map((tm, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`p-3 rounded-xl text-left transition-all duration-300 border ${
                active === i
                  ? 'glass-card border-gold-500/30 bg-gold-500/5'
                  : 'border-white/5 hover:border-white/15'
              }`}
            >
              <p className="text-xs font-semibold text-white truncate">{tm.name}</p>
              <p className="text-xs text-white/30 truncate">{tm.company}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
