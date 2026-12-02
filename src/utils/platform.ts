const PLATFORM_ORIGIN = "https://platform.urbanecho.io";

export const platformLoginUrl = `${PLATFORM_ORIGIN}/login`;
export const platformRequestAccessUrl = `${PLATFORM_ORIGIN}/request-access`;
export const platformLocalesUrl = `${PLATFORM_ORIGIN}/locales`;

export const openPlatform = (url: string): void => {
  window.location.assign(url);
};
