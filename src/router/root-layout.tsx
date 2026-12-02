import { Outlet, useLocation, useMatches } from "react-router-dom";
import { Suspense, useEffect, useLayoutEffect, type FC } from "react";

import Header from "@/components/header";
import Footer from "@/components/footer";

/**
 * Route metadata interface
 */
export interface RouteMeta {
  title?: string;
}

/**
 * Component that manages document title based on current route metadata
 * Reads title from route handle property, falls back to "Page" if not set
 */
const DocumentTitle: FC = () => {
  const matches = useMatches();

  useEffect(() => {
    // Get the last match (most specific route)
    const match = matches[matches.length - 1];
    const meta = match?.handle as RouteMeta | undefined;
    const pageTitle = meta?.title ?? "Page";

    document.title = `UrbanEcho | ${pageTitle}`;
  }, [matches]);

  return null;
};

const ScrollToTopOnRouteChange = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export const RootLayout = () => {
  return (
    <div>
      <DocumentTitle />
      <ScrollToTopOnRouteChange />

      <Header />
      <Suspense fallback={null}>
        <Outlet />
      </Suspense>

      <Footer />
    </div>
  );
};
