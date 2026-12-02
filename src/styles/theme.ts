import { LAYOUT } from "./_layout";
import type { DeepMutable } from "types/styled";
import { SPACING, TYPOGRAPHY } from "./_typography";
import { PRIMITIVE_COLORS } from "./_primitive-colors";
import { SEMANTIC_COLOR_VARIABLES } from "./_semantic-colors";

// Theme utility functions
export type ThemeMode = "light" | "dark";

// Deep key types for semantic colors
type DeepKeys<T> =
  T extends Record<string, unknown>
    ? {
        [K in keyof T]: T[K] extends Record<string, unknown>
          ? T[K] extends { light: string; dark: string }
            ? K
            : `${K & string}.${DeepKeys<T[K]> & string}`
          : K;
      }[keyof T]
    : never;

export type SemanticColorPath = DeepKeys<typeof SEMANTIC_COLOR_VARIABLES>;

// Helper type to get all color keys flattened
type FlattenColorKeys<T, Prefix extends string = ""> =
  T extends Record<string, unknown>
    ? {
        [K in keyof T]: T[K] extends { light: string; dark: string }
          ? Prefix extends ""
            ? K
            : `${Prefix}.${K & string}`
          : T[K] extends Record<string, unknown>
            ? FlattenColorKeys<
                T[K],
                Prefix extends "" ? K & string : `${Prefix}.${K & string}`
              >
            : never;
      }[keyof T]
    : never;

export type AllSemanticColorPaths = FlattenColorKeys<
  typeof SEMANTIC_COLOR_VARIABLES
>;

/**
 * Get a semantic color value based on the current theme mode
 * @param colorPath - The color path (e.g., "content.content-primary")
 * @param mode - The theme mode ("light" or "dark")
 * @returns The hex color value
 */
export function getSemanticColor(
  colorPath: AllSemanticColorPaths,
  mode: ThemeMode,
): string {
  const color = getAllSemanticColors(mode)[colorPath.replace(".", "-")];
  if (color === undefined) {
    throw new Error(`Unknown semantic color: ${colorPath}`);
  }
  return color;
}

/**
 * Create a theme-aware color getter function
 * @param mode - The current theme mode
 * @returns A function that takes a color path and returns the themed color
 */
export function createColorGetter(mode: ThemeMode) {
  return (colorPath: AllSemanticColorPaths): string =>
    getSemanticColor(colorPath, mode);
}

/**
 * Get all colors for a specific category and mode
 * @param category - The color category (e.g., "content", "background", "border")
 * @param mode - The theme mode ("light" or "dark")
 * @returns An object with all colors in that category for the specified mode
 */
export type ResolvedColorCategory<
  Category extends keyof typeof SEMANTIC_COLOR_VARIABLES,
> = {
  [Token in keyof (typeof SEMANTIC_COLOR_VARIABLES)[Category]]: string;
};

export function getColorCategory<
  Category extends keyof typeof SEMANTIC_COLOR_VARIABLES,
>(category: Category, mode: ThemeMode): ResolvedColorCategory<Category>;
export function getColorCategory(
  category: keyof typeof SEMANTIC_COLOR_VARIABLES,
  mode: ThemeMode,
): Record<string, string> {
  const categoryColors: Record<
    string,
    Record<ThemeMode, string>
  > = SEMANTIC_COLOR_VARIABLES[category];
  const result: Record<string, string> = {};

  for (const [key, value] of Object.entries(categoryColors)) {
    result[key] = value[mode];
  }

  return result;
}

/**
 * Get a flattened object of all semantic colors for a specific mode
 * @param mode - The theme mode ("light" or "dark")
 * @returns A flattened object with all semantic colors
 */
export function getAllSemanticColors(mode: ThemeMode): Record<string, string> {
  const result: Record<string, string> = {};
  const categories: Record<
    string,
    Record<string, Record<ThemeMode, string>>
  > = SEMANTIC_COLOR_VARIABLES;

  for (const [categoryKey, categoryValue] of Object.entries(categories)) {
    for (const [colorKey, colorValue] of Object.entries(categoryValue)) {
      result[`${categoryKey}-${colorKey}`] = colorValue[mode];
      result[colorKey] = colorValue[mode];
    }
  }

  return result;
}

export interface ResolvedSemanticColors {
  content: ResolvedColorCategory<"content">;
  background: ResolvedColorCategory<"background">;
  border: ResolvedColorCategory<"border">;
  surface: ResolvedColorCategory<"surface">;
  overlay: ResolvedColorCategory<"overlay">;
  logo: ResolvedColorCategory<"logo">;
}

export function getResolvedSemanticColors(
  mode: ThemeMode,
): ResolvedSemanticColors {
  return {
    content: getColorCategory("content", mode),
    background: getColorCategory("background", mode),
    border: getColorCategory("border", mode),
    surface: getColorCategory("surface", mode),
    overlay: getColorCategory("overlay", mode),
    logo: getColorCategory("logo", mode),
  };
}

// Pre-built theme objects for easier consumption
export const LightTheme = {
  colors: getAllSemanticColors("light"),
  primitiveColors: PRIMITIVE_COLORS,
  typography: TYPOGRAPHY,
  spacing: SPACING,
  layout: LAYOUT,
};

export const DarkTheme = {
  colors: getAllSemanticColors("dark"),
  primitiveColors: PRIMITIVE_COLORS,
  typography: TYPOGRAPHY,
  spacing: SPACING,
  layout: LAYOUT,
};

export const createAppTheme = (mode: ThemeMode) => ({
  colors: getResolvedSemanticColors(mode),
  typography: TYPOGRAPHY,
  spacing: SPACING,
  layout: LAYOUT,
  primitivesColors: PRIMITIVE_COLORS,
  utils: {
    getSemanticColor,
    createColorGetter,
    getColorCategory,
    getAllSemanticColors,
  },
});

export type AppThemeType = DeepMutable<ReturnType<typeof createAppTheme>>;

export const AppTheme = createAppTheme("light");

export default AppTheme;
