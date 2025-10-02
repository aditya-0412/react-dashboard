import React from "react";
export default function KPI({ title, value, delta }) {
  return (
    <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
      <div className="text-sm text-slate-500 dark:text-slate-300">{title}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <div className="text-2xl font-semibold">{value}</div>
        {delta !== undefined && (
          <div
            className={`text-sm font-medium ${
              delta >= 0 ? "text-green-600" : "text-red-500"
            }`}
          >
            {delta >= 0 ? `+${delta}%` : `${delta}%`}
          </div>
        )}
      </div>
    </div>
  );
}
