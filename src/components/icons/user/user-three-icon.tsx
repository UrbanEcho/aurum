import React from "react";

import { StyledSvg } from "../icons.styled";

interface IconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const UsersThreeIcon: React.FC<IconProps> = ({
  size = 24,
  className,
  style,
}) => {
  return (
    <StyledSvg
      data-testid="users-three-icon"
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
      {/* Main middle user (Head) */}
      <circle cx="128" cy="144" r="40" />
      {/* Main middle user (Body/Shoulders) */}
      <path d="M72,216a65,65,0,0,1,112,0" />

      {/* Left user (Head) */}
      <path d="M64,120A32,32,0,1,1,95,80" />
      {/* Left user (Body connection) */}
      <path d="M16,144a59.91,59.91,0,0,1,48-24" />

      {/* Right user (Head) */}
      <path d="M161,80a32,32,0,1,1,31,40" />
      {/* Right user (Body connection) */}
      <path d="M192,120a59.91,59.91,0,0,1,48,24" />
    </StyledSvg>
  );
};
