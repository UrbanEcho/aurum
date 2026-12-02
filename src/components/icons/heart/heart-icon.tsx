import React from "react";

import { StyledSvg } from "../icons.styled";

interface IconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const HeartIcon: React.FC<IconProps> = ({
  size = 24,
  className,
  style,
}) => {
  return (
    <StyledSvg
      data-testid="heart-icon"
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
      {/* Heart shape path */}
      <path d="M128,224S24,168,24,102A54,54,0,0,1,78,48c22.59,0,41.94,12.31,50,32,8.06-19.69,27.41-32,50-32a54,54,0,0,1,54,54C232,168,128,224,128,224Z" />
    </StyledSvg>
  );
};
