import { PRIMITIVE_COLORS } from "./_primitive-colors";

export const SEMANTIC_COLOR_VARIABLES = {
  // Content colors
  content: {
    "content-primary": {
      light: PRIMITIVE_COLORS.neutral[900].hex,
      dark: PRIMITIVE_COLORS.neutral[50].hex,
    },
    "content-secondary": {
      light: PRIMITIVE_COLORS.neutral[800].hex,
      dark: PRIMITIVE_COLORS.neutral[100].hex,
    },
    "content-tertiary": {
      light: PRIMITIVE_COLORS.neutral[600].hex,
      dark: PRIMITIVE_COLORS.neutral[300].hex,
    },
    "content-primary-inverse": {
      light: PRIMITIVE_COLORS.neutral[50].hex,
      dark: PRIMITIVE_COLORS.neutral[900].hex,
    },
    "content-secondary-inverse": {
      light: PRIMITIVE_COLORS.neutral[100].hex,
      dark: PRIMITIVE_COLORS.neutral[800].hex,
    },
    "content-tertiary-inverse": {
      light: PRIMITIVE_COLORS.neutral[300].hex,
      dark: PRIMITIVE_COLORS.neutral[600].hex,
    },
    "content-label-primary": {
      light: PRIMITIVE_COLORS.neutral[600].hex,
      dark: PRIMITIVE_COLORS.neutral[100].hex,
    },
    "content-label-secondary": {
      light: PRIMITIVE_COLORS.neutral[400].hex,
      dark: PRIMITIVE_COLORS.neutral[200].hex,
    },
    "content-disabled": {
      light: PRIMITIVE_COLORS.neutral[300].hex,
      dark: PRIMITIVE_COLORS.neutral[700].hex,
    },
    "content-brand": {
      light: PRIMITIVE_COLORS.brand[500].hex,
      dark: PRIMITIVE_COLORS.brand[350].hex,
    },
    "content-brand-hover": {
      light: PRIMITIVE_COLORS.brand[700].hex,
      dark: PRIMITIVE_COLORS.brand[300].hex,
    },
    "content-link": {
      light: PRIMITIVE_COLORS.blue[500].hex,
      dark: PRIMITIVE_COLORS.blue[400].hex,
    },
    "content-link-hover": {
      light: PRIMITIVE_COLORS.blue[600].hex,
      dark: PRIMITIVE_COLORS.blue[300].hex,
    },
    "content-link-pressed": {
      light: PRIMITIVE_COLORS.blue[700].hex,
      dark: PRIMITIVE_COLORS.blue[200].hex,
    },
    "content-notice": {
      light: PRIMITIVE_COLORS.orange[500].hex,
      dark: PRIMITIVE_COLORS.orange[400].hex,
    },
    "content-notice-bold": {
      light: PRIMITIVE_COLORS.orange[700].hex,
      dark: PRIMITIVE_COLORS.orange[300].hex,
    },
    "content-negative": {
      light: PRIMITIVE_COLORS.red[500].hex,
      dark: PRIMITIVE_COLORS.red[400].hex,
    },
    "content-negative-bold": {
      light: PRIMITIVE_COLORS.red[600].hex,
      dark: PRIMITIVE_COLORS.red[300].hex,
    },
    "content-positive": {
      light: PRIMITIVE_COLORS.green[500].hex,
      dark: PRIMITIVE_COLORS.green[400].hex,
    },
    "content-positive-bold": {
      light: PRIMITIVE_COLORS.green[700].hex,
      dark: PRIMITIVE_COLORS.green[300].hex,
    },
  },

  // Background colors
  background: {
    "background-primary": {
      light: PRIMITIVE_COLORS.neutral[50].hex,
      dark: PRIMITIVE_COLORS.neutral[950].hex,
    },
    "background-hover": {
      light: PRIMITIVE_COLORS.neutral[100].hex,
      dark: PRIMITIVE_COLORS.neutral[850].hex,
    },
    "background-pressed": {
      light: PRIMITIVE_COLORS.neutral[150].hex,
      dark: PRIMITIVE_COLORS.neutral[750].hex,
    },
    "background-selected": {
      light: PRIMITIVE_COLORS.brand[100].hex,
      dark: PRIMITIVE_COLORS.brand[800].hex,
    },
    "background-disabled": {
      light: PRIMITIVE_COLORS.neutral[100].hex,
      dark: PRIMITIVE_COLORS.neutral[800].hex,
    },
    "background-inverse": {
      light: PRIMITIVE_COLORS.neutral[900].hex,
      dark: PRIMITIVE_COLORS.neutral[50].hex,
    },
    "background-inverse-hover": {
      light: PRIMITIVE_COLORS.neutral[800].hex,
      dark: PRIMITIVE_COLORS.neutral[100].hex,
    },
    "background-inverse-pressed": {
      light: PRIMITIVE_COLORS.neutral[700].hex,
      dark: PRIMITIVE_COLORS.neutral[150].hex,
    },
    "background-brand": {
      light: PRIMITIVE_COLORS.brand[500].hex,
      dark: PRIMITIVE_COLORS.brand[450].hex,
    },
    "background-brand-subtle": {
      light: `${PRIMITIVE_COLORS.brand[100].hex}33`,
      dark: `${PRIMITIVE_COLORS.brand[800].hex}33`,
    },
    "background-brand-hover": {
      light: PRIMITIVE_COLORS.brand[600].hex,
      dark: PRIMITIVE_COLORS.brand[300].hex,
    },
    "background-brand-pressed": {
      light: PRIMITIVE_COLORS.brand[700].hex,
      dark: PRIMITIVE_COLORS.brand[200].hex,
    },
    "background-brand-surface": {
      light: PRIMITIVE_COLORS.brand[500].hex,
      dark: PRIMITIVE_COLORS.brand[450].hex,
    },
    "background-secondary-subtle-hover": {
      light: PRIMITIVE_COLORS.brand[100].hex,
      dark: PRIMITIVE_COLORS.brand[800].hex,
    },
    "background-secondary-subtle-pressed": {
      light: PRIMITIVE_COLORS.brand[200].hex,
      dark: PRIMITIVE_COLORS.brand[700].hex,
    },
    "background-info": {
      light: PRIMITIVE_COLORS.blue[500].hex,
      dark: PRIMITIVE_COLORS.blue[400].hex,
    },
    "background-info-subtle": {
      light: PRIMITIVE_COLORS.blue[100].hex,
      dark: PRIMITIVE_COLORS.blue[800].hex,
    },
    "background-notice": {
      light: PRIMITIVE_COLORS.orange[500].hex,
      dark: PRIMITIVE_COLORS.orange[400].hex,
    },
    "background-notice-subtle": {
      light: PRIMITIVE_COLORS.orange[100].hex,
      dark: PRIMITIVE_COLORS.orange[800].hex,
    },
    "background-negative": {
      light: PRIMITIVE_COLORS.red[500].hex,
      dark: PRIMITIVE_COLORS.red[400].hex,
    },
    "background-negative-hover": {
      light: PRIMITIVE_COLORS.red[600].hex,
      dark: PRIMITIVE_COLORS.red[300].hex,
    },
    "background-negative-pressed": {
      light: PRIMITIVE_COLORS.red[700].hex,
      dark: PRIMITIVE_COLORS.red[200].hex,
    },
    "background-negative-subtle": {
      light: PRIMITIVE_COLORS.red[100].hex,
      dark: PRIMITIVE_COLORS.red[900].hex,
    },
    "background-positive": {
      light: PRIMITIVE_COLORS.green[500].hex,
      dark: PRIMITIVE_COLORS.green[400].hex,
    },
    "background-positive-subtle": {
      light: PRIMITIVE_COLORS.green[100].hex,
      dark: PRIMITIVE_COLORS.green[800].hex,
    },
  },
  // Border colors
  border: {
    "border-primary": {
      light: PRIMITIVE_COLORS.neutral[600].hex,
      dark: PRIMITIVE_COLORS.neutral[400].hex,
    },
    "border-secondary": {
      light: PRIMITIVE_COLORS.neutral[400].hex,
      dark: PRIMITIVE_COLORS.neutral[600].hex,
    },
    "border-tertiary": {
      light: PRIMITIVE_COLORS.neutral[200].hex,
      dark: PRIMITIVE_COLORS.neutral[800].hex,
    },
    "border-disabled": {
      light: PRIMITIVE_COLORS.neutral[200].hex,
      dark: PRIMITIVE_COLORS.neutral[700].hex,
    },
    "border-brand": {
      light: PRIMITIVE_COLORS.brand[500].hex,
      dark: PRIMITIVE_COLORS.brand[350].hex,
    },
    "border-subtle": {
      light: PRIMITIVE_COLORS.neutral[100].hex,
      dark: PRIMITIVE_COLORS.neutral[800].hex,
    },
    "border-inverse": {
      light: PRIMITIVE_COLORS.neutral[50].hex,
      dark: PRIMITIVE_COLORS.neutral[900].hex,
    },
    "border-focus": {
      light: PRIMITIVE_COLORS.brand[300].hex,
      dark: PRIMITIVE_COLORS.brand[200].hex,
    },
    "border-info": {
      light: PRIMITIVE_COLORS.blue[500].hex,
      dark: PRIMITIVE_COLORS.blue[400].hex,
    },
    "border-notice": {
      light: PRIMITIVE_COLORS.orange[500].hex,
      dark: PRIMITIVE_COLORS.orange[400].hex,
    },
    "border-negative": {
      light: PRIMITIVE_COLORS.red[500].hex,
      dark: PRIMITIVE_COLORS.red[400].hex,
    },
    "border-negative-focus": {
      light: PRIMITIVE_COLORS.red[300].hex,
      dark: PRIMITIVE_COLORS.red[900].hex,
    },
    "border-positive": {
      light: PRIMITIVE_COLORS.green[500].hex,
      dark: PRIMITIVE_COLORS.green[400].hex,
    },
  },
  // Surface colors
  surface: {
    "surface-l0": {
      light: ({ hex: "#FFFFFF", hsla: "hsla(0, 0%, 100%, 100%)" } as const).hex, // Prime White
      dark: PRIMITIVE_COLORS.neutral[900].hex,
    },
    "surface-l1": {
      light: ({ hex: "#FFFFFF", hsla: "hsla(0, 0%, 100%, 100%)" } as const).hex, // Prime White
      dark: PRIMITIVE_COLORS.neutral[850].hex,
    },
    "surface-l2": {
      light: ({ hex: "#FFFFFF", hsla: "hsla(0, 0%, 100%, 100%)" } as const).hex, // Prime White
      dark: PRIMITIVE_COLORS.neutral[800].hex,
    },
    "surface-l3": {
      light: ({ hex: "#FFFFFF", hsla: "hsla(0, 0%, 100%, 100%)" } as const).hex, // Prime White
      dark: PRIMITIVE_COLORS.neutral[750].hex,
    },
    "surface-l4": {
      light: ({ hex: "#FFFFFF", hsla: "hsla(0, 0%, 100%, 100%)" } as const).hex, // Prime White
      dark: PRIMITIVE_COLORS.neutral[700].hex,
    },
    "surface-l5": {
      light: ({ hex: "#FFFFFF", hsla: "hsla(0, 0%, 100%, 100%)" } as const).hex, // Prime White
      dark: PRIMITIVE_COLORS.neutral[650].hex,
    },
    "surface-l6": {
      light: ({ hex: "#FFFFFF", hsla: "hsla(0, 0%, 100%, 100%)" } as const).hex, // Prime White
      dark: PRIMITIVE_COLORS.neutral[600].hex,
    },
  },

  // Overlay colors
  overlay: {
    "overlay-50": {
      light: ({ hex: "#000000", hsla: "hsla(0, 0%, 0%, 50%)" } as const).hex, // Prime Black @50%
      dark: ({ hex: "#000000", hsla: "hsla(0, 0%, 0%, 50%)" } as const).hex, // Prime Black @50%
    },
    "overlay-50-inverse": {
      light: ({ hex: "#FFFFFF", hsla: "hsla(0, 0%, 100%, 50%)" } as const).hex, // Prime White @50%
      dark: ({ hex: "#FFFFFF", hsla: "hsla(0, 0%, 100%, 50%)" } as const).hex, // Prime White @50%
    },
  },

  // Logo colors
  logo: {
    primary: {
      light: PRIMITIVE_COLORS.brand[450].hex, // #008EA9
      dark: PRIMITIVE_COLORS.brand[450].hex,
    },
    secondary: {
      light: PRIMITIVE_COLORS.neutral[750].hex,
      dark: { hex: "#FEFFFE", hsla: "hsl(120, 100%, 100%)" }.hex, // #FEFFFE
    },
  },
} as const;
