import { LeftHeaderSectionWrapper } from "./LeftHeaderSection.styled";
import SiteLogo from "@/components/logo/site-logo.tsx";

export default function LeftHeaderSection() {
  return (
    <LeftHeaderSectionWrapper>
      <SiteLogo />
    </LeftHeaderSectionWrapper>
  );
}
