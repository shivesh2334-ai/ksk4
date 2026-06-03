'use client';

import { useState, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';
import { Calculator, ArrowRight, Info } from 'lucide-react';
import { formatCurrency, getWhatsAppLink } from '@/lib/utils';

const LOAN_TYPES = [
  { id: 'term', label: 'Term Loan', multiplier: 5, maxLTV: 70 },
  { id: 'cc', label: 'Cash Credit (CC)', multiplier: 3, maxLTV: 80 },
  { id: 'cgtmse', label: 'CGTMSE Loan', multiplier: 4, maxLTV: 75 },
  { id: 'sidbi', label: 'SIDBI MSME', multiplier: 4.5, maxLTV: 75 },
  { id: 'realestate', label: 'Real Estate / Construction Loan', multiplier: 6, maxLTV: 65 },
];

export default function LoanCalculator() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [loanType, setLoanType] = useState(LOAN_TYPES[0]);
  const [monthlyTurnover, setMonthlyTurnover] = useState(500000);
  const [projectCost, setProjectCost] = useState(2000000);
  const [businessAge, setBusinessAge] = useState(3);
  const [result, setResult] = useState<null | {
    eligible: number;
    maxLoan: number;
    interest: number;
    emi: number;
    tenure: number;
    confidence: string;
  }>(null);

  const calculate = useCallback(() => {
    const annualTurnover = monthlyTurnover * 12;
    const turnovBased = annualTurnover * loanType.multiplier * 0.15;
    const projectBased = (projectCost * loanType.maxLTV) / 100;
    const eligible = Math.min(turnovBased, projectBased);

    // Age boost
    const ageMultiplier = businessAge >= 5 ? 1.2 : businessAge >= 3 ? 1.0 : 0.8;
    const maxLoan = eligible * ageMultiplier;

    const rate = loanType.id === 'cgtmse' ? 9.5 : loanType.id === 'sidbi' ? 8.75 : 10.5;
    const tenure = loanType.id === 'cc' ? 1 : 7;
    const monthRate = rate / 100 / 12;
    const months = tenure * 12;
    const emi =
      loanType.id === 'cc'
        ? (maxLoan * rate) / 100 / 12
        : (maxLoan * monthRate * Math.pow(1 + monthRate, months)) /
          (Math.pow(1 + monthRate, months) - 1);

    const confidence =
      maxLoan > 10000000 ? 'High (85–94%)' : maxLoan > 2000000 ? 'Good (75–85%)' : 'Moderate (60–75%)';

    setResult({
      eligible: Math.round(eligible),
      maxLoan: Math.round(maxLoan),
      interest: rate,
      emi: Math.round(emi),
      tenure,
      confidence,
    });
  }, [loanType, monthlyTurnover, projectCost, businessAge]);

  const fmtCr = (v: number) => {
    if (v >= 10000000) return `₹${(v / 10000000).toFixed(2)} Cr`;
    if (v >= 100000) return `₹${(v / 100000).toFixed(1)} L`;
    return `₹${v.toLocaleString('en-IN')}`;
  };

  return (
    <section
      id="calculator"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #020709 0%, #040B18 50%, #071228 100%)' }}
    >
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div
        className="absolute top-1/2 right-0 w-96 h-96 -translate-y-1/2 opacity-8"
        style={{ background: 'radial-gradient(circle, #C49A22, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div
          className="text-center max-w-2xl mx-auto mb-14"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s ease',
          }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Calculator className="w-5 h-5" style={{ color: '#C49A22' }} />
            <div className="section-label" style={{ color: '#DAAA2A' }}>Loan Eligibility Tool</div>
          </div>
          <h2
            className="section-title text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}
          >
            Estimate Your Funding{' '}
            <span style={{ color: '#DAAA2A' }}>Eligibility</span>
          </h2>
          <p className="font-sans" style={{ color: 'rgba(255,255,255,0.5)' }}>
            An indicative estimate based on industry averages. Our advisors will provide a
            precise assessment after reviewing your project profile.
          </p>
        </div>

        <div
          className="grid lg:grid-cols-5 gap-8"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s ease 0.2s',
          }}
        >
          {/* Input panel */}
          <div
            className="lg:col-span-3 rounded-3xl p-8"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(12px)',
            }}
          >
            {/* Loan Type */}
            <div className="mb-6">
              <label className="text-xs font-sans tracking-widest mb-3 block" style={{ color: '#C49A22', letterSpacing: '0.15em' }}>
                SELECT LOAN TYPE
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {LOAN_TYPES.map((lt) => (
                  <button
                    key={lt.id}
                    onClick={() => { setLoanType(lt); setResult(null); }}
                    className="px-3 py-2.5 rounded-xl text-xs font-sans text-left transition-all duration-200"
                    style={{
                      background: loanType.id === lt.id ? 'rgba(196,154,34,0.15)' : 'rgba(255,255,255,0.03)',
                      border: loanType.id === lt.id ? '1px solid rgba(196,154,34,0.4)' : '1px solid rgba(255,255,255,0.08)',
                      color: loanType.id === lt.id ? '#DAAA2A' : 'rgba(255,255,255,0.5)',
                      fontWeight: loanType.id === lt.id ? 600 : 400,
                    }}
                  >
                    {lt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-6">
              {/* Monthly turnover */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-sans" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    Monthly Business Turnover
                  </label>
                  <span className="text-sm font-sans font-600" style={{ color: '#DAAA2A', fontWeight: 600 }}>
                    {fmtCr(monthlyTurnover)}
                  </span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="5000000"
                  step="50000"
                  value={monthlyTurnover}
                  onChange={(e) => { setMonthlyTurnover(Number(e.target.value)); setResult(null); }}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #C49A22 ${((monthlyTurnover - 50000) / (5000000 - 50000)) * 100}%, rgba(255,255,255,0.15) 0%)`,
                  }}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-xs font-sans" style={{ color: 'rgba(255,255,255,0.3)' }}>₹50K</span>
                  <span className="text-xs font-sans" style={{ color: 'rgba(255,255,255,0.3)' }}>₹50L</span>
                </div>
              </div>

              {/* Project cost */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-sans" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    Total Project / Asset Cost
                  </label>
                  <span className="text-sm font-sans font-600" style={{ color: '#DAAA2A', fontWeight: 600 }}>
                    {fmtCr(projectCost)}
                  </span>
                </div>
                <input
                  type="range"
                  min="500000"
                  max="100000000"
                  step="500000"
                  value={projectCost}
                  onChange={(e) => { setProjectCost(Number(e.target.value)); setResult(null); }}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #C49A22 ${((projectCost - 500000) / (100000000 - 500000)) * 100}%, rgba(255,255,255,0.15) 0%)`,
                  }}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-xs font-sans" style={{ color: 'rgba(255,255,255,0.3)' }}>₹5L</span>
                  <span className="text-xs font-sans" style={{ color: 'rgba(255,255,255,0.3)' }}>₹10 Cr</span>
                </div>
              </div>

              {/* Business age */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-sans" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    Business / Entity Age
                  </label>
                  <span className="text-sm font-sans font-600" style={{ color: '#DAAA2A', fontWeight: 600 }}>
                    {businessAge} year{businessAge !== 1 ? 's' : ''}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={businessAge}
                  onChange={(e) => { setBusinessAge(Number(e.target.value)); setResult(null); }}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #C49A22 ${((businessAge - 1) / 19) * 100}%, rgba(255,255,255,0.15) 0%)`,
                  }}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-xs font-sans" style={{ color: 'rgba(255,255,255,0.3)' }}>1 yr</span>
                  <span className="text-xs font-sans" style={{ color: 'rgba(255,255,255,0.3)' }}>20 yrs</span>
                </div>
              </div>
            </div>

            <button
              onClick={calculate}
              className="btn-gold w-full justify-center mt-8 text-sm"
            >
              Calculate My Eligibility
              <Calculator className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-2 mt-4">
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'rgba(255,255,255,0.25)' }} />
              <p className="text-xs font-sans" style={{ color: 'rgba(255,255,255,0.3)' }}>
                This is an indicative estimate only. Actual eligibility depends on CIBIL score,
                existing obligations, project profile, and lender discretion. Consult our advisors for a precise assessment.
              </p>
            </div>
          </div>

          {/* Result panel */}
          <div className="lg:col-span-2">
            {!result ? (
              <div
                className="rounded-3xl p-8 flex flex-col items-center justify-center text-center h-full min-h-64"
                style={{
                  background: 'rgba(196,154,34,0.04)',
                  border: '1px dashed rgba(196,154,34,0.2)',
                }}
              >
                <Calculator className="w-12 h-12 mb-4" style={{ color: 'rgba(196,154,34,0.3)' }} />
                <p className="text-sm font-sans" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  Set your parameters and click Calculate to see your indicative loan eligibility.
                </p>
              </div>
            ) : (
              <div
                className="rounded-3xl p-7 h-full"
                style={{
                  background: 'linear-gradient(135deg, #0A1A38, #0E2147)',
                  border: '1px solid rgba(196,154,34,0.25)',
                }}
              >
                <div className="text-xs tracking-widest mb-6 font-sans" style={{ color: '#C49A22', letterSpacing: '0.18em' }}>
                  ELIGIBILITY ESTIMATE
                </div>

                <div className="space-y-5 mb-7">
                  {[
                    { label: 'Indicative Loan Amount', value: fmtCr(result.maxLoan), highlight: true },
                    { label: 'Loan Type', value: loanType.label, highlight: false },
                    { label: 'Indicative Rate (p.a.)', value: `${result.interest}%`, highlight: false },
                    { label: 'Tenure', value: `${result.tenure} year${result.tenure > 1 ? 's' : ''}`, highlight: false },
                    { label: 'Indicative EMI', value: `${fmtCr(result.emi)}/mo`, highlight: false },
                    { label: 'Sanction Confidence', value: result.confidence, highlight: false },
                  ].map(({ label, value, highlight }) => (
                    <div key={label} className="flex justify-between items-center">
                      <span className="text-sm font-sans" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        {label}
                      </span>
                      <span
                        className="text-sm font-sans font-600"
                        style={{
                          fontWeight: highlight ? 800 : 600,
                          color: highlight ? '#DAAA2A' : 'white',
                          fontSize: highlight ? '1.25rem' : '0.875rem',
                          fontFamily: highlight ? 'Playfair Display, serif' : 'DM Sans, sans-serif',
                        }}
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-6 space-y-3">
                  <a
                    href={getWhatsAppLink(
                      `Hello KSK Advisors, I have estimated my loan eligibility at ${fmtCr(result.maxLoan)} for a ${loanType.label}. I would like to discuss this further.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold w-full justify-center text-sm"
                  >
                    Discuss This on WhatsApp
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => {
                      const el = document.querySelector('#demo');
                      if (el) {
                        const top = el.getBoundingClientRect().top + window.scrollY - 80;
                        window.scrollTo({ top, behavior: 'smooth' });
                      }
                    }}
                    className="btn-outline-gold w-full justify-center text-sm"
                    style={{ color: '#C49A22', borderColor: 'rgba(196,154,34,0.35)' }}
                  >
                    Book Expert Assessment
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
