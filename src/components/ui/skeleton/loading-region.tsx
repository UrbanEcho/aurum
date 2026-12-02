import type { ReactElement, ReactNode } from "react";
import styled from "styled-components";

import { VisuallyHidden } from "./skeleton-base";
import { useDelayedFlag } from "./use-delayed-flag";

const Region = styled.div`
  position: relative;
  width: 100%;
  min-width: 0;
`;

export interface LoadingRegionProps {
  /** What is loading, announced to assistive technology (e.g. "Loading analyses"). */
  label: string;
  /** Wait before the placeholder appears, so fast loads never flash it. */
  delayMs?: number;
  /** The skeleton shown while loading. */
  children: ReactNode;
  className?: string;
}

/**
 * Busy region around a skeleton. The label is announced through a status
 * role; the skeleton itself is hidden from assistive technology and only
 * appears once the load has lasted `delayMs`.
 */
export const LoadingRegion = ({
  label,
  delayMs = 200,
  children,
  className,
}: LoadingRegionProps): ReactElement => {
  const visible = useDelayedFlag(true, delayMs);
  return (
    <Region aria-busy="true" className={className} data-loading-region="">
      <VisuallyHidden role="status">{label}</VisuallyHidden>
      {visible ? <div aria-hidden="true">{children}</div> : null}
    </Region>
  );
};
