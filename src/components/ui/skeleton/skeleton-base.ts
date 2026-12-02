import styled, { css, keyframes } from "styled-components";

/**
 * Opacity pulse of every placeholder. It only dims and brightens, so it reads
 * as "content is coming" without the motion of a sweeping shimmer.
 */
export const skeletonPulse = keyframes`
  from {
    opacity: 1;
  }
  to {
    opacity: 0.45;
  }
`;

/**
 * Placeholder fill. `background-pressed` stays visible on white panels in
 * light mode and on every dark surface; `surface-*` is white in light mode
 * and would vanish. The pulse is static under Reduce Motion.
 */
export const skeletonFill = css`
  background-color: ${({ theme }) =>
    theme.colors.background["background-pressed"]};
  animation: ${skeletonPulse} 1.6s ease-in-out infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

/** One placeholder shape; its size and radius come from the primitive. */
export const SkeletonShape = styled.span<{
  $width: string;
  $height: string;
  $radius: string;
}>`
  ${skeletonFill}
  display: block;
  flex-shrink: 0;
  width: ${({ $width }) => $width};
  max-width: 100%;
  height: ${({ $height }) => $height};
  border-radius: ${({ $radius }) => $radius};
`;

/** Hidden from sight but read by assistive technology. */
export const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`;

/** A CSS length: numbers are pixels, strings pass through. */
export const cssLength = (value: number | string): string =>
  typeof value === "number" ? `${String(value)}px` : value;

/** Line lengths cycled through so stacked placeholders do not look ruled. */
const WIDTHS = ["72%", "56%", "84%", "64%", "48%"] as const;

/** Width of the `index`-th line in a stack of placeholders. */
export const skeletonWidth = (index: number): string =>
  WIDTHS[index % WIDTHS.length] ?? "64%";
