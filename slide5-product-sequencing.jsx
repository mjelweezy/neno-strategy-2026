import React from 'react';

const PhaseCard = ({ number, title, subtitle, tagline, icon, items, belief, beliefNote, color, borderColor, bgGradient }) => (
  <div className="flex flex-col flex-1 min-w-0">
    {/* Phase number + connector */}
    <div className="flex items-center gap-3 mb-4">
      <div className={`w-10 h-10 rounded-xl ${bgGradient} text-white font-bold text-lg flex items-center justify-center shadow-md`}>
        {number}
      </div>
      {number < 3 && (
        <div className="flex-1 h-px bg-slate-200" />
      )}
    </div>

    {/* Main card */}
    <div className={`bg-white rounded-2xl border ${borderColor} p-5 flex-1 flex flex-col`}>
      {/* Icon */}
      <div className="text-3xl mb-3">{icon}</div>

      {/* Title block */}
      <h3 className={`text-lg font-bold ${color} mb-1`}>{title}</h3>
      <p className="text-sm text-slate-400 mb-4">{subtitle}</p>

      {/* Items */}
      <div className="space-y-2 mb-5">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${bgGradient} mt-1.5 flex-shrink-0`} />
            <span className="text-sm text-slate-600">{item}</span>
          </div>
        ))}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Belief callout */}
      <div className={`rounded-xl p-4 mt-auto`} style={{ backgroundColor: `${color === 'text-indigo-700' ? '#eef2ff' : color === 'text-violet-700' ? '#f5f3ff' : '#faf5ff'}` }}>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Our belief</p>
        <p className="text-sm font-medium text-slate-700 leading-relaxed">{belief}</p>
        {beliefNote && (
          <p className="text-xs text-slate-500 mt-2 italic">{beliefNote}</p>
        )}
      </div>
    </div>

    {/* Bottom label */}
    <div className="mt-3 text-center">
      <span className={`text-sm font-bold ${color}`}>{tagline}</span>
    </div>
  </div>
);

export default function ProductSequencing() {
  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: '#faf9ff' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-2">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Strategy 2026 | H1 Product Sequencing</p>
          <h1 className="text-2xl font-bold text-slate-800 leading-snug mb-3">
            <span className="text-slate-400">Our product sequencing logic: </span>
            Build a wedge by automating bookkeeping. Dig a moat by replacing the accounting core. Earn the right to deliver an autonomous future.
          </h1>
        </div>

        {/* Connector line */}
        <div className="flex items-center gap-0 mb-6 mt-8 px-5">
          <div className="w-3 h-3 rounded-full bg-indigo-500" />
          <div className="flex-1 h-0.5 bg-gradient-to-r from-indigo-300 via-violet-300 to-purple-300" />
          <div className="w-3 h-3 rounded-full bg-purple-500" />
        </div>

        {/* Three phase cards */}
        <div className="flex gap-5">
          <PhaseCard
            number={1}
            title="Automate Bookkeeping"
            subtitle="The wedge into the market"
            tagline="The Wedge"
            icon="⚡"
            color="text-indigo-700"
            borderColor="border-indigo-100"
            bgGradient="bg-indigo-500"
            items={[
              "Transaction database",
              "Automated AR & AP",
              "Automated journal entries",
              "Integrate with Exact",
            ]}
            belief="A value-delivering wedge, a data-generation engine, and a learning mechanism. It is not a long-term product."
          />

          <PhaseCard
            number={2}
            title="Replace the Core"
            subtitle="Own the general ledger"
            tagline="The Moat"
            icon="🏗️"
            color="text-violet-700"
            borderColor="border-violet-100"
            bgGradient="bg-violet-500"
            items={[
              "Secure, performant, semantically-aware GL",
              "Replatform customers from Exact to Neno GL",
              "Real-time reporting",
            ]}
            belief="Owning the ledger is the irreversible move, the strategic lock-in, the moat."
            beliefNote="This is what separates us from AI overlays."
          />

          <PhaseCard
            number={3}
            title="Earn the Autonomous Future"
            subtitle="Progressive delegation of finance"
            tagline="The Mission"
            icon="🌌"
            color="text-purple-700"
            borderColor="border-purple-100"
            bgGradient="bg-purple-500"
            items={[
              "Agentic workflows for key processes",
              "Automated tax submissions",
              "Rethink the UI for financial admin",
            ]}
            belief="Autonomy is not a leap. It's progressive delegation, earned through correctness, enabled by trust and explainability."
            beliefNote="This is the key to credibility with customers."
          />
        </div>
      </div>
    </div>
  );
}
