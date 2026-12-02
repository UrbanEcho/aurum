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

export const CompassToolIcon: React.FC<IconProps> = ({
  size = 24,
  className,
}) => {
  return (
    <StyledSvg
      data-testid="compass-tool-icon"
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
      {/* Central compass face (now a circle) */}
      <circle
        cx="128"
        cy="80"
        r="32"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      {/* Line pointing North */}
      <line
        x1="128"
        y1="48"
        x2="128"
        y2="24"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      {/* Right needle line */}
      <line
        x1="141"
        y1="109.25"
        x2="192"
        y2="224"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      {/* Left needle line */}
      <line
        x1="64"
        y1="224"
        x2="115"
        y2="109.25"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      {/* Outer arc path */}
      <path
        d="M208,120c-14.57,28.49-45.8,48-80,48a87.71,87.71,0,0,1-35.75-7.56"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      {/* Note: The <rect width="256" height="256" fill="none" /> is skipped as it is not needed */}
    </StyledSvg>
  );
};
