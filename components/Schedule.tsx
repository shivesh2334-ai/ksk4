'use client';
import { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle, ArrowRight } from 'lucide-react';

const slots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];
const serviceOptions = [
  'Project Planning & DPR',
  'Project Loan / Capital Syndication',
  'Real Estate Project Funding',
  'Investment Planning',
  'Sales & Motivational Training',
  'MSME / SIDBI Schemes',
  'CMA Data Preparation',
  'Other',
];

const today = new Date();
const generateDates = () => {
  const dates = [];
  let d = new Date(today);
  for (let i = 0; i < 14; i++) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) { // Skip Sundays
      dates.push(new Date(d));
    }
    if (dates.length === 7) break;
  }
  return dates;
};

const formatDate = (d: Date) =>
  d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

export default function Schedule() {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [service, setService] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const dates = generateDates();

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await fetch('/api/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          date: selectedDate?.toDateString(),
          time: selectedSlot,
          service,
        }),
      });
      setSubmitted(true);
    } catch (e) {
      alert('Something went wrong. Please WhatsApp us directly at +91 98912 16570.');
    }
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <section id="schedule" className="relative py-24 bg-navy-900">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="glass-card rounded-2xl p-12">
            <div className="w-20 h-20 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-gold-500" />
            </div>
            <h3
              className="text-3xl font-semibold text-white mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Consultation Requested!
            </h3>
            <p className="text-white/50 mb-6">
              Our team will confirm your slot within 2 hours. You'll receive a WhatsApp confirmation on <strong className="text-white">{form.phone}</strong>.
            </p>
            <div className="p-4 rounded-xl bg-white/3 border border-white/5 mb-8 text-sm text-white/60">
              <p><strong className="text-gold-400">Date:</strong> {selectedDate?.toDateString()}</p>
              <p><strong className="text-gold-400">Time:</strong> {selectedSlot}</p>
              <p><strong className="text-gold-400">Service:</strong> {service}</p>
            </div>
            <a
              href={`https://wa.me/919891216570?text=Hi%2C%20I%20just%20booked%20a%20consultation%20for%20${encodeURIComponent(selectedDate?.toDateString() || '')}%20at%20${encodeURIComponent(selectedSlot)}%20for%20${encodeURIComponent(service)}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
            >
              Confirm via WhatsApp
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="schedule" className="relative py-24 bg-navy-900">
      <div className="absolute inset-0 geo-pattern opacity-20" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-tag">Book a Meeting</span>
          <h2
            className="mt-4 text-4xl lg:text-5xl font-semibold text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Schedule Your <span className="text-gold-gradient">Free Consultation</span>
          </h2>
          <p className="mt-3 text-white/40 text-sm">30-minute strategy session — no obligation, no pitch, just answers.</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-3 mb-10">
          {['Service', 'Date & Time', 'Your Details'].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  step > i + 1
                    ? 'bg-gold-500 text-navy-950'
                    : step === i + 1
                    ? 'bg-gold-500/20 border-2 border-gold-500 text-gold-400'
                    : 'bg-white/5 text-white/30'
                }`}
              >
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span className={`text-xs ${step === i + 1 ? 'text-white' : 'text-white/30'} hidden sm:block`}>{s}</span>
              {i < 2 && <div className="w-8 h-px bg-white/10" />}
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-8">
          {/* Step 1 — Service */}
          {step === 1 && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <MessageSquare size={18} className="text-gold-500" />
                What would you like to discuss?
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {serviceOptions.map((s) => (
                  <button
                    key={s}
                    onClick={() => setService(s)}
                    className={`p-4 rounded-xl text-sm text-left transition-all duration-200 border ${
                      service === s
                        ? 'bg-gold-500/10 border-gold-500/40 text-gold-400'
                        : 'border-white/5 text-white/50 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  disabled={!service}
                  className="btn-primary flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continue <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* Step 2 — Date & Time */}
          {step === 2 && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Calendar size={18} className="text-gold-500" />
                Pick a Date & Time
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-7 gap-2 mb-6">
                {dates.map((d, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedDate(d)}
                    className={`p-2 rounded-xl text-center transition-all duration-200 border text-xs ${
                      selectedDate?.toDateString() === d.toDateString()
                        ? 'bg-gold-500 border-gold-500 text-navy-950 font-semibold'
                        : 'border-white/5 text-white/50 hover:border-gold-500/30 hover:text-white'
                    }`}
                  >
                    <div className="font-medium">{d.toLocaleDateString('en-IN', { weekday: 'short' })}</div>
                    <div className="text-lg font-semibold mt-0.5">{d.getDate()}</div>
                    <div className="opacity-70">{d.toLocaleDateString('en-IN', { month: 'short' })}</div>
                  </button>
                ))}
              </div>

              {selectedDate && (
                <div className="grid grid-cols-4 gap-2 mb-6">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2.5 px-3 rounded-lg text-sm transition-all border ${
                        selectedSlot === slot
                          ? 'bg-gold-500/10 border-gold-500/40 text-gold-400 font-medium'
                          : 'border-white/5 text-white/40 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex gap-3 justify-end">
                <button onClick={() => setStep(1)} className="btn-outline px-5 py-2.5 rounded-xl text-sm">Back</button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!selectedDate || !selectedSlot}
                  className="btn-primary flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-40"
                >
                  Continue <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* Step 3 — Details */}
          {step === 3 && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <User size={18} className="text-gold-500" />
                Your Details
              </h3>

              {/* Booking summary */}
              <div className="p-4 rounded-xl bg-gold-500/5 border border-gold-500/20 mb-6 text-sm">
                <div className="flex flex-wrap gap-4 text-white/60">
                  <span className="flex items-center gap-1.5"><Calendar size={13} className="text-gold-500" /> {selectedDate?.toDateString()}</span>
                  <span className="flex items-center gap-1.5"><Clock size={13} className="text-gold-500" /> {selectedSlot}</span>
                  <span className="flex items-center gap-1.5"><MessageSquare size={13} className="text-gold-500" /> {service}</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/40 mb-1.5 block">Full Name *</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="form-input w-full px-4 py-3 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/40 mb-1.5 block">Mobile Number *</label>
                  <input
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="form-input w-full px-4 py-3 rounded-xl text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs text-white/40 mb-1.5 block">Email Address</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="form-input w-full px-4 py-3 rounded-xl text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs text-white/40 mb-1.5 block">Tell us about your project (optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Brief description of your funding requirement or training need..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="form-input w-full px-4 py-3 rounded-xl text-sm resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end mt-6">
                <button onClick={() => setStep(2)} className="btn-outline px-5 py-2.5 rounded-xl text-sm">Back</button>
                <button
                  onClick={handleSubmit}
                  disabled={!form.name || !form.phone || submitting}
                  className="btn-primary flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-40"
                >
                  {submitting ? 'Booking...' : 'Confirm Consultation'}
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
