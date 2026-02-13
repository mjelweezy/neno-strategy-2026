import React from 'react';

const ShieldIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="M9 12l2 2 4-4"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 20V10M12 20V4M6 20v-6"/>
  </svg>
);

const StopIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 8v4M12 16h.01"/>
  </svg>
);

const TrustPillar = ({ icon, title, color, bgColor, borderColor, items }) => (
  <div className={`flex-1 rounded-2xl border ${borderColor} bg-white overflow-hidden`}>
    {/* Header */}
    <div className={`${bgColor} px-5 py-4 flex items-center gap-3`}>
      <div className={color}>{icon}</div>
      <h3 className={`text-lg font-bold ${color}`}>{title}</h3>
    </div>

    {/* Items */}
    <div className="p-5 space-y-0">
      {items.map((item, i) => (
        <div key={i} className={`flex items-start gap-3 py-3 ${i < items.length - 1 ? 'border-b border-slate-100' : ''}`}>
          <div className={`w-6 h-6 rounded-lg ${bgColor} flex items-center justify-center flex-shrink-0 mt-0.5`}>
            <span className={`text-xs font-bold ${color}`}>{i + 1}</span>
          </div>
          <span className="text-sm text-slate-700 leading-relaxed">{item}</span>
        </div>
      ))}
    </div>
  </div>
);

export default function TrustArchitecture() {
  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: '#faf9ff' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Strategy 2026 | Trust Architecture</p>
          <h1 className="text-2xl font-bold text-slate-800 leading-snug mb-3">
            <span className="text-slate-400">Autonomy without visible trust mechanisms creates risk. </span>
            Here's how we'll measure correctness, surface errors, grow confidence, and know when to stop.
          </h1>
        </div>

        {/* Three pillars */}
        <div className="flex gap-5 mb-8">
          <TrustPillar
            icon={<ShieldIcon />}
            title="Building Trust"
            color="text-emerald-700"
            bgColor="bg-emerald-50"
            borderColor="border-emerald-100"
            items={[
              "Confidence scoring on every auto-action",
              "Explainable decisions with full audit trail",
              "Human-in-the-loop for low-confidence actions",
              "Progressive delegation as accuracy improves",
            ]}
          />

          <TrustPillar
            icon={<ChartIcon />}
            title="Measuring Trust"
            color="text-sky-700"
            bgColor="bg-sky-50"
            borderColor="border-sky-100"
            items={[
              "Reconciliation correctness rate",
              "Error detection speed (time to surface)",
              "False positive / negative rates",
              "Trust score per workflow type",
            ]}
          />

          <TrustPillar
            icon={<StopIcon />}
            title="Protecting Trust"
            color="text-amber-700"
            bgColor="bg-amber-50"
            borderColor="border-amber-100"
            items={[
              "Threshold triggers for human review",
              "Automatic slowdown when confidence drops",
              "Hard stops for anomalies",
              "Accountant override always available",
            ]}
          />
        </div>

        {/* Bottom tagline */}
        <div className="bg-white rounded-2xl border border-slate-200 px-8 py-5 text-center">
          <p className="text-xl font-bold text-slate-800">
            We scale automation as trust compounds.
          </p>
        </div>
      </div>
    </div>
  );
}
