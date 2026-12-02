import type { ReactElement } from "react";
import styled from "styled-components";

import { SkeletonChart } from "./composed";
import { SkeletonBlock, SkeletonLine } from "./primitives";
import { skeletonWidth } from "./skeleton-base";

const Report = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
  min-width: 0;
`;

const Tiles = styled.div`
  display: grid;

  /* A pane narrower than one tile stacks them instead of overflowing. */
  grid-template-columns: repeat(auto-fit, minmax(min(120px, 100%), 1fr));
  gap: 0.75rem;
`;

const Paragraph = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export interface SkeletonReportProps {
  /** KPI tiles in the summary row. */
  tiles?: number;
  /** Paragraphs of body text. */
  paragraphs?: number;
  /** Include the chart block. */
  chart?: boolean;
}

/**
 * Placeholder for a report: a title, a row of KPI tiles, paragraphs of text
 * and a chart, shaped like the document that replaces it.
 */
export const SkeletonReport = ({
  tiles = 3,
  paragraphs = 2,
  chart = true,
}: SkeletonReportProps): ReactElement => (
  <Report data-skeleton="report">
    <SkeletonLine width="50%" size="lg" />
    <Tiles>
      {Array.from({ length: tiles }, (_, index) => (
        <SkeletonBlock key={index} height={64} radius={8} />
      ))}
    </Tiles>
    {Array.from({ length: paragraphs }, (_, paragraph) => (
      <Paragraph key={paragraph}>
        {[0, 1, 2].map((line) => (
          <SkeletonLine
            key={line}
            width={line === 2 ? skeletonWidth(paragraph + line) : "100%"}
          />
        ))}
      </Paragraph>
    ))}
    {chart ? <SkeletonChart /> : null}
  </Report>
);
