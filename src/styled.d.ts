import "styled-components";
import type { AppThemeType } from "@/styles/theme";

declare module "styled-components" {
  export interface DefaultTheme extends AppThemeType {
    readonly __appThemeBrand?: never;
  }
}
