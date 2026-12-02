import React from "react";

import { StyledSvg } from "../icons.styled";

interface IconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const ShieldCheckIcon: React.FC<IconProps> = ({
  size = 24,
  className,
  style,
}) => {
  return (
    <StyledSvg
      data-testid="shield-check-icon"
      className={className}
      style={style}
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
      {/* Shield outline path */}
      <path d="M216,112V56a8,8,0,0,0-8-8H48a8,8,0,0,0-8,8v56c0,96,88,120,88,120S216,208,216,112Z" />
      {/* Checkmark Polyline */}
      <polyline points="88 136 112 160 168 104" />
    </StyledSvg>
  );
};
