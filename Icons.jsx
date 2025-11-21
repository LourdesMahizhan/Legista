import React from "react";

// Simple placeholders for now
export const BellIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1h6z"/>
  </svg>
);

export const UserCircleIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A9 9 0 1118.879 6.196 9 9 0 015.121 17.804z"/>
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 12a3 3 0 100-6 3 3 0 000 6z"/>
  </svg>
);

export const UploadIcon = () => (
  <span className="inline-block w-4 h-4 bg-blue-500 rounded-sm"></span>
);
export const ShareIcon = () => (
  <span className="inline-block w-4 h-4 bg-green-500 rounded-sm"></span>
);
export const ExportIcon = () => (
  <span className="inline-block w-4 h-4 bg-purple-500 rounded-sm"></span>
);
