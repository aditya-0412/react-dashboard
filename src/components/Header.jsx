import React from "react";
import ThemeToggle from "./ThemeToggle";
export default function Header({
  isDark,
  setIsDark,
  onGlobalSearch,
  globalSearch,
}) {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-white dark:bg-slate-800 shadow-sm">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold">Bistro Admin</h1>
        <div className="hidden sm:flex items-center bg-gray-100 dark:bg-slate-700 px-2 rounded-md">
          <input
            value={globalSearch}
            onChange={(e) => onGlobalSearch(e.target.value)}
            className="bg-transparent px-2 py-1 text-sm focus:outline-none"
            placeholder="Search orders, reservations..."
            aria-label="Global search"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <nav className="hidden sm:flex items-center gap-3">
          <button className="text-sm px-3 py-1 rounded-md bg-gray-100 dark:bg-slate-700 focus-ring">
            Kitchen
          </button>
          <button className="text-sm px-3 py-1 rounded-md focus-ring">
            Staff
          </button>
        </nav>
        <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
        <img
          src="https://ui-avatars.com/api/?name=BA&background=0f766e&color=fff"
          alt="avatar"
          className="w-9 h-9 rounded-full"
        />
      </div>
    </header>
  );
}
