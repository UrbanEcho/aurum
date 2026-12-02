import React from "react";
import { styled } from "styled-components";

interface IconProps {
  size?: number;
  className?: string;
  isFilled?: boolean;
}

const StyledSvg = styled.svg`
  display: inline-block;
  vertical-align: middle;
  overflow: hidden;
`;

export const MoonStarsIcon: React.FC<IconProps> = ({
  size = 24,
  className,
  isFilled,
}) => {
  const moonFillColor = isFilled ? "currentColor" : "none";
  const moonStrokeColor = isFilled ? "none" : "currentColor";

  return (
    <StyledSvg
      data-testid="moon-stars-icon"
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
      <path
        d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
        fill={moonFillColor}
        stroke={moonStrokeColor}
        fillRule="evenodd"
        clipRule="evenodd"
      />

      <line x1="16" y1="5" x2="16" y2="7" stroke={moonStrokeColor} />
      <line x1="17" y1="6" x2="15" y2="6" stroke={moonStrokeColor} />

      <circle
        cx="17.5"
        cy="2.5"
        r="0.5"
        fill={moonFillColor}
        stroke={moonStrokeColor}
        strokeWidth="1"
      />
    </StyledSvg>
  );
};
