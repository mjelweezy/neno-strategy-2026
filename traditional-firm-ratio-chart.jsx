import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const data = [
  { phase: 0, customers: 400, accountants: 10 },
  { phase: 1, customers: 800, accountants: 20 },
  { phase: 2, customers: 1200, accountants: 30 },
  { phase: 3, customers: 1600, accountants: 40 },
  { phase: 4, customers: 2000, accountants: 50 },
  { phase: 5, customers: 2400, accountants: 60 },
  { phase: 6, customers: 2800, accountants: 70 },
  { phase: 7, customers: 3200, accountants: 80 },
  { phase: 8, customers: 3600, accountants: 90 },
  { phase: 9, customers: 4000, accountants: 100 },
  { phase: 10, customers: 4400, accountants: 110 },
  { phase: 11, customers: 4800, accountants: 120 },
  { phase: 12, customers: 5200, accountants: 130 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const customers = payload.find(p => p.dataKey === 'customers')?.value || 0;
    const accountants = payload.find(p => p.dataKey === 'accountants')?.value || 0;

    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-slate-200">
        <p className="text-sm text-slate-500 mb-1">Ratio: <span className="font-bold text-slate-800">30:1</span></p>
        <p className="text-sm text-sky-600">Customers: {customers}</p>
        <p className="text-sm text-emerald-600">Accountants: {accountants}</p>
      </div>
    );
  }
  return null;
};

export default function TraditionalRatioChart() {
  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: '#faf9ff' }}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-800 mb-2 text-center">Traditional Accounting Firm</h1>
        <p className="text-slate-500 text-center mb-8">Customers and accountants scale together at 30:1</p>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={data} margin={{ top: 40, right: 60, left: 20, bottom: 20 }}>
              <defs>
                <linearGradient id="customerGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.2}/>
                </linearGradient>
                <linearGradient id="accountantGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="phase"
                axisLine={false}
                tickLine={false}
                tick={false}
              />
              <YAxis
                yAxisId="left"
                axisLine={false}
                tickLine={false}
                tick={false}
                domain={[0, 5500]}
                allowDataOverflow={true}
                label={{ value: 'Number of Customers', angle: -90, position: 'center', dx: -20, fill: '#0ea5e9', fontSize: 12 }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                axisLine={false}
                tickLine={false}
                tick={false}
                domain={[0, 300]}
                allowDataOverflow={true}
                label={{ value: 'Number of Accountants', angle: 90, position: 'center', dx: 20, fill: '#10b981', fontSize: 12 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="customers"
                yAxisId="left"
                stroke="#0ea5e9"
                fill="url(#customerGradient)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="accountants"
                yAxisId="right"
                stroke="#10b981"
                fill="url(#accountantGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>

          {/* Phase label */}
          <div className="flex justify-center mt-2 px-12">
            <div className="text-center">
              <div className="text-sm font-semibold text-slate-700">Scale Together</div>
              <div className="text-xs text-slate-400">30:1</div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 flex justify-center gap-8 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-sky-500"></div>
            <span>Customers (left axis)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-emerald-500"></div>
            <span>Accountants (right axis)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
