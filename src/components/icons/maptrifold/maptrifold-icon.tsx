import React from "react";
import { styled } from "styled-components";

interface IconProps {
  size?: number;
  className?: string;
}

const StyledSvg = styled.svg`
  display: inline-block;
  vertical-align: middle;
  overflow: hidden;
`;

export const MapTrifoldIcon: React.FC<IconProps> = ({
  size = 24,
  className,
}) => {
  return (
    <StyledSvg
      data-testid="map-trifold-icon"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Three vertical map panels with folding lines */}
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="7.5" y1="3" x2="7.5" y2="21" />
      <line x1="16.5" y1="3" x2="16.5" y2="21" />
      {/* Optional: Add a simple path for a route on the map */}
      <polyline points="5 9 7.5 7 12 11 16.5 9 19 13" />
    </StyledSvg>
  );
};
