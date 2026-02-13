import React from 'react';

const ArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

const ProductColumn = ({ number, title, features, why, nonGoals, color, bgLight, accentColor, borderColor }) => (
  <div className="flex-1 flex flex-col min-w-0">
    {/* Numbered header */}
    <div className="flex items-center gap-3 mb-4">
      <div className={`w-9 h-9 rounded-xl ${color} text-white font-bold text-lg flex items-center justify-center shadow-md`}>
        {number}
      </div>
      <h3 className="text-lg font-bold text-slate-800">{title}</h3>
    </div>

    {/* Main card */}
    <div className={`bg-white rounded-2xl border ${borderColor} flex-1 flex flex-col overflow-hidden`}>
      {/* Features */}
      <div className={`${bgLight} px-5 py-4`}>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Key features</p>
        <div className="space-y-2">
          {features.map((f, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${color} mt-1.5 flex-shrink-0`} />
              <span className="text-sm text-slate-700">{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Why this order */}
      <div className="px-5 py-4 flex-1">
        <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${accentColor}`}>Why {number === 1 ? 'first' : number === 2 ? 'second' : 'third'}?</p>
        <p className="text-sm text-slate-600 leading-relaxed">{why}</p>
      </div>

      {/* Non-goals */}
      <div className="px-5 py-3 border-t border-slate-100 bg-slate-50">
        <p className="text-xs text-slate-400 leading-relaxed">
          <span className="font-semibold">Non-goals: </span>
          {nonGoals}
        </p>
      </div>
    </div>
  </div>
);

const SequenceArrow = () => (
  <div className="flex items-center justify-center px-1 pt-14">
    <div className="text-slate-300">
      <ArrowIcon />
    </div>
  </div>
);

export default function BuildingNow() {
  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: '#faf9ff' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Strategy 2026 | H1 Product Sequencing</p>
          <h1 className="text-2xl font-bold text-slate-800 leading-snug">
            <span className="text-slate-400">What we're building now: </span>
            the automated bookkeeping wedge, tightly scoped to our ICP. Every distraction delays the moat.
          </h1>
        </div>

        {/* Sequence */}
        <div className="flex gap-2">
          <ProductColumn
            number={1}
            title="AR Automation"
            color="bg-indigo-500"
            bgLight="bg-indigo-50"
            accentColor="text-indigo-600"
            borderColor="border-indigo-100"
            features={[
              "Transaction database",
              "Invoice builder",
              "Payment links",
              "Auto-reconciliation & exception review",
              "Open banking connections",
              "Payment reminders",
            ]}
            why="Simpler and easier than AP. Delivers instant customer value. Offers first experience of reconciliation. Invoicing is the fastest path to owning transaction data — and whoever owns the data wins."
            nonGoals="Multi-currency, recurring billing, credit management, complex approval chains. Our ICP sends simple invoices and gets paid."
          />

          <SequenceArrow />

          <ProductColumn
            number={2}
            title="AP Automation"
            color="bg-violet-500"
            bgLight="bg-violet-50"
            accentColor="text-violet-600"
            borderColor="border-violet-100"
            features={[
              "Gmail / WhatsApp / Slack bill fetch",
              "Receipt parsing",
              "Vendor management",
              "Payment scheduling",
              "Auto-categorization & exception review",
            ]}
            why="Applies AR learnings to payables. Completes the cash flow picture. Higher transaction volume means more training data. Chasing receipts is where customers and accountants waste most of their time."
            nonGoals="PO matching, procurement workflows, inventory-linked AP. Our ICP pays bills — they don't run a procurement department."
          />

          <SequenceArrow />

          <ProductColumn
            number={3}
            title="Auto-booking to CoA"
            color="bg-purple-500"
            bgLight="bg-purple-50"
            accentColor="text-purple-600"
            borderColor="border-purple-100"
            features={[
              "Transaction categorization ML models",
              "Chart of Accounts management",
              "Confidence scoring",
              "Accountant review interface",
              "Real-time financial health reporting",
            ]}
            why="Requires a clean AR/AP data flow first. AP vendor management streamlines categorization. This is where the 30:1 to 300:1 ratio unlocks. Automatic bookkeeping in the background is the basis for a truly AI-native GL."
            nonGoals="Multi-GAAP, intercompany, enterprise-grade audit trails. Our ICP needs accurate books, not enterprise configurability."
          />
        </div>
      </div>
    </div>
  );
}
