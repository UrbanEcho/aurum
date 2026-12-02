import { localeMapImg } from "@/assets/index";
import { useColor } from "@/providers/theme-hooks";
import { openPlatform, platformRequestAccessUrl } from "@/utils/platform";
import {
  MapCtaContentWrapper,
  MapCtaMainContainer,
  MapCtaWrapper,
  MapCtaHeading,
  MapCtaButton,
} from "./map-cta.styled";

export default function MapCta() {
  const background = useColor("background.background-brand-surface");
  const handleRequestAccess = () => {
    openPlatform(platformRequestAccessUrl);
  };

  return (
    <MapCtaMainContainer $bg={background}>
      <MapCtaContentWrapper $imgPath={localeMapImg}>
        <MapCtaWrapper>
          <MapCtaHeading $color={useColor("content.content-primary-inverse")}>
            Your City Evolves, Your Insights Should Too
          </MapCtaHeading>
          <MapCtaButton
            $ctaBg={useColor("surface.surface-l0")}
            $textColor={useColor("content.content-brand")}
            $hoverBg={useColor("content.content-brand-hover")}
            onClick={handleRequestAccess}
          >
            Request Access
          </MapCtaButton>
        </MapCtaWrapper>
      </MapCtaContentWrapper>
    </MapCtaMainContainer>
  );
}
