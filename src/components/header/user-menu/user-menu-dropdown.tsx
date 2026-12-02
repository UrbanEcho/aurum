import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

import { useAuth } from "@/context/auth/hooks/use-auth";
import { useColor } from "@/providers/theme-hooks";
import { reportPromise } from "@/utils/promises";
import {
  MapTrifoldIcon,
  QuestionIcon,
  TreeIcon,
  SignOutIcon,
} from "@/components/icons/index";
import { logout as apiLogout } from "@/services/auth-api";
import { platformLocalesUrl, platformLoginUrl } from "@/utils/platform";
import {
  LogoutWrapper,
  UserMenuAvatarWrapper,
  UserMenuDivider,
  UserMenuDropDownMenu,
  UserMenuDropDownMenuButton,
  UserMenuDropDownMenuItems,
  UserNavLinksWrapper,
} from "./user-menu-dropdown.styled";

export default function UserMenuDropDown() {
  const { user } = useAuth();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: globalThis.MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const colors = {
    badgeBorderColor: useColor("border.border-inverse"),
    badgeColor: useColor("background.background-negative"),
    backgroundColor: useColor("background.background-brand"),
    textColor: useColor("content.content-primary-inverse"),
    menuItemsBg: useColor("surface.surface-l0"),
    avatarHeaderColor: useColor("content.content-primary"),
    dividerBorderColor: useColor("border.border-subtle"),
    logoutColor: useColor("content.content-negative"),
    linksColor: useColor("content.content-tertiary"),
  };

  const links = [
    {
      label: "Go to map",
      link: "/map",
      Icon: MapTrifoldIcon,
    },
    {
      label: "My Locales",
      link: platformLocalesUrl,
      Icon: TreeIcon,
    },
    {
      label: "Help & Support",
      link: "/support",
      Icon: QuestionIcon,
    },
  ];

  interface LinkItem {
    label: string;
    link: string;
    Icon?: React.FC<{ className?: string }>;
  }

  const typedLinks: LinkItem[] = links;

  const handleLogout = async () => {
    setIsMenuOpen(false);
    try {
      await apiLogout();
    } catch (error) {
      console.error("Logout failed", error);
      window.location.assign(platformLoginUrl);
    }
  };

  return (
    <UserMenuDropDownMenu ref={menuRef}>
      <UserMenuDropDownMenuButton
        onClick={() => {
          setIsMenuOpen((prev) => !prev);
        }}
        $badgeBorderColor={colors.badgeBorderColor}
        $badgeColor={colors.badgeColor}
        $bgColor={colors.backgroundColor}
        $textColor={colors.textColor}
        aria-expanded={isMenuOpen}
      >
        <div className="user-menu-dropdown-content">
          {user?.name[0]?.toUpperCase() ?? "U"}
        </div>
        <span className="badge"></span>
      </UserMenuDropDownMenuButton>

      {isMenuOpen && (
        <UserMenuDropDownMenuItems $bgColor={colors.menuItemsBg}>
          <UserMenuAvatarWrapper $headerColor={colors.avatarHeaderColor}>
            {/* Added optional chaining for user?.avatar */}
            <img
              src={user?.avatar ?? undefined}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <div>
              <h4>{user?.name}</h4>
              <p>{user?.email}</p>
            </div>
          </UserMenuAvatarWrapper>

          <UserMenuDivider $borderColor={colors.dividerBorderColor} />

          <UserNavLinksWrapper $linksColor={colors.linksColor}>
            {typedLinks.map(({ label, link, Icon }) =>
              link.startsWith("http") ? (
                <a
                  key={label}
                  href={link}
                  className="menu-item-link"
                  onClick={() => {
                    setIsMenuOpen(false);
                  }}
                >
                  {Icon && <Icon className="menu-item-icon" />}
                  {label}
                </a>
              ) : (
                <Link
                  key={label}
                  to={link}
                  className="menu-item-link"
                  onClick={() => {
                    setIsMenuOpen(false);
                  }}
                >
                  {Icon && <Icon className="menu-item-icon" />}
                  {label}
                </Link>
              ),
            )}
          </UserNavLinksWrapper>

          <UserMenuDivider $borderColor={colors.dividerBorderColor} />

          <LogoutWrapper $logoutColor={colors.logoutColor}>
            <button
              onClick={() => {
                reportPromise(handleLogout(), "Log out");
              }}
              className=""
            >
              <SignOutIcon className="logout-icon" />
              Log out
            </button>
          </LogoutWrapper>
        </UserMenuDropDownMenuItems>
      )}
    </UserMenuDropDownMenu>
  );
}
