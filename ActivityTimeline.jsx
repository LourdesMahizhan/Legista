import React from "react";

export function ActivityTimeline({ activities }) {
  return (
    <div>
      <h4 className="font-semibold text-slate-700 mb-2">Recent Activities</h4>
      <ul className="space-y-2">
        {activities.map((activity, index) => (
          <li
            key={index}
            className="p-2 bg-slate-50 rounded-lg shadow-sm hover:shadow-md transition cursor-pointer"
          >
            {activity}
          </li>
        ))}
      </ul>
    </div>
  );
}
