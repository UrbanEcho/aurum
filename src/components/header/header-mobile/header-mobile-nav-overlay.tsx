import type React from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import SiteLogo from "@/components/logo/site-logo.tsx";
import { useAuth } from "@/context/auth/hooks/use-auth.ts";
import { useColor, useTheme } from "@/providers/theme-hooks";
import { CloseIcon, MoonStarsIcon, SunIcon } from "@/components/icons";
import { platformLocalesUrl, platformLoginUrl } from "@/utils/platform";
import {
  AppearanceWrapper,
  LoginButton,
  LogoutButton,
  MobileNavOverlayContainer,
  NavAvatarWrapper,
  OverlayHeader,
} from "./header-mobile-nav-overlay.styled";

interface NavItem {
  name: string;
  link: string;
  requiresAuth?: boolean;
}

const navItems: { open: NavItem[]; auth: NavItem[] } = {
  open: [
    {
      name: "Product",
      link: "/product",
      requiresAuth: false,
    },
    {
      name: "Company",
      link: "/company",
      requiresAuth: false,
    },
    {
      name: "Blog",
      link: "/blog",
      requiresAuth: false,
    },
  ],
  auth: [
    {
      name: "View Dashboard",
      link: "/map",
      requiresAuth: true,
    },
    {
      name: "My Locales",
      link: platformLocalesUrl,
      requiresAuth: true,
    },
    {
      name: "Help & Support",
      link: "#",
      requiresAuth: true,
    },
  ],
};

interface HeaderMobileNavOverlayProps {
  isOpen: boolean;
  toggleNavOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
export default function HeaderMobileNavOverlay({
  isOpen,
  toggleNavOpen,
}: HeaderMobileNavOverlayProps) {
  const colors = {
    background: useColor("surface.surface-l0"),
    logoutColor: useColor("content.content-negative"),
    loginColor: useColor("content.content-brand"),
    primaryColor: useColor("content.content-primary"),
    tertiaryColor: useColor("content.content-tertiary"),
  };

  const { isAuthenticated, user } = useAuth();
  const { setTheme } = useTheme();

  return (
    <MobileNavOverlayContainer
      $bgColor={colors.background}
      $primaryColor={colors.primaryColor}
      $tertiaryColor={colors.tertiaryColor}
      $isOpen={isOpen}
    >
      <OverlayHeader className="header">
        <SiteLogo />
        <Button
          variant="secondary"
          onClick={() => {
            toggleNavOpen(false);
          }}
        >
          <CloseIcon />
        </Button>
      </OverlayHeader>
      {isAuthenticated ? (
        <NavAvatarWrapper
          className="avatar-section"
          $tertiaryColor={colors.tertiaryColor}
        >
          <img src={user?.avatar} alt="User Avatar" />
          <div className="user-data">
            <h3>{user?.name}</h3>
            <p>{user?.email}</p>
          </div>
        </NavAvatarWrapper>
      ) : null}
      <div className="menu-section">
        <h4>Menu</h4>
        {isAuthenticated && (
          <ul className="nav-links">
            {navItems.auth.map((item) => (
              <li key={item.name}>
                {item.link.startsWith("http") ? (
                  <a href={item.link}>{item.name}</a>
                ) : (
                  <Link to={item.link}>{item.name}</Link>
                )}
              </li>
            ))}
          </ul>
        )}
        <ul className="nav-links">
          {navItems.open.map((item) => (
            <li key={item.name}>
              <Link to={item.link}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="login-action">
        {isAuthenticated ? (
          <LogoutButton $color={colors.logoutColor}>Log out</LogoutButton>
        ) : (
          <LoginButton href={platformLoginUrl} $color={colors.loginColor}>
            Login
          </LoginButton>
        )}
      </div>
      <AppearanceWrapper className="appearance-section" $isAuthenticated>
        <h4>Appearance</h4>
        <div className="theme-actions">
          <Button
            onClick={() => {
              setTheme("dark");
            }}
            variant="secondary"
          >
            <MoonStarsIcon size={16} />
            Dark
          </Button>
          <Button
            onClick={() => {
              setTheme("light");
            }}
            variant="secondary"
          >
            <SunIcon size={16} />
            Light
          </Button>
        </div>
      </AppearanceWrapper>
    </MobileNavOverlayContainer>
  );
}
