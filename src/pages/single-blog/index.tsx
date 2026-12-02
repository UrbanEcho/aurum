import { type ReactNode, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useParams } from "react-router-dom";

import { useColor, useTheme } from "@/providers/theme-hooks";
import { getBlogPostBySlug } from "@/pages/blog/blog-content";
import { citySpotlightBogota, citySpotlightBogotaVideo } from "@/assets/index";
import {
  PageContainer,
  ContentContainer,
  Title,
  Subtitle,
  MetaRow,
  StatusBadge,
  RegionLabel,
  PartnersRow,
  PartnerChip,
  ComingSoonContainer,
  BlogCtaLink,
  BlogExploreLink,
  MarkdownBody,
} from "./single-blog-support";
import {
  isPlaceholderExploreLink,
  isSpotlightBlogListCtaHref,
  markdownPlainText,
  spotlightBlogListHref,
} from "./single-blog-links";

const isVideoSource = (src: string): boolean =>
  [".mp4", ".webm", ".ogg", ".mov"].some((ext) =>
    src.toLowerCase().includes(ext),
  );

const BlogSpotlightVideoWithFallback = ({
  videoSrc,
  fallbackSrc,
  alt,
}: {
  readonly videoSrc: string;
  readonly fallbackSrc: string;
  readonly alt?: string | null;
}): ReactNode => {
  const [useImage, setUseImage] = useState(false);

  if (useImage) {
    return <img src={fallbackSrc} alt={alt ?? "Blog media"} loading="lazy" />;
  }

  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      controls
      preload="metadata"
      poster={fallbackSrc}
      onError={() => {
        setUseImage(true);
      }}
    >
      <source src={videoSrc} type="video/mp4" />
    </video>
  );
};

export const SingleBlogPage = () => {
  const { blogSlug = "" } = useParams<{ blogSlug: string }>();
  const post = getBlogPostBySlug(blogSlug);
  const { theme } = useTheme();
  const backgroundColor = useColor("surface.surface-l0");
  const titleColor = useColor("content.content-primary");
  const subtitleColor = useColor("content.content-secondary");
  const regionColor = useColor("content.content-secondary");
  const borderColor = useColor("border.border-tertiary");
  const statusBadgeBg = useColor("background.background-selected");
  const statusBadgeFg = useColor("content.content-brand");
  const partnerChipBg = useColor("surface.surface-l1");
  const partnerChipFg = useColor("content.content-secondary");
  const markdownContentPrimary = useColor("content.content-primary");
  const markdownContentSecondary = useColor("content.content-secondary");
  const markdownContentTertiary = useColor("content.content-tertiary");
  const markdownContentBrand = useColor("content.content-brand");
  const markdownBorderTertiary = useColor("border.border-tertiary");
  const markdownSurfaceL1 = useColor("surface.surface-l1");
  const markdownSurfaceL2 = useColor("surface.surface-l2");
  const markdownBlockquoteShadow =
    theme === "light"
      ? "0 1px 3px rgba(15, 23, 42, 0.08)"
      : "0 1px 3px rgba(0, 0, 0, 0.35)";
  const ctaBg = useColor("background.background-brand");
  const ctaBgHover = useColor("background.background-brand-hover");
  const ctaFg = useColor("content.content-primary-inverse");
  const ctaFocusRing = useColor("border.border-focus");

  if (!post) {
    return (
      <PageContainer $bgColor={backgroundColor}>
        <ContentContainer>
          <Title $titleColor={titleColor}>Coming Soon</Title>
          <ComingSoonContainer $borderColor={borderColor}>
            <Subtitle $subtitleColor={subtitleColor}>
              This article is not published yet. Check back soon.
            </Subtitle>
          </ComingSoonContainer>
        </ContentContainer>
      </PageContainer>
    );
  }

  return (
    <PageContainer $bgColor={backgroundColor}>
      <ContentContainer>
        {post.status && post.region && (
          <MetaRow>
            <StatusBadge $bg={statusBadgeBg} $fg={statusBadgeFg}>
              {post.status.replace(/-/g, " ")}
            </StatusBadge>
            <RegionLabel $color={regionColor}>{post.region}</RegionLabel>
          </MetaRow>
        )}
        <Title $titleColor={titleColor}>{post.title}</Title>
        <Subtitle $subtitleColor={subtitleColor}>
          {post.subtitle || `${post.tag} - ${post.date}`}
        </Subtitle>
        {post.partners.length > 0 && (
          <PartnersRow>
            {post.partners.map((partner) => (
              <PartnerChip
                key={partner}
                $bg={partnerChipBg}
                $fg={partnerChipFg}
              >
                {partner}
              </PartnerChip>
            ))}
          </PartnersRow>
        )}
        <MarkdownBody
          $contentPrimary={markdownContentPrimary}
          $contentSecondary={markdownContentSecondary}
          $contentTertiary={markdownContentTertiary}
          $contentBrand={markdownContentBrand}
          $borderTertiary={markdownBorderTertiary}
          $surfaceL1={markdownSurfaceL1}
          $surfaceL2={markdownSurfaceL2}
          $blockquoteShadow={markdownBlockquoteShadow}
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h3: ({ children, ...props }) => {
                const text = markdownPlainText(children).trim();
                let dataMdList: "grid" | "stack" | undefined;
                if (
                  text === "What you can do today" ||
                  text === "Structured case domains"
                ) {
                  dataMdList = "grid";
                } else if (text === "Resources") {
                  dataMdList = "stack";
                }
                const dataBlogCta =
                  text === "Co-build with us" ? "true" : undefined;
                return (
                  <h3
                    {...props}
                    data-md-list={dataMdList}
                    data-blog-cta={dataBlogCta}
                  >
                    {children}
                  </h3>
                );
              },
              img: ({ src, alt }) => {
                const safeSrc = src ?? "";

                if (safeSrc === citySpotlightBogotaVideo) {
                  return (
                    <BlogSpotlightVideoWithFallback
                      videoSrc={citySpotlightBogotaVideo}
                      fallbackSrc={citySpotlightBogota}
                      alt={alt}
                    />
                  );
                }

                if (isVideoSource(safeSrc)) {
                  return (
                    <video controls preload="metadata" playsInline>
                      <source src={safeSrc} />
                      Your browser does not support the video tag.
                    </video>
                  );
                }

                return (
                  <img src={safeSrc} alt={alt ?? "Blog media"} loading="lazy" />
                );
              },
              a: ({ href, children }) => {
                if (isSpotlightBlogListCtaHref(href)) {
                  return (
                    <BlogCtaLink
                      to={spotlightBlogListHref}
                      data-blog-cta-button="true"
                      $bg={ctaBg}
                      $bgHover={ctaBgHover}
                      $fg={ctaFg}
                      $focusRing={ctaFocusRing}
                    >
                      {children}
                    </BlogCtaLink>
                  );
                }
                if (isPlaceholderExploreLink(href)) {
                  return (
                    <BlogExploreLink
                      href="#"
                      $brand={markdownContentBrand}
                      onClick={(event) => {
                        event.preventDefault();
                      }}
                    >
                      {children}
                    </BlogExploreLink>
                  );
                }
                const h = href ?? "";
                return (
                  <a href={h} target="_blank" rel="noreferrer">
                    {children}
                  </a>
                );
              },
            }}
          >
            {post.content}
          </ReactMarkdown>
        </MarkdownBody>
      </ContentContainer>
    </PageContainer>
  );
};
