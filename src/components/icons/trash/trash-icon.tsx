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

export const TrashIcon: React.FC<IconProps> = ({
  size = 24,
  className,
  style,
  isBold,
  color,
}) => {
  const strokeWeight = isBold ? "30" : "24";

  return (
    <StyledSvg
      data-testid="trash-icon"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 256 256"
      fill="none"
      stroke={color ?? "currentColor"}
      strokeWidth={strokeWeight}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Lid line */}
      <line x1="216" y1="60" x2="40" y2="60" />
      {/* Interior lines (Vertical) */}
      <line x1="104" y1="104" x2="104" y2="168" />
      <line x1="152" y1="104" x2="152" y2="168" />
      {/* Container Body (Path) */}
      <path d="M200,60V208a8,8,0,0,1-8,8H64a8,8,0,0,1-8-8V60" />
      {/* Handle/Lid connection (Path) */}
      <path d="M168,60V36a16,16,0,0,0-16-16H104A16,16,0,0,0,88,36V60" />
    </StyledSvg>
  );
};
