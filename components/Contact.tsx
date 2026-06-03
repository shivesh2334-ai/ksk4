'use client';
import { useState, useRef, useEffect } from 'react';
import { MapPin, Phone, Mail, Send, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setSent(true);
      setForm({ name: '', phone: '', email: '', service: '', message: '' });
    } catch {
      alert('Error sending. Please email kshambhu2006@gmail.com directly.');
    }
    setSubmitting(false);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-navy-950 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 geo-pattern opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="section-tag">Get in Touch</span>
          <h2
            className="mt-4 text-4xl lg:text-5xl font-semibold text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Let's Talk About <span className="text-gold-gradient">Your Project</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-5 animate-on-scroll">
            {[
              {
                icon: MapPin,
                label: 'Office',
                value: 'Aditya City Centre\nIndirapuram, Ghaziabad\nUttar Pradesh',
              },
              {
                icon: Phone,
                label: 'Phone / WhatsApp',
                value: '+91 98912 16570',
                href: 'tel:+919891216570',
              },
              {
                icon: Mail,
                label: 'Email',
                value: 'kshambhu2006@gmail.com',
                href: 'mailto:kshambhu2006@gmail.com',
              },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="glass-card rounded-xl p-5 flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-gold-500" />
                </div>
                <div>
                  <p className="text-xs text-white/40 mb-1 uppercase tracking-wide">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm text-white hover:text-gold-400 transition-colors whitespace-pre-line">{value}</a>
                  ) : (
                    <p className="text-sm text-white whitespace-pre-line">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919891216570?text=Hello%20KSK%20Advisors%2C%20I%27d%20like%20to%20enquire%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-5 rounded-xl border border-[#25D366]/30 bg-[#25D366]/5 hover:bg-[#25D366]/10 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#25D366]/20 flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#25D366]">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#25D366]">Chat on WhatsApp</p>
                <p className="text-xs text-white/40">Typically responds within 1 hour</p>
              </div>
            </a>

            {/* Office hours */}
            <div className="glass-card rounded-xl p-5">
              <p className="text-xs text-white/40 uppercase tracking-wide mb-3">Office Hours</p>
              <div className="space-y-2 text-sm">
                {[
                  { day: 'Monday – Saturday', time: '9:00 AM – 7:00 PM' },
                  { day: 'Sunday', time: 'By Appointment' },
                ].map(({ day, time }) => (
                  <div key={day} className="flex justify-between">
                    <span className="text-white/50">{day}</span>
                    <span className="text-gold-400 font-medium">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3 animate-on-scroll">
            <div className="glass-card rounded-2xl p-8">
              {sent ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mx-auto mb-4">
                    <Send size={28} className="text-gold-500" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Message Sent!
                  </h3>
                  <p className="text-white/50 text-sm">We'll respond within 4 business hours.</p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-semibold text-white mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Send Us a Message
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block">Full Name *</label>
                      <input type="text" placeholder="Your name" value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="form-input w-full px-4 py-3 rounded-xl text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block">Phone Number *</label>
                      <input type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="form-input w-full px-4 py-3 rounded-xl text-sm" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-xs text-white/40 mb-1.5 block">Email Address</label>
                      <input type="email" placeholder="your@email.com" value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="form-input w-full px-4 py-3 rounded-xl text-sm" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-xs text-white/40 mb-1.5 block">Service of Interest</label>
                      <select value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="form-input w-full px-4 py-3 rounded-xl text-sm">
                        <option value="">Select a service...</option>
                        <option>Project Planning & DPR</option>
                        <option>Capital Syndication / Loan</option>
                        <option>Real Estate Funding</option>
                        <option>Investment Planning</option>
                        <option>Corporate Training</option>
                        <option>CMA Data Preparation</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-xs text-white/40 mb-1.5 block">Your Message</label>
                      <textarea rows={4} placeholder="Tell us about your project, funding requirement, or training need..."
                        value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="form-input w-full px-4 py-3 rounded-xl text-sm resize-none" />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-6">
                    <button
                      onClick={handleSubmit}
                      disabled={!form.name || !form.phone || submitting}
                      className="btn-primary flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold flex-1 sm:flex-none justify-center disabled:opacity-40"
                    >
                      <Send size={15} />
                      {submitting ? 'Sending...' : 'Send Message'}
                    </button>
                    <a
                      href="#schedule"
                      className="btn-outline flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium flex-1 sm:flex-none justify-center"
                    >
                      <MessageSquare size={15} />
                      Book a Call Instead
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
