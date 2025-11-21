import React from 'react';

export function DocumentList({ docs }) {
  return (
    <div className="space-y-2">
      <h4 className="font-semibold text-slate-700">Documents</h4>
      <div className="space-y-1">
        {docs.map((doc) => (
          <div
            key={doc.id}
            className="p-3 bg-white rounded-xl shadow hover:shadow-lg cursor-pointer transition flex justify-between items-center"
          >
            <span className="text-slate-800 font-medium">{doc.name}</span>
            <span className="text-xs text-slate-400">PDF / DOCX</span>
          </div>
        ))}
      </div>
    </div>
  );
}
