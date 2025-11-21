import React from 'react';

export function RiskPanel({ selected }) {
  return (
    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl shadow-lg">
      <h4 className="text-red-600 font-semibold mb-2">Selected Risk</h4>
      <p className="text-slate-700">{selected?.name}</p>
      <div className="mt-2 text-sm text-red-500">High Risk</div>
    </div>
  );
}
