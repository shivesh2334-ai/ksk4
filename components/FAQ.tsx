'use client';
import { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'What is the process you follow when onboarding a new client?',
    a: 'We begin with a discovery call to understand your objectives, financial position, and timeline. From there, we prepare a structured proposal and roadmap tailored to your needs. Once aligned, our team takes over execution — whether that involves DPR preparation, bank liaison, investment analysis, or training design — and stays involved through to closure.',
  },
  {
    q: 'Is there a confidentiality agreement in place for client engagements?',
    a: 'Yes. All client engagements are governed by a formal Non-Disclosure Agreement (NDA). Your business plans, financial data, and strategic information are treated with the highest level of professional discretion and are never shared with third parties without your explicit written consent.',
  },
  {
    q: 'What kinds of businesses do you typically work with?',
    a: 'We work with a broad range of clients — from MSMEs seeking their first institutional funding to established businesses looking to expand, restructure, or invest. We also advise real estate developers, corporate teams requiring training, and individual investors building commercial or residential portfolios.',
  },
  {
    q: 'How long does the project funding or DPR process typically take?',
    a: 'Timelines vary depending on the complexity of the project, the lending institution involved, and the completeness of the information provided. A standard DPR and bank submission process typically takes 3–6 weeks. We communicate realistic timelines upfront and keep you informed at every stage.',
  },
  {
    q: 'Do you work with specific banks or lending institutions?',
    a: 'Our team has established working relationships with public sector banks, private banks, NBFCs, SIDBI, and CGTMSE-backed lenders. We are not tied to any single institution — our goal is to identify the most appropriate and cost-effective funding structure for your specific requirement.',
  },
  {
    q: 'What documents or information will I need to provide to get started?',
    a: 'For project funding engagements, you will typically need to share basic business details, existing financial statements, a brief on the proposed project, and details of any existing credit facilities. For investment planning or training engagements, requirements differ and are discussed during the discovery call. We guide you through every documentation requirement.',
  },
  {
    q: 'Are your fees fixed or success-based?',
    a: 'Our fee structure is discussed transparently at the outset and varies based on the nature and scope of the engagement. Some services operate on a fixed professional fee basis, while others may include a performance-linked component. There are no hidden charges — everything is agreed upon before work begins.',
  },
  {
    q: 'Can you help businesses that have previously had a loan rejection?',
    a: "Yes. In fact, this is an area where our institutional background provides significant value. We can review the reasons for a prior rejection, restructure the proposal to address lender concerns, and identify alternative funding pathways — including government-backed schemes — that may be better suited to the business's profile.",
  },
  {
    q: 'Do you offer training programmes for individual professionals, or only for teams?',
    a: 'Our training programmes are designed primarily for teams — sales departments, NBFC frontline and leadership teams, and corporate workforces. However, we can structure focused one-on-one coaching engagements for senior professionals or business owners who require personalised leadership or performance development support.',
  },
  {
    q: 'How do I get started with KSK Advisors?',
    a: 'The simplest step is to book a call with our team. During this introductory conversation, we will listen to your requirements, assess how we can help, and outline a clear path forward — with no obligation. You can reach us via the contact details on this page or through the booking form below.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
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
    <section id="faq" className="relative py-24 lg:py-32 bg-navy-900" ref={ref}>
      <div className="absolute inset-0 geo-pattern opacity-20" />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="section-tag">Frequently Asked Questions</span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-semibold text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Your Questions, Answered
          </h2>
          <div className="gold-divider w-24 mx-auto mt-6" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card rounded-xl overflow-hidden animate-on-scroll"
              style={{ transitionDelay: `${i * 40}ms` }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-start justify-between p-5 text-left hover:bg-white/3 transition-colors gap-4"
              >
                <span className="text-sm font-medium text-white leading-relaxed">{faq.q}</span>
                <ChevronDown size={16} className={`text-gold-500 flex-shrink-0 mt-0.5 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <div className="h-px bg-gold-500/10 mb-4" />
                  <p className="text-sm text-white/55 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center animate-on-scroll">
          <p className="text-white/40 text-sm mb-5">Still have questions? We're one call away.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="#schedule" className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold">Book a Free Call</a>
            <a href="https://wa.me/919891216570" target="_blank" rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl text-sm font-medium bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/20 transition-all">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
