import styled from "styled-components";
import { useLocation } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";

import useShowNavBar from "@/hooks/use-show-navbar.tsx";
import LeftHeaderSection from "./left-header-section/LeftHeaderSection";
import { useColor } from "@/providers/theme-hooks";
import RightHeaderSection from "./right-header-section/RightHeaderSection";
import MiddleHeaderSection from "./middle-header-section/MiddleHeaderSection";
import HeaderMobileNavOverlay from "./header-mobile/header-mobile-nav-overlay";

const BaseWrapper = styled.div<{
  $backgroundColor: string;
  $borderColor: string;
}>`
  background-color: ${(props) => props.$backgroundColor};
  border: 1px solid ${(props) => props.$borderColor};
  width: 100%;
  position: sticky;
  top: 0;
  z-index: 999999;

  & header {
    max-width: 1440px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 80px;
    position: relative;
    padding: ${({ theme }) => `${theme.spacing["16"]} ${theme.spacing["64"]}`};

    @media (width <= 768px) {
      padding: ${({ theme }) => theme.spacing["16"]};
    }
  }
`;

export default function Header() {
  const pathName = useLocation().pathname;
  const colors = {
    headerBg: useColor("surface.surface-l0"),
    border: useColor("border.border-subtle"),
  };
  const [isNavOpen, setIsNavOpen] = useState(false);

  const handleEscapeKey = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsNavOpen(false);
    }
  }, []);

  // Close nav when path changes
  useEffect(() => {
    setIsNavOpen(false);
  }, [pathName]);

  // Close nav when escape key is pressed
  useEffect(() => {
    window.addEventListener("keydown", handleEscapeKey);
    return () => {
      window.removeEventListener("keydown", handleEscapeKey);
    };
  }, [handleEscapeKey]);

  const show = useShowNavBar();

  return show ? (
    <BaseWrapper
      $backgroundColor={colors.headerBg}
      $borderColor={colors.border}
    >
      <header>
        <HeaderMobileNavOverlay
          isOpen={isNavOpen}
          toggleNavOpen={setIsNavOpen}
        />
        <LeftHeaderSection />
        <MiddleHeaderSection />
        <RightHeaderSection isOpen={isNavOpen} toggleNavOpen={setIsNavOpen} />
      </header>
    </BaseWrapper>
  ) : null;
}
