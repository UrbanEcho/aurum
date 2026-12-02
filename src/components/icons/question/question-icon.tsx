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

export const QuestionIcon: React.FC<IconProps> = ({ size = 24, className }) => {
  return (
    <StyledSvg
      data-testid="question-icon"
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
      {/* Question mark shape */}
      <path d="M9 10a5 5 0 0 1 10 0v1a3 3 0 0 1-6 0" />
      {/* The dot below the question mark */}
      <line x1="12" y1="17" x2="12" y2="17" />
    </StyledSvg>
  );
};
