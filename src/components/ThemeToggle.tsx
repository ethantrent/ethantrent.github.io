"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { themeStorageKey } from "@/lib/theme";

export function ThemeToggle() {
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      let choice;
      try { choice = localStorage.getItem(themeStorageKey); } catch {}
      document.documentElement.dataset.theme = choice === "light" || choice === "dark"
        ? choice : system.matches ? "dark" : "light";
    }
    system.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      system.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function toggle() {
    const root = document.documentElement;
    const choice = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = choice;
    try { localStorage.setItem(themeStorageKey, choice); } catch {}
  }
  return <button className="theme-switch" onClick={toggle} type="button">
    <span className="light-action"><Moon size={18} aria-hidden /><span className="sr-only">Use dark theme</span></span>
    <span className="dark-action"><Sun size={18} aria-hidden /><span className="sr-only">Use light theme</span></span>
  </button>;
}
