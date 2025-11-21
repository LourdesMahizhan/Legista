import React from "react";
import { Card } from "./Card";

export function StatsCard({ title, value }) {
  return (
    <Card className="p-4 flex flex-col items-center justify-center text-center bg-white shadow-md">
      <div className="text-slate-500 text-sm">{title}</div>
      <div className="text-2xl font-bold text-slate-800">{value}</div>
    </Card>
  );
}
