import { productHeroImg } from "@/assets/index";
import { Button } from "@/components/ui/button";
import { useColor } from "@/providers/theme-hooks";
import {
  openPlatform,
  platformLocalesUrl,
  platformRequestAccessUrl,
} from "@/utils/platform";
import {
  ProductProductSectionContainer,
  ProductProductSectionMainContainer,
} from "./product-product-section.styled";

export default function ProductProductSection() {
  return (
    <ProductProductSectionMainContainer
      $backgroundColor={useColor("surface.surface-l0")}
    >
      <ProductProductSectionContainer>
        <h2>A living digital twin, delivered as a service</h2>
        <div className="product-cta-container">
          <Button
            variant="primary"
            size="large"
            onClick={() => {
              openPlatform(platformRequestAccessUrl);
            }}
          >
            Request Access
          </Button>
          <Button
            variant="secondary"
            size="large"
            onClick={() => {
              openPlatform(platformLocalesUrl);
            }}
          >
            Explore Locales
          </Button>
        </div>
        <img src={productHeroImg} alt="" />
      </ProductProductSectionContainer>
    </ProductProductSectionMainContainer>
  );
}
