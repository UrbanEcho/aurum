import { act, render, renderHook, screen } from "@testing-library/react";
import ThemeProvider from "@/providers/theme-provider";
import type { ReactElement } from "react";

import {
  LoadingRegion,
  SkeletonBlock,
  SkeletonCard,
  SkeletonCards,
  SkeletonChart,
  SkeletonCircle,
  SkeletonLine,
  SkeletonList,
  SkeletonReport,
  SkeletonRows,
  SkeletonTable,
} from ".";
import { useDelayedFlag } from "./use-delayed-flag";

const themed = (ui: ReactElement) => render(<ThemeProvider>{ui}</ThemeProvider>);

/** All CSS styled-components injected so far. */
const injectedCss = (): string =>
  Array.from(document.querySelectorAll("style"))
    .map((style) => style.textContent)
    .join("\n");

afterEach(() => {
  jest.useRealTimers();
});

it("pulses opacity and holds still under Reduce Motion", () => {
  themed(<SkeletonLine />);
  const css = injectedCss();
  expect(css).toMatch(/opacity:\s*0\.45/u);
  expect(css).toMatch(/1\.6s ease-in-out infinite alternate/u);
  expect(css).toMatch(
    /@media \(prefers-reduced-motion: ?reduce\)\s*\{[^}]*animation:\s*none/u,
  );
  // The old shimmer concatenated an alpha onto a hex colour.
  expect(css).not.toMatch(/#[0-9a-fA-F]{6}40\b/u);
});

it("sizes the primitives", () => {
  const { container } = themed(
    <>
      <SkeletonLine width={120} size="lg" />
      <SkeletonBlock height="3rem" radius={2} />
      <SkeletonCircle size={24} />
    </>,
  );
  const [line, block, circle] = Array.from(
    container.querySelectorAll("[data-skeleton]"),
  );
  expect(line).toHaveStyle({ width: "120px", height: "18px" });
  expect(block).toHaveStyle({ width: "100%", height: "3rem" });
  expect(circle).toHaveStyle({ width: "24px", borderRadius: "50%" });
});

it("renders the composed placeholders", () => {
  const { container } = themed(
    <>
      <SkeletonRows count={4} avatar meta />
      <SkeletonCard lines={3} />
      <SkeletonCards count={3} />
      <SkeletonChart />
      <SkeletonTable rows={2} columns={3} />
      <SkeletonReport tiles={4} />
      <SkeletonList count={2} />
    </>,
  );
  const rows = container.querySelector('[data-skeleton="rows"]');
  expect(rows?.querySelectorAll('[data-skeleton="circle"]')).toHaveLength(4);
  expect(
    container.querySelectorAll('[data-skeleton="table"] [data-skeleton="line"]'),
  ).toHaveLength(9);
  expect(
    container.querySelectorAll('[data-skeleton="cards"] [data-skeleton="card"]'),
  ).toHaveLength(3);
  const report = container.querySelector('[data-skeleton="report"]');
  expect(report?.querySelector('[data-skeleton="chart"]')).not.toBeNull();
});

it("keeps the chart bars and report tiles inside a narrow pane", () => {
  themed(<SkeletonReport />);
  const css = injectedCss();
  // Each bar grows from zero instead of claiming the full row width.
  expect(css).toMatch(/>\s*\*\s*\{[^}]*flex:\s*1 1 0;[^}]*min-width:\s*0/u);
  expect(css).toMatch(/minmax\(min\(120px,\s*100%\),\s*1fr\)/u);
});

it("announces the label, hides the skeleton and waits before showing it", () => {
  jest.useFakeTimers();
  const { container } = themed(
    <LoadingRegion label="Loading analyses">
      <SkeletonRows />
    </LoadingRegion>,
  );
  const region = container.querySelector("[data-loading-region]");
  expect(region).toHaveAttribute("aria-busy", "true");
  expect(screen.getByRole("status")).toHaveTextContent("Loading analyses");
  expect(container.querySelector('[data-skeleton="rows"]')).toBeNull();
  act(() => {
    jest.advanceTimersByTime(200);
  });
  const rows = container.querySelector('[data-skeleton="rows"]');
  expect(rows).not.toBeNull();
  expect(rows?.closest('[aria-hidden="true"]')).not.toBeNull();
});

it("shows at once without a delay", () => {
  const { container } = themed(
    <LoadingRegion label="Loading" delayMs={0}>
      <SkeletonRows />
    </LoadingRegion>,
  );
  expect(container.querySelector('[data-skeleton="rows"]')).not.toBeNull();
});

it("raises the delayed flag only after the delay and drops it at once", () => {
  jest.useFakeTimers();
  const { result, rerender } = renderHook(
    ({ active }) => useDelayedFlag(active, 300),
    { initialProps: { active: true } },
  );
  expect(result.current).toBe(false);
  act(() => {
    jest.advanceTimersByTime(299);
  });
  expect(result.current).toBe(false);
  act(() => {
    jest.advanceTimersByTime(1);
  });
  expect(result.current).toBe(true);
  rerender({ active: false });
  expect(result.current).toBe(false);
});
