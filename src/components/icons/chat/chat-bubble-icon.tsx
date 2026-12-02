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

export const ChatBubbleIcon: React.FC<IconProps> = ({
  size = 24,
  className,
}) => {
  return (
    <StyledSvg
      data-testid="chat-bubble-icon"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="32"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M408 64H104a56 56 0 00-56 56v192a56 56 0 0056 56h40l24 32h192a56 56 0 0056-56V120a56 56 0 00-56-56z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="32"
      />

      <path
        d="M160 384h192a56 56 0 0056-56v-40"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="32"
      />
    </StyledSvg>
  );
};
