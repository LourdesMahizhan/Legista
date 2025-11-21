import React from 'react';

export function UploadPanel({ onUploaded }) {
  const handleChange = (e) => {
    if (e.target.files[0]) onUploaded(e.target.files[0]);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="block text-sm font-medium text-slate-700">Upload Document</label>
      <input
        type="file"
        onChange={handleChange}
        className="border border-gray-300 rounded-lg p-2 cursor-pointer hover:border-blue-500 transition"
      />
    </div>
  );
}
