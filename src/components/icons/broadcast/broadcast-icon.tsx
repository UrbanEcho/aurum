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

export const BroadcastIcon: React.FC<IconProps> = ({
  size = 24,
  className,
}) => {
  return (
    <StyledSvg
      data-testid="broadcast-icon"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth="16"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Central circle (Source point) */}
      <circle cx="128" cy="128" r="32" />

      {/* First inner arc (Right side) */}
      <path d="M181.67,80a71.94,71.94,0,0,1,0,96" />
      {/* First inner arc (Left side) */}
      <path d="M74.33,176a71.94,71.94,0,0,1,0-96" />

      {/* Second outer arc (Right side) */}
      <path d="M208,49.62a111.88,111.88,0,0,1,0,156.76" />
      {/* Second outer arc (Left side) */}
      <path d="M48,206.38A111.88,111.88,0,0,1,48,49.62" />
    </StyledSvg>
  );
};
