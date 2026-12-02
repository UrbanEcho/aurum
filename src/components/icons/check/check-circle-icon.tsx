import React from "react";
import { styled } from "styled-components";

interface IconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  isFilled?: boolean;
}

const StyledSvg = styled.svg`
  display: inline-block;
  vertical-align: middle;
  overflow: hidden;
`;

export const CheckCircleIcon: React.FC<IconProps> = ({
  size = 24,
  className,
  style,
  isFilled,
}) => {
  const circleFillStyle = isFilled ? "currentColor" : "none";
  const circleStrokeStyle = isFilled ? "none" : "currentColor";
  const circleStrokeWeight = isFilled ? "0" : "16";
  const checkStrokeStyle = isFilled ? "black" : "currentColor";
  const checkStrokeWeight = "16";

  return (
    <StyledSvg
      data-testid="check-circle-icon"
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
      <circle
        cx="128"
        cy="128"
        r="96"
        fill={circleFillStyle}
        stroke={circleStrokeStyle}
        strokeWidth={circleStrokeWeight}
      />

      <polyline
        points="88 136 112 160 168 104"
        fill="none"
        stroke={checkStrokeStyle}
        strokeWidth={checkStrokeWeight}
      />
    </StyledSvg>
  );
};
