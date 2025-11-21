import React from "react";

export function Button({ children, className = "", variant, onClick }) {
  let base = "px-4 py-2 rounded-xl font-medium transition-all duration-200";
  
  if (variant === "ghost") base += " bg-gray-100 hover:bg-gray-200 text-gray-800";
  if (variant === "blue-outline") base += " border border-blue-500 text-blue-600 hover:bg-blue-50";
  if (variant === "primary") base += " bg-blue-600 text-white hover:bg-blue-700";

  return (
    <button className={`${base} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}
