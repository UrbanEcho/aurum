import React from "react";

import { StyledSvg } from "../icons.styled";

interface IconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const LightbulbFilamentIcon: React.FC<IconProps> = ({
  size = 24,
  className,
  style,
}) => {
  return (
    <StyledSvg
      data-testid="lightbulb-filament-icon"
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
      {/* Base contact line */}
      <line x1="88" y1="232" x2="168" y2="232" />
      {/* Central filament support rod */}
      <line x1="128" y1="200" x2="128" y2="144" />
      {/* Filament coils (Polyline) */}
      <polyline points="96 112 128 144 160 112" />
      {/* Bulb glass and base */}
      <path d="M78.7,167A79.87,79.87,0,0,1,48,104.45C47.76,61.09,82.72,25,126.07,24a80,80,0,0,1,51.34,142.9A24.3,24.3,0,0,0,168,186v6a8,8,0,0,1-8,8H96a8,8,0,0,1-8-8v-6A24.11,24.11,0,0,0,78.7,167Z" />
    </StyledSvg>
  );
};
