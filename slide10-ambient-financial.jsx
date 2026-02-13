import React from 'react';

const CapabilityCard = ({ icon, title, description, color, bgColor }) => (
  <div className={`bg-white rounded-2xl border border-slate-200 p-5 flex-1 min-w-0`}>
    <div className={`w-11 h-11 rounded-xl ${bgColor} flex items-center justify-center mb-4`}>
      <span className="text-2xl">{icon}</span>
    </div>
    <h3 className="text-sm font-bold text-slate-800 mb-2">{title}</h3>
    <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
  </div>
);

export default function AmbientFinancial() {
  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: '#faf9ff' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">The Vision</p>
        </div>

        {/* Hero statement */}
        <div className="bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 rounded-2xl p-8 mb-8 text-white">
          <h1 className="text-3xl font-bold leading-tight mb-3">
            Ambient Financial Services
          </h1>
          <p className="text-lg text-white opacity-80 leading-relaxed max-w-3xl">
            An agentic financial interface with a high degree of autonomy and the ability to understand complex real-world contexts. Finance that works in the background, surfaces only what matters, and earns trust through correctness.
          </p>
        </div>

        {/* Five capability cards */}
        <div className="grid grid-cols-5 gap-4 mb-8">
          <CapabilityCard
            icon="🧠"
            title="Complex Context"
            description="Understands complex scenarios, reasons effectively, and takes appropriate actions across intricate finance operations."
            bgColor="bg-indigo-50"
          />
          <CapabilityCard
            icon="👁️"
            title="Human Oversight"
            description="Complete auditing with human-in-the-loop. Humans remain involved for guidance and final approvals."
            bgColor="bg-violet-50"
          />
          <CapabilityCard
            icon="🔗"
            title="Full Integrations"
            description="Connects with Mollie, PayPal, HubSpot, Stripe, Attio — executing tasks within existing systems, not replacing them."
            bgColor="bg-sky-50"
          />
          <CapabilityCard
            icon="📈"
            title="Self-Evaluation"
            description="Continuously learns, refines processes, and becomes more efficient and effective over time."
            bgColor="bg-emerald-50"
          />
          <CapabilityCard
            icon="⚡"
            title="Rapid Innovation"
            description="Integrates the latest AI models as soon as they're released, keeping operations at the cutting edge."
            bgColor="bg-amber-50"
          />
        </div>

        {/* Bottom: scope of operations */}
        <div className="bg-white rounded-2xl border border-slate-200 px-8 py-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center">What this covers</p>
          <div className="flex justify-center gap-3 flex-wrap">
            {['Reporting', 'Bookkeeping', 'Data Entry', 'Auditing', 'Reconciliations', 'AR', 'AP', 'Payroll', 'Tax'].map((item, i) => (
              <span key={i} className="px-3 py-1.5 bg-slate-50 rounded-lg text-sm text-slate-600 border border-slate-100">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
