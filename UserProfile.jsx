import React, { useState, useRef, useEffect } from "react";

export function UserProfile({ user }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative ml-auto" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 p-2 rounded-full hover:bg-slate-200 transition"
      >
        <img
          src={user.avatar}
          alt="User Avatar"
          className="w-8 h-8 rounded-full"
        />
        <span className="hidden sm:inline font-medium">{user.name}</span>
        <svg
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-slate-200 z-50">
          <ul className="py-2">
            <li className="px-4 py-2 hover:bg-slate-100 cursor-pointer">Profile</li>
            <li className="px-4 py-2 hover:bg-slate-100 cursor-pointer">Settings</li>
            <li className="px-4 py-2 hover:bg-slate-100 cursor-pointer">Logout</li>
          </ul>
        </div>
      )}
    </div>
  );
}
