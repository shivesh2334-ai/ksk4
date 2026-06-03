'use client';
import { useState } from 'react';
import { Calculator, TrendingUp, Info } from 'lucide-react';

export default function ROICalculator() {
  const [loanAmount, setLoanAmount] = useState(50);
  const [tenure, setTenure] = useState(5);
  const [rate, setRate] = useState(10.5);
  const [projectCost, setProjectCost] = useState(80);

  const emi = () => {
    const p = loanAmount * 100000;
    const r = rate / 12 / 100;
    const n = tenure * 12;
    return (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  };

  const totalInterest = emi() * tenure * 12 - loanAmount * 100000;
  const promoterContribution = projectCost - loanAmount;
  const leverageRatio = ((loanAmount / projectCost) * 100).toFixed(0);

  const fmt = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
    return `₹${Math.round(val).toLocaleString('en-IN')}`;
  };

  return (
    <section className="relative py-24 bg-navy-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-tag">Loan Estimator</span>
          <h2
            className="mt-4 text-4xl lg:text-5xl font-semibold text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Estimate Your <span className="text-gold-gradient">Project Finance</span>
          </h2>
          <p className="mt-3 text-white/40 text-sm max-w-lg mx-auto">
            A quick indicative calculator — our advisors will provide a precise, bankable structure.
          </p>
        </div>

        <div className="glass-card rounded-2xl p-8 lg:p-10">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Inputs */}
            <div className="space-y-6">
              <div>
                <label className="flex items-center justify-between text-sm text-white/60 mb-3">
                  <span>Loan Requirement</span>
                  <span className="text-gold-400 font-semibold text-base">₹{loanAmount} Lakh</span>
                </label>
                <input
                  type="range" min="5" max="500" step="5" value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: '#C9A84C', background: `linear-gradient(to right, #C9A84C ${(loanAmount - 5) / (500 - 5) * 100}%, rgba(255,255,255,0.1) 0%)` }}
                />
                <div className="flex justify-between text-xs text-white/20 mt-1"><span>₹5L</span><span>₹500L</span></div>
              </div>

              <div>
                <label className="flex items-center justify-between text-sm text-white/60 mb-3">
                  <span>Total Project Cost</span>
                  <span className="text-gold-400 font-semibold text-base">₹{projectCost} Lakh</span>
                </label>
                <input
                  type="range" min={loanAmount} max="1000" step="10" value={projectCost}
                  onChange={(e) => setProjectCost(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: '#C9A84C', background: `linear-gradient(to right, #C9A84C ${(projectCost - loanAmount) / (1000 - loanAmount) * 100}%, rgba(255,255,255,0.1) 0%)` }}
                />
              </div>

              <div>
                <label className="flex items-center justify-between text-sm text-white/60 mb-3">
                  <span>Tenure</span>
                  <span className="text-gold-400 font-semibold text-base">{tenure} Years</span>
                </label>
                <input
                  type="range" min="1" max="15" step="1" value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: '#C9A84C' }}
                />
              </div>

              <div>
                <label className="flex items-center justify-between text-sm text-white/60 mb-3">
                  <span>Interest Rate (p.a.)</span>
                  <span className="text-gold-400 font-semibold text-base">{rate.toFixed(1)}%</span>
                </label>
                <input
                  type="range" min="8" max="16" step="0.25" value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: '#C9A84C' }}
                />
                <div className="flex justify-between text-xs text-white/20 mt-1"><span>8%</span><span>16%</span></div>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-4">
              {[
                { label: 'Monthly EMI', value: fmt(emi()), highlight: true },
                { label: 'Total Interest Payable', value: fmt(totalInterest) },
                { label: 'Promoter Contribution', value: `₹${promoterContribution} L` },
                { label: 'Bank Leverage Ratio', value: `${leverageRatio}%` },
                { label: 'Total Repayment', value: fmt(emi() * tenure * 12) },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-between p-4 rounded-xl border ${
                    item.highlight
                      ? 'bg-gold-500/10 border-gold-500/30'
                      : 'bg-white/3 border-white/5'
                  }`}
                >
                  <span className={`text-sm ${item.highlight ? 'text-gold-300 font-medium' : 'text-white/50'}`}>
                    {item.label}
                  </span>
                  <span
                    className={`font-semibold ${item.highlight ? 'text-gold-400 text-xl' : 'text-white text-base'}`}
                    style={item.highlight ? { fontFamily: "'Cormorant Garamond', serif" } : {}}
                  >
                    {item.value}
                  </span>
                </div>
              ))}

              <div className="flex items-start gap-2 p-3 rounded-lg bg-white/3 mt-2">
                <Info size={13} className="text-white/30 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-white/30 leading-relaxed">
                  Indicative only. Actual rates depend on business profile, collateral, and lender. KSK Advisors can negotiate significantly better terms through direct bank relationships.
                </p>
              </div>

              <a
                href="#schedule"
                className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold mt-2"
              >
                <Calculator size={16} />
                Get a Precise Funding Structure
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
