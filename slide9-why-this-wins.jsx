import React from 'react';

const LayerIcon = ({ color }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={color}>
    <polygon points="12 2 2 7 12 12 22 7 12 2"/>
    <polyline points="2 17 12 22 22 17"/>
    <polyline points="2 12 12 17 22 12"/>
  </svg>
);

const AssetItem = ({ icon, label, sublabel }) => (
  <div className="flex items-center gap-3 py-3">
    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
      <span className="text-lg">{icon}</span>
    </div>
    <div>
      <p className="text-sm font-semibold text-slate-800">{label}</p>
      <p className="text-xs text-slate-400">{sublabel}</p>
    </div>
  </div>
);

const MetricCard = ({ value, label, target, color, bgColor }) => (
  <div className={`${bgColor} rounded-xl p-4 border border-slate-100`}>
    <div className="flex items-start justify-between mb-2">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
    </div>
    <p className={`text-sm text-slate-600 leading-relaxed mb-2`}>{value}</p>
    {target && (
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${color}`} />
        <span className="text-xs font-medium text-slate-500">{target}</span>
      </div>
    )}
  </div>
);

export default function WhyThisWins() {
  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: '#faf9ff' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Strategy 2026 | Why This Sequencing Wins</p>
          <h1 className="text-2xl font-bold text-slate-800 leading-snug">
            Every phase gives us data ownership and operational leverage that compounds into the next.
          </h1>
        </div>

        <div className="flex gap-6">
          {/* Left: What we'll own — stacked layers */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl border border-indigo-100 p-6 h-full">
              <div className="flex items-center gap-2 mb-5">
                <LayerIcon color="text-indigo-500" />
                <h2 className="text-lg font-bold text-slate-800">What we'll own</h2>
              </div>

              <div className="space-y-0">
                <AssetItem
                  icon="📊"
                  label="Transaction feed"
                  sublabel="Foundation for all automation"
                />
                <div className="border-t border-slate-100" />
                <AssetItem
                  icon="📄"
                  label="Invoice generation"
                  sublabel="AR data at the source"
                />
                <div className="border-t border-slate-100" />
                <AssetItem
                  icon="🧾"
                  label="Receipt & bill data"
                  sublabel="AP data at the source"
                />
                <div className="border-t border-slate-100" />
                <AssetItem
                  icon="📒"
                  label="Chart of Accounts / General Ledger"
                  sublabel="Enables auto-booking without integration friction"
                />
                <div className="border-t border-slate-100" />
                <AssetItem
                  icon="🤝"
                  label="Accountant relationship"
                  sublabel="Forcing function for adoption"
                />
              </div>
            </div>
          </div>

          {/* Right: How we'll know — KPI dashboard */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl border border-emerald-100 p-6 h-full">
              <div className="flex items-center gap-2 mb-5">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                </svg>
                <h2 className="text-lg font-bold text-slate-800">How we'll know it's working</h2>
              </div>

              <div className="space-y-3">
                <MetricCard
                  label="Reconciliation accuracy"
                  value="% of invoices auto-reconciled correctly — not just automatically"
                  color="bg-emerald-500"
                  bgColor="bg-emerald-50"
                />
                <MetricCard
                  label="Booking accuracy"
                  value="% of auto-booked transactions requiring no correction"
                  color="bg-sky-500"
                  bgColor="bg-sky-50"
                />
                <MetricCard
                  label="Error detection speed"
                  value="Time from mistake to surfacing"
                  color="bg-amber-500"
                  bgColor="bg-amber-50"
                />
                <MetricCard
                  label="Confidence compliance"
                  value="% of low-confidence actions routed to human review"
                  color="bg-violet-500"
                  bgColor="bg-violet-50"
                />
                <MetricCard
                  label="Efficiency ratio"
                  value="Customers per accountant"
                  target="Target: 150:1 by EOY, 300:1 by 2027"
                  color="bg-indigo-500"
                  bgColor="bg-indigo-50"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
