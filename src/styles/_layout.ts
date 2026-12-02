export const LAYOUT = {
  // Container configurations
  container: {
    desktop: {
      maxWidth: "1440px", // Max container width
      margin: "8rem", // 128px left/right margins
      gutter: "1.5rem", // 24px gutter
      contentWidth: "1184px", // Calculated content area
    },
    tablet: {
      maxWidth: "768px", // Standard tablet width
      margin: "3rem", // 48px left/right margins
      gutter: "1.25rem", // 20px gutter
      contentWidth: "672px", // Calculated content area
    },
    mobile: {
      maxWidth: "100%", // Full width on mobile
      margin: "1rem", // 16px left/right margins
      gutter: "1rem", // 16px gutter
      contentWidth: "calc(100% - 2rem)", // Full width minus margins
    },
  },

  // Breakpoints
  breakpoints: {
    mobile: "0px",
    tablet: "768px",
    desktop: "1024px",
    desktopLarge: "1440px",
  },

  /**
   * The smallest viewport the map workspace supports, in CSS pixels. Below
   * either side the map's panels, Echo and playback controls cannot share
   * the screen, so the map routes show the small-screen gate instead (see
   * `components/brand/small-screen-gate`). The width matches the map rail's
   * narrow breakpoint; 480px height still fits the rail, a drawer and the
   * status bar. The gate follows resizes: widening the window past these
   * values brings the map back.
   */
  minimumViewport: {
    width: 640,
    height: 480,
  },

  /**
   * The narrowest viewport, in CSS pixels, where the map's workspace side
   * panel and Echo's open card fit together and still leave the map, its
   * compact playback clock and its legend room between them: the dock rail
   * (48) plus the panel (320) plus the card with its gutter (444) plus the
   * right control column (80) leave about 300px of map at 1200. Below it the
   * two take turns: opening one steps the other aside (see
   * `pages/map/use-workspace-panel-open`).
   */
  panelBesideEchoWidth: 1200,

  // Grid system
  grid: {
    desktop: {
      columns: 12,
      gutter: "1.5rem", // 24px
      margin: "8rem", // 128px
    },
    tablet: {
      columns: 8,
      gutter: "1.25rem", // 20px
      margin: "3rem", // 48px
    },
    mobile: {
      columns: 4,
      gutter: "1rem", // 16px
      margin: "1rem", // 16px
    },
  },

  // Common layout utilities
  section: {
    paddingY: {
      desktop: "5rem", // 80px vertical padding
      tablet: "4rem", // 64px vertical padding
      mobile: "3rem", // 48px vertical padding
    },
  },
} as const;
