import { useAuth } from "@/context/auth/hooks/use-auth.ts";
import UserMenuDropdown from "@/components/header/user-menu/user-menu-dropdown.tsx";
import HeaderLoginButton from "@/components/header/header-btns/header-login-button.tsx";
import useShowHeaderThemeToggleOnMobile from "@/hooks/use-show-header-theme-toggle-on-mobile.tsx";
import {
  AccountMenuContainer,
  HamburgerButton,
  HamburgerIcon,
} from "./account-menu.styled";

interface AccountMenuProps {
  isOpen: boolean;
  toggleNavOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const AccountMenu = (props: AccountMenuProps) => {
  const { isAuthenticated } = useAuth();
  const { hamburger: showHamburger, isMobile } =
    useShowHeaderThemeToggleOnMobile();

  return (
    <AccountMenuContainer>
      <HeaderLoginButton />
      <>
        {showHamburger && !isAuthenticated ? (
          <HamburgerButton
            variant="secondary"
            onClick={() => {
              props.toggleNavOpen(true);
            }}
          >
            <HamburgerIcon />
          </HamburgerButton>
        ) : showHamburger && isAuthenticated ? (
          <>
            {isMobile ? (
              <HamburgerButton
                variant="secondary"
                onClick={() => {
                  props.toggleNavOpen(true);
                }}
              >
                <HamburgerIcon />
              </HamburgerButton>
            ) : (
              <UserMenuDropdown />
            )}
          </>
        ) : null}
      </>
    </AccountMenuContainer>
  );
};
