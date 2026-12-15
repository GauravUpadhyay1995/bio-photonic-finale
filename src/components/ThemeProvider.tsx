"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";
export type ColorTheme =
  | "orange"
  | "dark-orange"
  | "amber"
  | "cyan"
  | "emerald"
  | "violet"
  | "rose"
  | "blue"
  | "sunset"
  | "solar"
  | "aurora"
  | "cosmic";

export const COLOR_THEMES: { id: ColorTheme; label: string; hex: string; isGradient?: boolean }[] = [
  { id: "orange", label: "Orange", hex: "#f97316" },
  { id: "dark-orange", label: "Dark Orange", hex: "#ff4500" },
  { id: "amber", label: "Solar Yellow", hex: "#eab308" },
  { id: "cyan", label: "Cyan", hex: "#06b6d4" },
  { id: "emerald", label: "Emerald", hex: "#10b981" },
  { id: "violet", label: "Violet", hex: "#8b5cf6" },
  { id: "rose", label: "Rose", hex: "#f43f5e" },
  { id: "blue", label: "Blue", hex: "#3b82f6" },
  { id: "solar", label: "Yellow-Orange Grad", hex: "linear-gradient(135deg, #facc15, #f97316)", isGradient: true },
  { id: "sunset", label: "Sunset Gradient", hex: "linear-gradient(135deg, #f97316, #ec4899)", isGradient: true },
  { id: "aurora", label: "Aurora Gradient", hex: "linear-gradient(135deg, #06b6d4, #10b981)", isGradient: true },
  { id: "cosmic", label: "Cosmic Gradient", hex: "linear-gradient(135deg, #6366f1, #a855f7)", isGradient: true },
];

interface ThemeContextValue {
  theme: ThemeMode;
  colorTheme: ColorTheme;
  toggleTheme: () => void;
  setColorTheme: (color: ColorTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  colorTheme: "orange",
  toggleTheme: () => {},
  setColorTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [colorTheme, setColorThemeState] = useState<ColorTheme>("orange");

  useEffect(() => {
    const savedMode = localStorage.getItem("vanderbilt-theme") as ThemeMode | null;
    const savedColor = localStorage.getItem("vanderbilt-color") as ColorTheme | null;

    const initialMode: ThemeMode = savedMode === "dark" ? "dark" : "light";
    const initialColor: ColorTheme =
      savedColor && COLOR_THEMES.some((c) => c.id === savedColor) ? savedColor : "orange";

    setTheme(initialMode);
    setColorThemeState(initialColor);
    document.documentElement.setAttribute("data-theme", initialMode);
    document.documentElement.setAttribute("data-color", initialColor);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      localStorage.setItem("vanderbilt-theme", next);
      document.documentElement.setAttribute("data-theme", next);
      return next;
    });
  };

  const setColorTheme = (color: ColorTheme) => {
    setColorThemeState(color);
    localStorage.setItem("vanderbilt-color", color);
    document.documentElement.setAttribute("data-color", color);
  };

  return (
    <ThemeContext.Provider value={{ theme, colorTheme, toggleTheme, setColorTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
