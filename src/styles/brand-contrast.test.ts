import { PRIMITIVE_COLORS } from "./_primitive-colors";
import { SEMANTIC_COLOR_VARIABLES } from "./_semantic-colors";

/** WCAG 2 relative luminance of a six-digit hex color. */
function luminance(hex: string): number {
  const channels = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const [red = 0, green = 0, blue = 0] = channels;
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(foreground: string, background: string): number {
  const lighter = Math.max(luminance(foreground), luminance(background));
  const darker = Math.min(luminance(foreground), luminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

/** Dark surfaces, from the canvas and nav rail up to raised cards. */
const DARK_SURFACES = [
  PRIMITIVE_COLORS.neutral[900].hex,
  PRIMITIVE_COLORS.neutral[850].hex,
  PRIMITIVE_COLORS.neutral[800].hex,
  PRIMITIVE_COLORS.neutral[750].hex,
];

describe("brand accent", () => {
  const { "content-brand": text } = SEMANTIC_COLOR_VARIABLES.content;

  it.each(DARK_SURFACES)("reads at 4.5:1 or more on dark %s", (surface) => {
    expect(contrast(text.dark, surface)).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps the light appearance unchanged", () => {
    expect(text.light).toBe("#008E87");
    expect(SEMANTIC_COLOR_VARIABLES.border["border-brand"].light).toBe(
      "#008E87",
    );
  });
});
