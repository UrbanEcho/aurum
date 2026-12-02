import { AccountMenu } from "../account-menu/account-menu";
import HeaderThemeToggle from "../theme-toggle/header-theme-toggle";
import { RightHeaderSectionWrapper } from "./RightHeaderSection.styled";

interface RightHeaderSectionProps {
  isOpen: boolean;
  toggleNavOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function RightHeaderSection(props: RightHeaderSectionProps) {
  return (
    <RightHeaderSectionWrapper>
      <HeaderThemeToggle />
      <AccountMenu isOpen={props.isOpen} toggleNavOpen={props.toggleNavOpen} />
    </RightHeaderSectionWrapper>
  );
}
