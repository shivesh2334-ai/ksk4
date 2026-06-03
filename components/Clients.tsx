'use client';

import { useInView } from 'react-intersection-observer';
import { Star, Quote } from 'lucide-react';
import { CLIENTS, TESTIMONIALS } from '@/lib/data';
import { useState } from 'react';

export default function Clients() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonial = TESTIMONIALS[activeTestimonial];

  return (
    <section id="clients" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 dots-pattern opacity-25" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div
          className="text-center mb-16"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s ease',
          }}
        >
          <div className="section-label mb-4 justify-center">Clients & Work in Progress</div>
          <h2
            className="section-title mb-4"
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, color: '#071228' }}
          >
            Trusted by Leading Developers
            <br />
            <span style={{ color: '#C49A22' }}>Across Delhi-NCR</span>
          </h2>
          <p className="font-sans max-w-xl mx-auto" style={{ color: '#0A1A38', opacity: 0.6 }}>
            From residential townships to commercial complexes — these projects represent active
            mandates and completed advisory engagements.
          </p>
        </div>

        {/* Client cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {CLIENTS.map((client, i) => (
            <div
              key={client.id}
              className="service-card p-6 text-center group"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.7s ease ${0.1 + i * 0.1}s`,
              }}
            >
              {/* Status badge */}
              <div className="flex justify-end mb-4">
                <span
                  className="text-xs font-sans px-2.5 py-1 rounded-full flex items-center gap-1.5"
                  style={{
                    background: 'rgba(22,163,74,0.08)',
                    border: '1px solid rgba(22,163,74,0.2)',
                    color: '#16A34A',
                  }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  {client.status}
                </span>
              </div>

              {/* Logo circle */}
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-800 mx-auto mb-4 transition-all duration-300 group-hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #0A1A38, #0E2147)',
                  border: '2px solid rgba(196,154,34,0.2)',
                  color: '#DAAA2A',
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: 800,
                }}
              >
                {client.logo}
              </div>

              <h3
                className="font-display font-700 text-lg mb-1.5"
                style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, color: '#071228' }}
              >
                {client.name}
              </h3>
              <div
                className="text-xs font-sans mb-3"
                style={{ color: '#C49A22' }}
              >
                {client.sector}
              </div>
              <p className="text-sm font-sans leading-relaxed" style={{ color: '#0A1A38', opacity: 0.6 }}>
                {client.description}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div
          className="grid lg:grid-cols-3 gap-6"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease 0.35s',
          }}
        >
          {/* Big featured testimonial */}
          <div
            className="lg:col-span-2 rounded-3xl p-8 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #040B18 0%, #0A1A38 50%, #0E2147 100%)',
              border: '1px solid rgba(196,154,34,0.2)',
            }}
          >
            <div
              className="absolute top-0 right-0 w-48 h-48 opacity-10"
              style={{ background: 'radial-gradient(circle, #C49A22, transparent)' }}
            />

            <Quote className="w-10 h-10 mb-6 relative z-10" style={{ color: '#C49A22', opacity: 0.4 }} />

            <blockquote
              className="font-body text-white text-lg leading-relaxed mb-8 relative z-10"
              style={{ fontFamily: 'Libre Baskerville, serif', fontStyle: 'italic' }}
            >
              "{testimonial.quote}"
            </blockquote>

            <div className="flex items-center justify-between relative z-10">
              <div>
                <div className="font-sans font-600 text-white mb-0.5" style={{ fontWeight: 600 }}>
                  {testimonial.name}
                </div>
                <div className="text-xs font-sans" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {testimonial.title} · {testimonial.company}
                </div>
                <div className="text-xs font-sans mt-1" style={{ color: '#C49A22', opacity: 0.7 }}>
                  {testimonial.service}
                </div>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" style={{ color: '#DAAA2A' }} />
                ))}
              </div>
            </div>

            {/* Navigation dots */}
            <div className="flex gap-2 mt-6 pt-6 border-t border-white/10 relative z-10">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className="transition-all duration-200"
                  style={{
                    width: activeTestimonial === i ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '4px',
                    background: activeTestimonial === i ? '#DAAA2A' : 'rgba(255,255,255,0.2)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Stack of other testimonials */}
          <div className="flex flex-col gap-4">
            {TESTIMONIALS.filter((_, i) => i !== activeTestimonial).slice(0, 2).map((t) => (
              <div
                key={t.id}
                className="rounded-2xl p-5 cursor-pointer service-card"
                onClick={() => setActiveTestimonial(TESTIMONIALS.indexOf(t))}
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" style={{ color: '#DAAA2A' }} />
                  ))}
                </div>
                <p
                  className="text-sm font-sans leading-relaxed mb-4"
                  style={{ color: '#0A1A38', opacity: 0.7 }}
                >
                  "{t.quote.slice(0, 120)}…"
                </p>
                <div>
                  <div className="text-sm font-sans font-600" style={{ fontWeight: 600, color: '#0E2147' }}>
                    {t.name}
                  </div>
                  <div className="text-xs font-sans" style={{ color: '#0A1A38', opacity: 0.5 }}>
                    {t.title} · {t.company}
                  </div>
                </div>
              </div>
            ))}

            {/* Rating summary */}
            <div
              className="rounded-2xl p-5 text-center"
              style={{
                background: 'rgba(196,154,34,0.06)',
                border: '1px solid rgba(196,154,34,0.15)',
              }}
            >
              <div
                className="font-display text-4xl font-800 mb-2"
                style={{ fontFamily: 'Playfair Display, serif', fontWeight: 800, color: '#C49A22' }}
              >
                5.0
              </div>
              <div className="flex justify-center gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" style={{ color: '#DAAA2A' }} />
                ))}
              </div>
              <div className="text-xs font-sans" style={{ color: '#0A1A38', opacity: 0.6 }}>
                Average client rating · {TESTIMONIALS.length} reviews
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
