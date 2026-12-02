import React from "react";
import { styled } from "styled-components";

interface IconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  isBold?: boolean;
}

const StyledSvg = styled.svg`
  display: inline-block;
  vertical-align: middle;
  overflow: hidden;
`;

export const UploadIcon: React.FC<IconProps> = ({
  size = 24,
  className,
  style,
  isBold,
}) => {
  const strokeWeight = isBold ? "30" : "24";

  return (
    <StyledSvg
      data-testid="upload-icon"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      // Set viewBox to 256 for scaling
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWeight} // Dynamic stroke width
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Arrow Shaft (Vertical line) */}
      <line x1="128" y1="144" x2="128" y2="32" />
      {/* Base Container/Line (Polyline) */}
      <polyline points="216 144 216 208 40 208 40 144" />
      {/* Arrowhead (Polyline) */}
      <polyline points="88 72 128 32 168 72" />
    </StyledSvg>
  );
};
