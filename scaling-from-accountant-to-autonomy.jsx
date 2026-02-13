import React from 'react';

const CustomerIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="8" r="4"/>
    <path d="M12 14c-6 0-8 3-8 5v1h16v-1c0-2-2-5-8-5z"/>
  </svg>
);

const AccountantIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="7" r="4"/>
    <path d="M12 13c-5 0-8 2.5-8 4.5V19h16v-1.5c0-2-3-4.5-8-4.5z"/>
    <rect x="9" y="2" width="6" height="2" rx="1" fill="currentColor" opacity="0.6"/>
  </svg>
);

const NenoLogo = () => (
  <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white font-bold text-xl shadow-lg">
    N
  </div>
);

const CustomerCluster = ({ count, color = "text-sky-500", maxPerRow = 6 }) => {
  const rows = [];
  let remaining = count;
  let rowIndex = 0;

  while (remaining > 0) {
    const inThisRow = Math.min(remaining, maxPerRow);
    rows.push(
      <div key={rowIndex} className="flex gap-0.5 justify-center">
        {Array(inThisRow).fill(0).map((_, i) => (
          <span key={i} className={color}><CustomerIcon size={14} /></span>
        ))}
      </div>
    );
    remaining -= inThisRow;
    rowIndex++;
  }

  return <div className="flex flex-col gap-0.5">{rows}</div>;
};

const AccountantCluster = ({ count }) => (
  <div className="flex gap-1 justify-center flex-wrap">
    {Array(count).fill(0).map((_, i) => (
      <span key={i} className="text-emerald-600"><AccountantIcon size={28} /></span>
    ))}
  </div>
);

const Arrow = () => (
  <div className="flex items-center justify-center py-2">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-400">
      <path d="M12 5v14M5 12l7 7 7-7"/>
    </svg>
  </div>
);

const Phase = ({ number, title, subtitle, ratio, children, highlight }) => (
  <div className={`flex flex-col rounded-2xl p-5 ${highlight ? 'bg-white ring-2 ring-violet-300' : 'bg-white border border-slate-200'}`}>
    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Phase {number}</div>
    <div className="text-lg font-bold text-slate-800 mb-0.5">{title}</div>
    <div className="text-sm text-slate-500 mb-4">{subtitle}</div>

    <div className="flex-1 flex flex-col justify-center">
      {children}
    </div>

    <div className="mt-4 pt-3 border-t border-slate-200">
      <div className="text-center">
        <span className="text-xs text-slate-400 uppercase tracking-wide">Ratio</span>
        <div className={`text-xl font-bold ${highlight ? 'text-violet-600' : 'text-slate-700'}`}>{ratio}</div>
      </div>
    </div>
  </div>
);

export default function RatioJourney() {
  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: '#faf9ff' }}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-800 mb-2 text-center">The Journey to Autonomous Finance</h1>
        <p className="text-slate-500 text-center mb-8">From scaling accountants to replacing them entirely</p>

        <div className="grid grid-cols-3 gap-4">
          <Phase
            number={1}
            title="Scale Together"
            subtitle="Traditional growth model"
            ratio="30 : 1"
          >
            <div className="space-y-3">
              <div>
                <div className="text-xs text-slate-400 text-center mb-2">Customers</div>
                <CustomerCluster count={12} />
              </div>
              <Arrow />
              <div>
                <div className="text-xs text-slate-400 text-center mb-2">Accountants</div>
                <AccountantCluster count={2} />
              </div>
            </div>
          </Phase>

          <Phase
            number={2}
            title="Leverage"
            subtitle="Automation amplifies capacity"
            ratio="300 : 1"
          >
            <div className="space-y-3">
              <div>
                <div className="text-xs text-slate-400 text-center mb-2">Customers</div>
                <CustomerCluster count={30} />
              </div>
              <Arrow />
              <div>
                <div className="text-xs text-slate-400 text-center mb-2">Accountants</div>
                <AccountantCluster count={2} />
              </div>
            </div>
          </Phase>

          <Phase
            number={3}
            title="Autonomous"
            subtitle="neno becomes the accountant"
            ratio="n : neno"
            highlight
          >
            <div className="space-y-3">
              <div>
                <div className="text-xs text-slate-400 text-center mb-2">Customers</div>
                <CustomerCluster count={98} color="text-violet-500" maxPerRow={14} />
              </div>
              <Arrow />
              <div>
                <div className="text-xs text-slate-400 text-center mb-2"></div>
                <div className="flex justify-center">
                  <NenoLogo />
                </div>
              </div>
            </div>
          </Phase>
        </div>

        <div className="mt-8 flex justify-center gap-8 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <span className="text-sky-500"><CustomerIcon size={16} /></span>
            <span>Customer</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600"><AccountantIcon size={20} /></span>
            <span>Accountant</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-xs flex items-center justify-center font-bold">N</div>
            <span>neno</span>
          </div>
        </div>
      </div>
    </div>
  );
}
