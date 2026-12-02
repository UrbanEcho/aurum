import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";

import { RootLayout, type RouteMeta } from "./root-layout";

const NotFoundPage = lazy(() => import("@/pages/error/not-found-page"));
const RouteErrorPage = lazy(() => import("@/pages/error/route-error-page"));
const LandingPage = lazy(() => import("@/pages/landing"));
const ProductPage = lazy(() => import("@/pages/product"));
const CompanyPage = lazy(() => import("@/pages/company"));
const BlogPage = lazy(() => import("@/pages/blog"));
const SingleBlogPage = lazy(() =>
  import("@/pages/single-blog/index").then((module) => ({
    default: module.SingleBlogPage,
  })),
);
const TermsOfServicePage = lazy(() => import("@/pages/terms-of-service"));
const PrivacyPolicyPage = lazy(() => import("@/pages/privacy-policy"));

const routes = [
  {
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        path: "/",
        element: <LandingPage />,
        handle: { title: "Home" } satisfies RouteMeta,
      },
      {
        path: "/product",
        element: <ProductPage />,
        handle: { title: "Product" } satisfies RouteMeta,
      },
      {
        path: "/company",
        element: <CompanyPage />,
        handle: { title: "Company" } satisfies RouteMeta,
      },
      {
        path: "/blog",
        element: <BlogPage />,
        handle: { title: "Blog" } satisfies RouteMeta,
      },
      {
        path: "/blog/:blogSlug",
        element: <SingleBlogPage />,
        handle: { title: "Blog" } satisfies RouteMeta,
      },
      {
        path: "/privacy-policy",
        element: <PrivacyPolicyPage />,
        handle: { title: "Privacy Policy" } satisfies RouteMeta,
      },
      {
        path: "/terms-of-service",
        element: <TermsOfServicePage />,
        handle: { title: "Terms of Service" } satisfies RouteMeta,
      },
      {
        path: "*",
        element: <NotFoundPage />,
        handle: { title: "Page Not Found" } satisfies RouteMeta,
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
