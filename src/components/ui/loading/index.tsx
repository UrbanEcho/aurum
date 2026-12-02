import styled, { keyframes } from "styled-components";
import { useColor } from "@/providers/theme-hooks";

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

type LoadingSize = "small" | "medium" | "large";

interface LoadingContainerProps {
  $bgColor: string;
  $textColor: string;
  $size?: LoadingSize;
}

const getContainerPadding = ({ $size }: LoadingContainerProps): string => {
  switch ($size) {
    case "small":
      return "1rem";
    case "large":
      return "4rem";
    default:
      return "2rem";
  }
};

const getContainerHeight = ({ $size }: LoadingContainerProps): string => {
  switch ($size) {
    case "small":
      return "100px";
    case "large":
      return "400px";
    default:
      return "200px";
  }
};

const LoadingContainer = styled.div<LoadingContainerProps>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${getContainerPadding};
  background-color: ${({ $bgColor }) => $bgColor};
  color: ${({ $textColor }) => $textColor};
  min-height: ${getContainerHeight};
`;

interface SpinnerProps {
  $spinnerColor: string;
  $size?: LoadingSize;
}

const getSpinnerDimension = ({ $size }: SpinnerProps): string => {
  switch ($size) {
    case "small":
      return "20px";
    case "large":
      return "60px";
    default:
      return "40px";
  }
};

const Spinner = styled.div<SpinnerProps>`
  width: ${getSpinnerDimension};
  height: ${getSpinnerDimension};
  border: 3px solid ${({ $spinnerColor }) => `${$spinnerColor}20`};
  border-top: 3px solid ${({ $spinnerColor }) => $spinnerColor};
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
  margin-bottom: 1rem;
`;

const LoadingText = styled.p<{ $textColor: string }>`
  color: ${({ $textColor }) => $textColor};
  font-size: 14px;
  margin: 0;
  opacity: 0.8;
`;

interface LoadingProps {
  message?: string;
  size?: "small" | "medium" | "large";
}

export default function Loading({
  message = "Loading...",
  size = "medium",
}: LoadingProps) {
  const bgColor = useColor("background.background-primary");
  const textColor = useColor("content.content-primary");
  const spinnerColor = useColor("border.border-focus");

  return (
    <LoadingContainer $bgColor={bgColor} $textColor={textColor} $size={size}>
      <Spinner $spinnerColor={spinnerColor} $size={size} />
      <LoadingText $textColor={textColor}>{message}</LoadingText>
    </LoadingContainer>
  );
}
