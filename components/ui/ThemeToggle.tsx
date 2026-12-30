"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { language } = useLanguage();
  const dark = theme === "dark";
  const label = language === "th"
    ? (dark ? "ใช้ธีมสว่าง" : "ใช้ธีมมืด")
    : (dark ? "Switch to light mode" : "Switch to dark mode");

  return (
    <button className="nav-icon" type="button" onClick={toggleTheme} aria-label={label} title={label}>
      <Sun size={19} className="hidden dark:block" aria-hidden />
      <Moon size={18} className="dark:hidden" aria-hidden />
    </button>
  );
}
