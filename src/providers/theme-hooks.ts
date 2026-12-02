import { useContext } from "react";

import type { AllSemanticColorPaths } from "@/styles/theme";

import { ThemeContext, type ThemeContextValue } from "./theme-context";

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

export function useColors(): Pick<
  ThemeContextValue,
  "getColor" | "colors" | "getColorCategory"
> {
  const { getColor, colors, getColorCategory } = useTheme();
  return { getColor, colors, getColorCategory };
}

export function useColor(colorPath: AllSemanticColorPaths): string {
  return useTheme().getColor(colorPath);
}
