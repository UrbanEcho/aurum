import type { ReactElement } from "react";

import { cssLength, SkeletonShape } from "./skeleton-base";

export type SkeletonLineSize = "sm" | "md" | "lg";

const LINE_HEIGHT: Record<SkeletonLineSize, string> = {
  sm: "10px",
  md: "12px",
  lg: "18px",
};

export interface SkeletonLineProps {
  /** Line length; numbers are pixels. Defaults to the full width. */
  width?: number | string;
  /** Text size the line stands in for. */
  size?: SkeletonLineSize;
}

/** Placeholder for one line of text. */
export const SkeletonLine = ({
  width = "100%",
  size = "md",
}: SkeletonLineProps): ReactElement => (
  <SkeletonShape
    data-skeleton="line"
    $width={cssLength(width)}
    $height={LINE_HEIGHT[size]}
    $radius="4px"
  />
);

export interface SkeletonBlockProps {
  /** Defaults to the full width; numbers are pixels. */
  width?: number | string;
  height: number | string;
  radius?: number | string;
}

/** Placeholder for a rectangular area such as an image, tile or chart. */
export const SkeletonBlock = ({
  width = "100%",
  height,
  radius = 6,
}: SkeletonBlockProps): ReactElement => (
  <SkeletonShape
    data-skeleton="block"
    $width={cssLength(width)}
    $height={cssLength(height)}
    $radius={cssLength(radius)}
  />
);

export interface SkeletonCircleProps {
  /** Diameter; numbers are pixels. */
  size: number | string;
}

/** Placeholder for an avatar or icon. */
export const SkeletonCircle = ({ size }: SkeletonCircleProps): ReactElement => (
  <SkeletonShape
    data-skeleton="circle"
    $width={cssLength(size)}
    $height={cssLength(size)}
    $radius="50%"
  />
);
