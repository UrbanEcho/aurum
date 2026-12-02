import { type ReactNode, isValidElement } from "react";

import {
  BLOG_CATEGORY_QUERY_PARAM,
  SPOTLIGHT_CATEGORY_SLUG,
} from "@/pages/blog/blog-content";

export const markdownPlainText = (node: ReactNode): string => {
  if (node == null) return "";
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) return node.map(markdownPlainText).join("");
  if (isValidElement(node)) {
    const props = node.props as { children?: ReactNode };
    return markdownPlainText(props.children);
  }
  return "";
};

export const isPlaceholderExploreLink = (href: string | undefined): boolean =>
  href === "#";

export const spotlightBlogListHref = `/blog?${BLOG_CATEGORY_QUERY_PARAM}=${SPOTLIGHT_CATEGORY_SLUG}`;

export const isSpotlightBlogListCtaHref = (
  href: string | undefined,
): boolean => {
  if (!href) return false;
  try {
    const url = new URL(href, "https://example.org");
    return (
      url.pathname.replace(/\/$/, "") === "/blog" &&
      url.searchParams.get(BLOG_CATEGORY_QUERY_PARAM) ===
        SPOTLIGHT_CATEGORY_SLUG
    );
  } catch {
    return false;
  }
};
