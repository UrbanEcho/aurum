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

export const TreeIcon: React.FC<IconProps> = ({ size = 24, className }) => {
  return (
    <StyledSvg
      data-testid="tree-structure-icon"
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
      {/* Nodes (Circles) */}
      <circle cx="12" cy="4" r="2" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />

      {/* Connecting lines */}
      <line x1="12" y1="6" x2="12" y2="10" />
      <line x1="12" y1="10" x2="6" y2="10" />
      <line x1="12" y1="10" x2="18" y2="10" />
      <line x1="6" y1="10" x2="6" y2="16" />
      <line x1="18" y1="10" x2="18" y2="16" />
    </StyledSvg>
  );
};
