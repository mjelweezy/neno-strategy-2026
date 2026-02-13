import React from 'react';

const InterfaceChip = ({ icon, label, sublabel }) => (
  <div className="flex flex-col items-center">
    <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-sm mb-2">
      <span className="text-2xl">{icon}</span>
    </div>
    <p className="text-sm font-semibold text-slate-700">{label}</p>
    {sublabel && <p className="text-xs text-slate-400">{sublabel}</p>}
  </div>
);

const ConnectorLine = () => (
  <div className="flex flex-col items-center">
    <div className="w-px h-6 bg-slate-300" />
    <div className="w-2 h-2 rounded-full bg-slate-300" />
  </div>
);

const FunctionItem = ({ icon, label }) => (
  <div className="flex items-center gap-2 px-3 py-2 bg-white bg-opacity-60 rounded-lg border border-indigo-200 border-opacity-50">
    <span className="text-sm">{icon}</span>
    <span className="text-xs font-medium text-indigo-800">{label}</span>
  </div>
);

export default function APIArchitecture() {
  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: '#faf9ff' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Strategy 2026 | Product Strategy H1 2026</p>
          <h1 className="text-2xl font-bold text-slate-800 leading-snug">
            <span className="text-slate-400">Speed-to-market by being interface agnostic. </span>
            We expose data and functions through a controlled AI layer built on commodity models. Any surface — WhatsApp, Slack, our own UI — becomes a plug-in, not the product.
          </h1>
        </div>

        {/* Architecture diagram */}
        <div className="space-y-0">

          {/* Layer 3: Interface Layer */}
          <div className="relative">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><path d="M8 21h8M12 17v4"/>
                  </svg>
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Interface layer</p>
                <div className="flex-1" />
                <span className="text-xs text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">Plug in anything</span>
              </div>

              <div className="flex items-start justify-center gap-10">
                <InterfaceChip icon="💬" label="WhatsApp" sublabel="Customers" />
                <InterfaceChip icon="💼" label="Slack" sublabel="Teams" />
                <InterfaceChip icon="🌐" label="Neno UI" sublabel="Our app" />
                <InterfaceChip icon="📧" label="Email" sublabel="Async" />
                <InterfaceChip icon="🔌" label="Any surface" sublabel="Future" />
              </div>
            </div>
          </div>

          {/* Connectors down */}
          <div className="flex justify-center gap-32 py-0">
            <ConnectorLine />
            <ConnectorLine />
            <ConnectorLine />
          </div>

          {/* Layer 2: AI / Agent Layer */}
          <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-2xl border border-violet-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-violet-100 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-violet-600">
                  <path d="M12 2a4 4 0 0 1 4 4c0 1.95-1.4 3.58-3.25 3.93L12 22"/>
                  <path d="M12 2a4 4 0 0 0-4 4c0 1.95 1.4 3.58 3.25 3.93"/>
                  <path d="M8.56 13a8 8 0 0 0-2.3 3.5"/>
                  <path d="M15.44 13a8 8 0 0 1 2.3 3.5"/>
                </svg>
              </div>
              <p className="text-xs font-bold text-violet-500 uppercase tracking-wider">AI + Agent layer</p>
              <div className="flex-1" />
              <span className="text-xs text-violet-600 bg-violet-100 px-3 py-1 rounded-full border border-violet-200">Neno-controlled · Not an open protocol</span>
            </div>

            <div className="flex gap-4">
              <div className="flex-1 bg-white bg-opacity-70 rounded-xl border border-violet-100 p-4">
                <p className="text-xs font-semibold text-violet-700 mb-2">Neno orchestrates</p>
                <div className="space-y-1.5">
                  <p className="text-xs text-slate-600 flex items-center gap-2"><span className="text-violet-400">→</span> We control what agents can see & do</p>
                  <p className="text-xs text-slate-600 flex items-center gap-2"><span className="text-violet-400">→</span> We define the action space</p>
                  <p className="text-xs text-slate-600 flex items-center gap-2"><span className="text-violet-400">→</span> We route to the right model</p>
                  <p className="text-xs text-slate-600 flex items-center gap-2"><span className="text-violet-400">→</span> Not an open plugin — a controlled harness</p>
                </div>
              </div>
              <div className="flex-1 bg-white bg-opacity-70 rounded-xl border border-violet-100 p-4">
                <p className="text-xs font-semibold text-violet-700 mb-2">Off-the-shelf LLMs, our rules</p>
                <div className="space-y-1.5">
                  <p className="text-xs text-slate-600 flex items-center gap-2"><span className="text-violet-400">→</span> Swap models as they improve</p>
                  <p className="text-xs text-slate-600 flex items-center gap-2"><span className="text-violet-400">→</span> Confidence scoring on every action</p>
                  <p className="text-xs text-slate-600 flex items-center gap-2"><span className="text-violet-400">→</span> Human-in-the-loop gates</p>
                  <p className="text-xs text-slate-600 flex items-center gap-2"><span className="text-violet-400">→</span> Full audit trail</p>
                </div>
              </div>
              <div className="flex-1 bg-white bg-opacity-70 rounded-xl border border-violet-100 p-4">
                <p className="text-xs font-semibold text-violet-700 mb-2">Why not MCP / open access?</p>
                <div className="space-y-1.5">
                  <p className="text-xs text-slate-600 flex items-center gap-2"><span className="text-violet-400">→</span> Financial data demands tight control</p>
                  <p className="text-xs text-slate-600 flex items-center gap-2"><span className="text-violet-400">→</span> Trust requires bounded action space</p>
                  <p className="text-xs text-slate-600 flex items-center gap-2"><span className="text-violet-400">→</span> We own the guardrails end-to-end</p>
                  <p className="text-xs text-slate-600 flex items-center gap-2"><span className="text-violet-400">→</span> No third-party agents touch the ledger</p>
                </div>
              </div>
            </div>
          </div>

          {/* Connectors down */}
          <div className="flex justify-center gap-32 py-0">
            <ConnectorLine />
            <ConnectorLine />
            <ConnectorLine />
          </div>

          {/* Layer 1: Data + Function Layer */}
          <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-2xl border border-indigo-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-indigo-200 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-700">
                  <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
                </svg>
              </div>
              <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Data + Function layer (API)</p>
              <div className="flex-1" />
              <span className="text-xs text-indigo-700 bg-indigo-200 px-3 py-1 rounded-full border border-indigo-300">The durable core</span>
            </div>

            <div className="flex flex-wrap gap-2">
              <FunctionItem icon="📊" label="Transactions" />
              <FunctionItem icon="📄" label="Invoicing" />
              <FunctionItem icon="🧾" label="Bills & Receipts" />
              <FunctionItem icon="📒" label="General Ledger" />
              <FunctionItem icon="🔄" label="Reconciliation" />
              <FunctionItem icon="💳" label="Payments" />
              <FunctionItem icon="👥" label="Contacts" />
              <FunctionItem icon="📈" label="Reporting" />
              <FunctionItem icon="🏦" label="Bank Feeds" />
              <FunctionItem icon="📋" label="Tax" />
            </div>

            <div className="mt-4 pt-4 border-t border-indigo-200 border-opacity-50">
              <p className="text-xs text-indigo-700 leading-relaxed">
                <span className="font-semibold">Every function is an API endpoint.</span> Read data, write data, trigger workflows. An LLM with the right harness can do anything an accountant can — at scale.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom insight */}
        <div className="mt-6 bg-white rounded-2xl border border-slate-200 px-8 py-5">
          <div className="flex items-center gap-6">
            <div className="flex-1">
              <p className="text-lg font-bold text-slate-800">
                The product is the API. The interface is just a window.
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Customers can talk to their finances via WhatsApp. Accountants can operate via Slack. And our own UI becomes one of many surfaces — not the only one.
              </p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <div className="px-3 py-1.5 bg-indigo-50 rounded-lg text-xs font-medium text-indigo-700 border border-indigo-100">Data</div>
              <div className="text-slate-300 flex items-center">+</div>
              <div className="px-3 py-1.5 bg-violet-50 rounded-lg text-xs font-medium text-violet-700 border border-violet-100">AI</div>
              <div className="text-slate-300 flex items-center">=</div>
              <div className="px-3 py-1.5 bg-purple-50 rounded-lg text-xs font-medium text-purple-700 border border-purple-100">Any surface</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
