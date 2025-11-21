import React, { useState, useRef, useEffect } from "react";
import { BellIcon } from "./Icons";
import { Button } from "./Button";

export function Header({ tab, setTab }) {
  const [userOpen, setUserOpen] = useState(false);
  const userRef = useRef(null);

  // User info
  const user = {
    name: "Lourdes",
  };

  // Sample notifications
  const notifications = [
    { text: "New document uploaded", unread: true },
    { text: "Risk report generated", unread: true },
  ];

  // Close user dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (userRef.current && !userRef.current.contains(event.target)) {
        setUserOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="flex justify-between items-center p-6 bg-white shadow-md">
      {/* Dashboard Title */}
      <h1 className="text-2xl font-bold text-slate-800">Legista Dashboard</h1>

      {/* Tabs + Notifications + User */}
      <div className="flex items-center gap-6">
        {/* Tabs */}
        <div className="flex gap-2">
          {["business", "legal", "regulator"].map((t) => (
            <Button
              key={t}
              variant={tab === t ? "blue-outline" : "ghost"}
              onClick={() => setTab(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Button>
          ))}
        </div>

        {/* Notifications */}
        <div className="relative">
          <BellIcon className="w-6 h-6 text-slate-600 hover:text-blue-600 cursor-pointer transition" />
          {notifications.some((n) => n.unread) && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          )}
        </div>

        {/* User Profile */}
        <div className="relative" ref={userRef}>
          <button
            onClick={() => setUserOpen(!userOpen)}
            className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-200 transition"
          >
            {/* Avatar as circle with L */}
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-medium">
              {user.name.charAt(0)}
            </div>
            <span className="hidden sm:inline font-medium text-slate-700">
              {user.name}
            </span>
            <svg
              className={`w-4 h-4 transition-transform ${userOpen ? "rotate-180" : ""}`}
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

          {userOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-slate-200 z-50">
              <ul className="py-2">
                <li className="px-4 py-2 hover:bg-slate-100 cursor-pointer">Profile</li>
                <li className="px-4 py-2 hover:bg-slate-100 cursor-pointer">Settings</li>
                <li className="px-4 py-2 hover:bg-slate-100 cursor-pointer">Logout</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
