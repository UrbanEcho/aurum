import styled from "styled-components";
import { useLocation } from "react-router-dom";

import { useAuth } from "@/context/auth/hooks/use-auth.ts";
import { useColor } from "@/providers/theme-hooks";
import { platformLoginUrl } from "@/utils/platform";

const StyledLink = styled.a<{
  $borderColor: string;
  $color: string;
}>`
  text-decoration: none;
  padding: ${(props) =>
    `${props.theme.spacing["12"]} ${props.theme.spacing["16"]}`};
  border: 1px solid ${(props) => props.$borderColor};
  color: ${(props) => props.$color};
  width: ${(props) => props.theme.spacing["120"]};
  display: inline-block;
  text-align: center;

  @media (width <= 768px) {
    display: none;
  }
`;

const blacklistedPages = ["/login"];

export default function HeaderLoginButton() {
  const colors = {
    border: useColor("border.border-brand"),
    color: useColor("content.content-brand"),
  };
  const auth = useAuth();
  const pathName = useLocation().pathname;

  if (blacklistedPages.includes(pathName)) {
    return null;
  }

  if (auth.isAuthenticated) {
    return null;
  }

  return (
    <StyledLink
      href={platformLoginUrl}
      $borderColor={colors.border}
      $color={colors.color}
    >
      Log in
    </StyledLink>
  );
}
