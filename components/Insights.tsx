'use client';
import { useEffect, useRef } from 'react';
import { BookOpen, Clock, ArrowUpRight } from 'lucide-react';

const articles = [
  {
    tag: 'Project Funding',
    title: 'Why 70% of MSME Loan Applications Fail — And How to Fix Yours',
    excerpt: 'Most rejections aren\'t about creditworthiness. They\'re about presentation. Here\'s what lenders are actually looking for in your DPR.',
    readTime: '5 min read',
    date: 'May 2025',
    accent: '#C9A84C',
  },
  {
    tag: 'Real Estate',
    title: 'RERA, Bank Finance & the Builder Triangle: Navigating Institutional Funding in 2025',
    excerpt: 'The regulatory landscape has shifted dramatically. Developers who understand the new lender expectations are closing funding 3x faster.',
    readTime: '7 min read',
    date: 'April 2025',
    accent: '#34d399',
  },
  {
    tag: 'CMA Data',
    title: 'The Hidden Errors in CMA Data That Banks Reject Without Telling You',
    excerpt: 'After reviewing hundreds of appraisals, here are the 8 most common CMA mistakes that silently kill your loan application.',
    readTime: '6 min read',
    date: 'April 2025',
    accent: '#4d90fe',
  },
  {
    tag: 'MSME Finance',
    title: 'CGTMSE vs SIDBI: Which Scheme Is Right for Your Business in FY 2025-26?',
    excerpt: 'Both offer collateral-free lending, but the structures are fundamentally different. Here\'s a decision framework based on your business profile.',
    readTime: '8 min read',
    date: 'March 2025',
    accent: '#a78bfa',
  },
];

export default function Insights() {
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
    <section id="insights" className="relative py-24 lg:py-32 bg-navy-900" ref={ref}>
      <div className="absolute inset-0 geo-pattern opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div className="animate-on-scroll">
            <span className="section-tag">Knowledge Centre</span>
            <h2
              className="mt-4 text-4xl lg:text-5xl font-semibold text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Insights from the <span className="text-gold-gradient">Inside Track</span>
            </h2>
          </div>
          <a href="#contact" className="btn-outline px-5 py-2.5 rounded-xl text-sm animate-on-scroll">
            Subscribe to Updates
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {articles.map((article, i) => (
            <div
              key={i}
              className="glass-card glass-card-hover rounded-2xl p-6 animate-on-scroll"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium border"
                  style={{ borderColor: `${article.accent}30`, color: article.accent, background: `${article.accent}10` }}
                >
                  {article.tag}
                </span>
                <div className="flex items-center gap-3 text-xs text-white/30">
                  <span className="flex items-center gap-1">
                    <Clock size={11} />
                    {article.readTime}
                  </span>
                  <span>{article.date}</span>
                </div>
              </div>

              <h3
                className="text-xl font-semibold text-white mb-3 leading-snug group-hover:text-gold-400 transition-colors"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {article.title}
              </h3>
              <p className="text-sm text-white/50 leading-relaxed mb-5">{article.excerpt}</p>

              <a
                href="#contact"
                className="flex items-center gap-2 text-sm font-medium transition-colors hover:gap-3"
                style={{ color: article.accent }}
              >
                <BookOpen size={13} />
                Read Article
                <ArrowUpRight size={13} />
              </a>
            </div>
          ))}
        </div>

        {/* Newsletter signup */}
        <div className="mt-12 glass-card rounded-2xl p-8 text-center animate-on-scroll">
          <h3
            className="text-2xl font-semibold text-white mb-2"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Get Funding Insights in Your Inbox
          </h3>
          <p className="text-white/40 text-sm mb-6">Monthly briefings on MSME schemes, real estate funding, and banking regulatory updates — written by practitioners.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="form-input flex-1 px-4 py-3 rounded-xl text-sm"
            />
            <button className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap">
              Subscribe Free
            </button>
          </div>
          <p className="text-xs text-white/20 mt-3">No spam. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  );
}
