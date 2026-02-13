import React from 'react';

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const ArrowRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

const Milestone = ({ number, title, status, items, insight, insightLabel, color, bgLight, borderColor, isLast }) => (
  <div className="flex-1 flex flex-col min-w-0">
    {/* Timeline dot + connector */}
    <div className="flex items-center mb-5">
      <div className={`w-10 h-10 rounded-full ${color} text-white flex items-center justify-center font-bold text-sm shadow-md flex-shrink-0`}>
        <CheckIcon />
      </div>
      {!isLast && (
        <div className={`flex-1 h-0.5 ${color} opacity-30 ml-1`} />
      )}
    </div>

    {/* Content card */}
    <div className={`bg-white rounded-2xl border ${borderColor} p-5 flex-1 flex flex-col`}>
      <div className="flex items-center gap-2 mb-1">
        <span className={`text-xs font-bold uppercase tracking-wider ${color.replace('bg-', 'text-')}`}>{status}</span>
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-4">{title}</h3>

      {/* Items */}
      <div className="space-y-3 mb-5">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <div className={`w-5 h-5 rounded-md ${bgLight} flex items-center justify-center flex-shrink-0 mt-0.5`}>
              <span className={`${color.replace('bg-', 'text-')}`}><CheckIcon /></span>
            </div>
            <span className="text-sm text-slate-600 leading-relaxed">{item}</span>
          </div>
        ))}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Key insight */}
      <div className={`${bgLight} rounded-xl p-4 mt-auto`}>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">{insightLabel}</p>
        <p className="text-sm font-medium text-slate-700 leading-relaxed">{insight}</p>
      </div>
    </div>
  </div>
);

export default function AlreadyDelivered() {
  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: '#faf9ff' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Strategy 2026 | Product Strategy Sequencing</p>
          <h1 className="text-2xl font-bold text-slate-800 leading-snug">
            <span className="text-slate-400">What we've already delivered: </span>
            Built our flywheel to secure design customers and deliver immediate value. Brought accountants in-house to act as a bridge to autonomous finance.
          </h1>
        </div>

        {/* Three milestones */}
        <div className="flex gap-5">
          <Milestone
            number={1}
            title="Get customers into the platform"
            status="Delivered"
            color="bg-indigo-500"
            bgLight="bg-indigo-50"
            borderColor="border-indigo-100"
            items={[
              "Competitively priced online business incorporation as acquisition & distribution channel",
              "Free business bank accounts and cards for immediate customer value",
              "Competitively priced accounting services that undercut competition",
            ]}
            insightLabel="Why this matters"
            insight="New businesses need banking & bookkeeping. We meet them at incorporation and own the relationship from day one."
          />

          <Milestone
            number={2}
            title="Get accountants into the platform"
            status="Delivered"
            color="bg-violet-500"
            bgLight="bg-violet-50"
            borderColor="border-violet-100"
            items={[
              "Acquired a small accounting firm for shortest possible feedback loop",
              "Neno finance dogfoods its own payments, accounting, and bookkeeping",
              "Accountants act as forcing function for feature adoption and iteration",
            ]}
            insightLabel="Why this matters"
            insight="Accountants are the bridge, not the destination — they accelerate learning and adoption but must not become the primary design center."
          />

          <Milestone
            number={3}
            title="Focus on the destination: AI-native GL"
            status="In focus"
            color="bg-purple-500"
            bgLight="bg-purple-50"
            borderColor="border-purple-100"
            isLast
            items={[
              "The system optimizes for truth and decisions, not legacy accounting workflows",
              "The ledger becomes the undisputed center of gravity",
              "Accountants accelerate learning; the product earns autonomy",
            ]}
            insightLabel="The internal rule"
            insight="Accountants should accelerate learning and adoption. But the system should optimize for truth and decisions, not legacy workflows."
          />
        </div>
      </div>
    </div>
  );
}
