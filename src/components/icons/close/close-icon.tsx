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

export const CloseIcon: React.FC<IconProps> = ({ size = 24, className }) => {
  return (
    <StyledSvg
      data-testid="close-icon"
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
      {/* Line 1: Top-left to Bottom-right */}
      <line x1="18" y1="6" x2="6" y2="18" />
      {/* Line 2: Top-right to Bottom-left */}
      <line x1="6" y1="6" x2="18" y2="18" />
    </StyledSvg>
  );
};
