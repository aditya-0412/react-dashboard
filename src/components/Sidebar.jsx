import React from "react";
const nav = [
  { key: "dashboard", label: "Dashboard" },
  { key: "orders", label: "Orders" },
  { key: "menu", label: "Menu" },
  { key: "reservations", label: "Reservations" },
  { key: "kitchen", label: "Kitchen" },
];
export default function Sidebar({
  active = "dashboard",
  onNavigate = () => {},
}) {
  return (
    <aside className="w-64 hidden md:block bg-white dark:bg-slate-800 border-r dark:border-slate-700">
      <div className="p-4">
        <div className="mb-6">
          <div className="text-sm text-slate-500 dark:text-slate-300">Main</div>
        </div>
        <nav className="flex flex-col gap-1">
          {nav.map((item) => (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`text-left px-3 py-2 rounded-md text-sm ${
                active === item.key
                  ? "bg-slate-100 dark:bg-slate-700 font-medium"
                  : "hover:bg-slate-50 dark:hover:bg-slate-700"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
