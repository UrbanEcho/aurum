import type { ReactElement } from "react";
import styled from "styled-components";

import { SkeletonBlock, SkeletonCircle, SkeletonLine } from "./primitives";
import { skeletonWidth } from "./skeleton-base";

const Stack = styled.div<{ $gap: string }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => $gap};
  width: 100%;
  min-width: 0;
`;

const Row = styled.div<{ $padding: string }>`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: ${({ $padding }) => $padding};
  min-width: 0;
`;

export interface SkeletonRowsProps {
  /** Number of rows. */
  count?: number;
  /** Leading circle, as for an avatar or icon. */
  avatar?: boolean;
  /** A second, shorter line under each title. */
  meta?: boolean;
  /** Tighter rows for small boxes such as menus. */
  dense?: boolean;
}

/** Placeholder for a list: one row per expected item. */
export const SkeletonRows = ({
  count = 3,
  avatar = false,
  meta = false,
  dense = false,
}: SkeletonRowsProps): ReactElement => (
  <Stack $gap={dense ? "0.15rem" : "0.35rem"} data-skeleton="rows">
    {Array.from({ length: count }, (_, index) => (
      <Row key={index} $padding={dense ? "0.35rem 0.5rem" : "0.5rem 0.25rem"}>
        {avatar ? <SkeletonCircle size={dense ? 18 : 28} /> : null}
        <Stack $gap="0.35rem">
          <SkeletonLine width={skeletonWidth(index)} size={dense ? "sm" : "md"} />
          {meta ? <SkeletonLine width="40%" size="sm" /> : null}
        </Stack>
      </Row>
    ))}
  </Stack>
);

const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  border: 1px solid ${({ theme }) => theme.colors.border["border-subtle"]};
  border-radius: 8px;
`;

export interface SkeletonCardProps {
  /** Body lines under the title. */
  lines?: number;
}

/** Placeholder for a card: a title and a few lines of body text. */
export const SkeletonCard = ({ lines = 2 }: SkeletonCardProps): ReactElement => (
  <Card data-skeleton="card">
    <SkeletonLine width="45%" size="lg" />
    {Array.from({ length: lines }, (_, index) => (
      <SkeletonLine key={index} width={skeletonWidth(index + 2)} />
    ))}
  </Card>
);

export interface SkeletonCardsProps extends SkeletonCardProps {
  /** Number of stacked cards. */
  count?: number;
}

/** Placeholder for a stack of cards, such as insight summaries. */
export const SkeletonCards = ({
  count = 2,
  lines = 2,
}: SkeletonCardsProps): ReactElement => (
  <Stack $gap="0.75rem" data-skeleton="cards">
    {Array.from({ length: count }, (_, index) => (
      <SkeletonCard key={index} lines={lines} />
    ))}
  </Stack>
);

// Bars share the row: each one grows and shrinks from zero, so six of them
// never add up to more than the container width.
const Bars = styled.div<{ $height: string }>`
  display: flex;
  align-items: flex-end;
  gap: 6%;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: ${({ $height }) => $height};
  padding: 0 4%;

  /* Doubled class outranks the shape's own flex-shrink: 0. */
  && > * {
    flex: 1 1 0;
    min-width: 0;
  }
`;

/** Relative bar heights of the chart placeholder. */
const BARS = ["55%", "80%", "40%", "95%", "65%", "30%"] as const;

export interface SkeletonChartProps {
  /** Plot height in pixels. */
  height?: number;
}

/** Placeholder for a chart: a title and a row of bars. */
export const SkeletonChart = ({
  height = 160,
}: SkeletonChartProps): ReactElement => (
  <Stack $gap="0.75rem" data-skeleton="chart">
    <SkeletonLine width="35%" />
    <Bars $height={`${String(height)}px`}>
      {BARS.map((bar) => (
        <SkeletonBlock key={bar} width="100%" height={bar} radius={4} />
      ))}
    </Bars>
  </Stack>
);

const Grid = styled.div<{ $columns: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: 0.6rem 1rem;
  width: 100%;
`;

export interface SkeletonTableProps {
  rows?: number;
  columns?: number;
}

/** Placeholder for a table: a header row and body rows. */
export const SkeletonTable = ({
  rows = 4,
  columns = 3,
}: SkeletonTableProps): ReactElement => (
  <Grid $columns={columns} data-skeleton="table">
    {Array.from({ length: columns }, (_, column) => (
      <SkeletonLine key={`h${String(column)}`} width="60%" size="sm" />
    ))}
    {Array.from({ length: rows * columns }, (_, cell) => (
      <SkeletonLine key={`c${String(cell)}`} width={skeletonWidth(cell)} />
    ))}
  </Grid>
);
