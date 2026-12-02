import React from "react";
import { styled } from "styled-components";

interface IconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  isBold?: boolean;
  color?: string;
}

const StyledSvg = styled.svg`
  display: inline-block;
  vertical-align: middle;
  overflow: hidden;
`;

export const PencilIcon: React.FC<IconProps> = ({
  size = 24,
  className,
  style,
  isBold,
  color,
}) => {
  const strokeWeight = isBold ? "30" : "24";

  return (
    <StyledSvg
      data-testid="pencil-icon"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 256 256"
      fill="none"
      stroke={color ?? "currentColor"}
      strokeWidth={strokeWeight} // Dynamic stroke width
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Main pencil body/outline */}
      <path d="M92.69,216H48a8,8,0,0,1-8-8V163.31a8,8,0,0,1,2.34-5.65L165.66,34.34a8,8,0,0,1,11.31,0L221.66,79a8,8,0,0,1,0,11.31L98.34,213.66A8,8,0,0,1,92.69,216Z" />
      {/* Interior lines (decorations/eraser lines) */}
      <line x1="136" y1="64" x2="192" y2="120" />
      <line x1="164" y1="92" x2="76" y2="180" />
      <line x1="104" y1="208" x2="48" y2="152" />
    </StyledSvg>
  );
};
