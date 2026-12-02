import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { ThemeProvider as ScThemeProvider } from "styled-components";

import { GlobalStyles } from "@/styles/global-styles";
import { ThemeContext, type ThemePreference } from "@/providers/theme-context";
import {
  createAppTheme,
  createColorGetter,
  getColorCategory,
  getAllSemanticColors,
  LightTheme,
  DarkTheme,
  type ThemeMode,
} from "@/styles/theme";

type Theme = ThemeMode;

const STORAGE_KEY = "theme";

// ---- Utils (SSR-safe) ----
function getStoredTheme(): Theme | null {
  try {
    if (typeof window === "undefined") return null;
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

function getSystemPrefersDark(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function applyTheme(resolved: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");
  root.style.colorScheme = resolved; // native controls
}

export default function ThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  // If a stored theme exists, we’ll start locked to it. Otherwise we follow system.
  const stored = getStoredTheme();
  const [theme, setThemeState] = useState<Theme>(
    stored ?? (getSystemPrefersDark() ? "dark" : "light"),
  );
  const [followSystem, setFollowSystem] = useState<boolean>(!stored);

  const setTheme = useCallback<Dispatch<SetStateAction<Theme>>>((next) => {
    setFollowSystem(false);
    setThemeState(next);
  }, []);

  // "system" forgets the stored choice and follows the OS again.
  const setPreference = useCallback(
    (preference: ThemePreference) => {
      if (preference !== "system") {
        setTheme(preference);
        return;
      }
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // noop
      }
      setFollowSystem(true);
    },
    [setTheme],
  );

  // User action locks the theme (stop following system)
  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, [setTheme]);

  // Persist only explicit choices (lock state)
  useEffect(() => {
    try {
      if (!followSystem) localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // noop
    }
  }, [theme, followSystem]);

  // Reflect theme into DOM
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Follow system changes only while followSystem = true
  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      if (followSystem) setThemeState(e.matches ? "dark" : "light");
    };
    // ensure in-sync at mount
    if (followSystem) setThemeState(mql.matches ? "dark" : "light");
    mql.addEventListener("change", handler);
    return () => {
      mql.removeEventListener("change", handler);
    };
  }, [followSystem]);

  // Cross-tab sync: if another tab sets a theme, lock here too
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const v = e.newValue;
        if (v === "light" || v === "dark") {
          setFollowSystem(false);
          setThemeState(v);
        } else if (v === null) {
          setFollowSystem(true);
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const value = useMemo(() => {
    const getColor = createColorGetter(theme);
    const colors = getAllSemanticColors(theme);
    const themeObject = theme === "light" ? LightTheme : DarkTheme;

    return {
      theme,
      preference: followSystem ? ("system" as const) : theme,
      setPreference,
      toggleTheme,
      setTheme,
      getColor,
      getColorCategory: (category: Parameters<typeof getColorCategory>[0]) =>
        getColorCategory(category, theme),
      colors,
      themeObject,
    };
  }, [followSystem, setPreference, setTheme, theme, toggleTheme]);
  const styledTheme = useMemo(() => createAppTheme(theme), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      <ScThemeProvider theme={styledTheme}>
        <GlobalStyles />
        {children}
      </ScThemeProvider>
    </ThemeContext.Provider>
  );
}
