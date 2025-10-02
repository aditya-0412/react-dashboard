import { useEffect, useState } from "react";
export default function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    try {
      const val = localStorage.getItem("theme");
      if (val) return val === "dark";
      return (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      );
    } catch (e) {
      console.log(e);
      return false;
    }
  });
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (e) {
      console.log(e);
    }
  }, [isDark]);
  return [isDark, setIsDark];
}
