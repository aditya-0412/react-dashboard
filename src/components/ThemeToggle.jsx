import React from "react";
export default function ThemeToggle({ isDark, setIsDark }) {
  return (
    <button
      aria-label="Toggle theme"
      title="Toggle theme"
      onClick={() => setIsDark((prev) => !prev)}
      className="p-2 rounded-md focus-ring"
    >
      {isDark ? "🌙" : "☀️"}
    </button>
  );
}
