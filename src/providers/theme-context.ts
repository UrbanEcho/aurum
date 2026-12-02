import { createContext, type Dispatch, type SetStateAction } from "react";

import {
  DarkTheme,
  LightTheme,
  type AllSemanticColorPaths,
  type ThemeMode,
} from "@/styles/theme";

/** What the person chose: a fixed theme, or whatever the system uses. */
export type ThemePreference = ThemeMode | "system";

export interface ThemeContextValue {
  /** The resolved theme in effect. */
  theme: ThemeMode;
  /** The stored choice; `system` follows `prefers-color-scheme`. */
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
  toggleTheme: () => void;
  setTheme: Dispatch<SetStateAction<ThemeMode>>;
  getColor: (colorPath: AllSemanticColorPaths) => string;
  getColorCategory: (
    category:
      | "content"
      | "background"
      | "border"
      | "surface"
      | "overlay"
      | "logo",
  ) => Record<string, string>;
  colors: Record<string, string>;
  themeObject: typeof LightTheme | typeof DarkTheme;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);
