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

export const CarIcon: React.FC<IconProps> = ({ size = 24, className }) => {
  return (
    <StyledSvg
      data-testid="io-car-icon"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 512 512" // Standard viewBox for Ionicons v5
      fill="none" // Typically fill is none and stroke is currentColor for outline icons
      stroke="currentColor"
      strokeWidth="32" // Adjusted stroke width for better visual fidelity at small sizes
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* SVG Path Data for IoCar (Ionicons v5) */}
      <path d="M80 320L48 208a32 32 0 0132-32h352a32 32 0 0132 32l-32 112M384 320h48a16 16 0 0016-16V256a16 16 0 00-16-16h-48" />
      <path d="M48 368h416" />
      <path d="M112 320v96H64a16 16 0 01-16-16V336a16 16 0 0116-16h48zm348 0h48a16 16 0 0116 16v64a16 16 0 01-16 16h-48zm-224 0h128v96H224z" />
      <circle cx="176" cy="416" r="32" fill="currentColor" stroke="none" />
      <circle cx="336" cy="416" r="32" fill="currentColor" stroke="none" />
    </StyledSvg>
  );
};
