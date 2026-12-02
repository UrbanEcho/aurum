import styled from "styled-components";
import { Link } from "react-router-dom";

export const PageContainer = styled.div<{ $bgColor: string }>`
  background-color: ${({ $bgColor }) => $bgColor};
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: ${({ theme }) => theme.spacing["48"]};
  padding-bottom: ${({ theme }) => theme.spacing["64"]};
  box-sizing: border-box;
`;

export const ContentContainer = styled.article`
  width: 100%;
  max-width: 880px;
  margin-left: auto;
  margin-right: auto;
  box-sizing: border-box;
`;

export const Title = styled.h1<{ $titleColor: string }>`
  font-size: ${({ theme }) => theme.typography.heading["48/bold"].fontSize};
  font-weight: ${({ theme }) => theme.typography.heading["48/bold"].fontWeight};
  font-family: ${({ theme }) => theme.typography.heading["48/bold"].fontFamily};
  margin-bottom: ${({ theme }) => theme.spacing["08"]};
  color: ${({ $titleColor }) => $titleColor};
`;

export const Subtitle = styled.p<{ $subtitleColor: string }>`
  font-size: ${({ theme }) => theme.typography.paragraph["16/400"].fontSize};
  font-weight: ${({ theme }) =>
    theme.typography.paragraph["16/400"].fontWeight};
  font-family: ${({ theme }) =>
    theme.typography.paragraph["16/400"].fontFamily};
  margin-bottom: ${({ theme }) => theme.spacing["24"]};
  color: ${({ $subtitleColor }) => $subtitleColor};
`;

export const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["12"]};
  margin-bottom: ${({ theme }) => theme.spacing["16"]};
`;

export const StatusBadge = styled.span<{ $bg: string; $fg: string }>`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  text-transform: capitalize;
  background: ${({ $bg }) => $bg};
  color: ${({ $fg }) => $fg};
`;

export const RegionLabel = styled.span<{ $color: string }>`
  font-size: 13px;
  font-weight: 600;
  color: ${({ $color }) => $color};
`;

export const PartnersRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing["08"]};
  margin-bottom: ${({ theme }) => theme.spacing["24"]};
`;

export const PartnerChip = styled.span<{ $bg: string; $fg: string }>`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  background: ${({ $bg }) => $bg};
  color: ${({ $fg }) => $fg};
`;

export const ComingSoonContainer = styled.div<{ $borderColor: string }>`
  border: 1px dashed ${({ $borderColor }) => $borderColor};
  border-radius: 12px;
  padding: ${({ theme }) => theme.spacing["24"]};
`;

export const BlogCtaLink = styled(Link)<{
  $bg: string;
  $bgHover: string;
  $fg: string;
  $focusRing: string;
}>`
  && {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: ${({ theme }) => theme.spacing["16"]}
      ${({ theme }) => theme.spacing["24"]};
    border-radius: 0;
    font-weight: 600;
    font-size: 16px;
    text-decoration: none;
    background: ${({ $bg }) => $bg};
    color: ${({ $fg }) => $fg};
    box-sizing: border-box;
    transition: background-color 0.2s ease;
  }

  &:hover {
    background: ${({ $bgHover }) => $bgHover};
    opacity: 1;
  }

  &:focus-visible {
    outline: 2px solid ${({ $focusRing }) => $focusRing};
    outline-offset: 2px;
  }
`;

export const BlogExploreLink = styled.a<{ $brand: string; $inline?: boolean }>`
  && {
    display: inline-flex;
    align-items: center;
    gap: 0.35em;
    margin-top: ${({ theme, $inline }) => ($inline ? 0 : theme.spacing["04"])};
    color: ${({ $brand }) => $brand};
    font-weight: 500;
    font-size: ${({ theme }) => theme.typography.paragraph["16/400"].fontSize};
    text-decoration: none;
  }

  &::after {
    content: "→";
    color: inherit;
    font-weight: 500;
    line-height: 1;
  }

  &:hover {
    text-decoration: none;
    opacity: 0.88;
  }
`;

export interface MarkdownBodyColors {
  readonly $contentPrimary: string;
  readonly $contentSecondary: string;
  readonly $contentTertiary: string;
  readonly $contentBrand: string;
  readonly $borderTertiary: string;
  readonly $surfaceL1: string;
  readonly $surfaceL2: string;
  readonly $blockquoteShadow: string;
}

export const MarkdownBody = styled.div<MarkdownBodyColors>`
  line-height: 1.8;
  display: grid;
  gap: ${({ theme }) => theme.spacing["16"]};

  p,
  li {
    ${({ theme }) => theme.typography.paragraph["16/400"]}
  }

  a:not([data-blog-cta-button]) {
    color: ${({ $contentBrand }) => $contentBrand};
    text-decoration: none;
    font-weight: 500;
  }

  blockquote {
    margin: ${({ theme }) => theme.spacing["20"]} 0;
    padding: ${({ theme }) => theme.spacing["20"]}
      ${({ theme }) => theme.spacing["20"]}
      ${({ theme }) => theme.spacing["20"]}
      ${({ theme }) => theme.spacing["24"]};
    border: 1px solid ${({ $borderTertiary }) => $borderTertiary};
    border-left: 4px solid ${({ $contentBrand }) => $contentBrand};
    background: ${({ $surfaceL2 }) => $surfaceL2};
    border-radius: 8px;
    box-shadow: ${({ $blockquoteShadow }) => $blockquoteShadow};
  }

  blockquote p {
    margin: 0;
  }

  blockquote p + p {
    margin-top: ${({ theme }) => theme.spacing["12"]};
  }

  blockquote :where(p:first-of-type strong) {
    display: block;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    line-height: 1.35;
    text-transform: uppercase;
    color: ${({ $contentTertiary }) => $contentTertiary};
  }

  blockquote :where(p:not(:first-of-type)) {
    color: ${({ $contentSecondary }) => $contentSecondary};
    line-height: 1.65;
  }

  blockquote :where(p:not(:first-of-type) a) {
    color: ${({ $contentBrand }) => $contentBrand};
  }

  a:not([data-blog-cta-button]):hover {
    text-decoration: none;
    opacity: 0.88;
  }

  ol {
    list-style: none;
    counter-reset: blogOl;
    margin: ${({ theme }) => theme.spacing["08"]} 0;
    padding: 0;
  }

  ol > li {
    counter-increment: blogOl;
    position: relative;
    padding-left: ${({ theme }) => theme.spacing["40"]};
    margin-bottom: ${({ theme }) => theme.spacing["16"]};
    color: ${({ $contentSecondary }) => $contentSecondary};
  }

  ol > li:last-child {
    margin-bottom: 0;
  }

  ol > li::before {
    content: counter(blogOl);
    position: absolute;
    left: 0;
    top: 0.12em;
    width: 1.75rem;
    height: 1.75rem;
    border-radius: 50%;
    background: ${({ $surfaceL1 }) => $surfaceL1};
    color: ${({ $contentPrimary }) => $contentPrimary};
    border: 1px solid ${({ $borderTertiary }) => $borderTertiary};
    font-size: 12px;
    font-weight: 600;
    line-height: 1.75rem;
    text-align: center;
    box-sizing: border-box;
  }

  ol > li > p {
    margin: 0;
  }

  ol > li strong {
    color: ${({ $contentPrimary }) => $contentPrimary};
    font-weight: 700;
  }

  ul {
    margin: ${({ theme }) => theme.spacing["08"]} 0;
    padding-left: ${({ theme }) => theme.spacing["24"]};
    list-style: disc;
    list-style-position: outside;
  }

  ul > :where(li) {
    margin-bottom: ${({ theme }) => theme.spacing["10"]};
    color: ${({ $contentPrimary }) => $contentPrimary};
  }

  ul > li:last-child {
    margin-bottom: 0;
  }

  ul > li::marker {
    color: ${({ $contentTertiary }) => $contentTertiary};
  }

  h2,
  h3 {
    margin-top: ${({ theme }) => theme.spacing["12"]};
    color: ${({ $contentPrimary }) => $contentPrimary};
  }

  h3[data-md-list="grid"] {
    font-weight: 700;
  }

  img,
  video {
    width: 100%;
    border-radius: 12px;
  }

  h3[data-blog-cta="true"] {
    text-align: center;
    ${({ theme }) => theme.typography.heading["24/bold"]}
    margin-bottom: ${({ theme }) => theme.spacing["12"]};
  }

  h3[data-blog-cta="true"] + p {
    text-align: center;
    max-width: 520px;
    margin-left: auto;
    margin-right: auto;
    color: ${({ $contentTertiary }) => $contentTertiary};
  }

  h3[data-blog-cta="true"] + p + p {
    text-align: center;
    margin-top: ${({ theme }) => theme.spacing["16"]};
  }

  h3[data-md-list="grid"] + ul {
    margin: 0;
    margin-top: ${({ theme }) => theme.spacing["12"]};
    padding: ${({ theme }) => theme.spacing["04"]}
      ${({ theme }) => theme.spacing["08"]} 0;
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${({ theme }) => theme.spacing["16"]}
      ${({ theme }) => theme.spacing["24"]};
  }

  h3[data-md-list="grid"] + ul > li {
    margin: 0;
    padding-left: 0;
    line-height: 1.45;
    color: inherit;
  }

  h3[data-md-list="grid"] + ul > li::marker {
    color: transparent;
  }

  h3[data-md-list="grid"] + ul > li > p {
    margin: 0;
    color: ${({ $contentTertiary }) => $contentTertiary};
    font-weight: 400;
  }

  h3[data-md-list="grid"] + ul > li strong {
    display: block;
    margin-bottom: ${({ theme }) => theme.spacing["06"]};
    line-height: 1.25;
    color: ${({ $contentPrimary }) => $contentPrimary};
    font-weight: 700;
  }

  h3[data-md-list="stack"] + ul {
    display: block;
    margin: 0;
    margin-top: ${({ theme }) => theme.spacing["08"]};
    padding: 0;
    padding-left: ${({ theme }) => theme.spacing["20"]};
    list-style: disc;
  }

  h3[data-md-list="stack"] + ul > li {
    margin: 0 0 ${({ theme }) => theme.spacing["10"]} 0;
    display: list-item;
    line-height: 1.5;
  }

  h3[data-md-list="stack"] + ul > li:last-child {
    margin-bottom: 0;
  }

  p:has(> a[data-blog-cta-button]:only-child) {
    text-align: center;
  }

  p:has(> img:only-child) + p:has(> em:only-child),
  p:has(> video:only-child) + p:has(> em:only-child) {
    margin-top: ${({ theme }) => theme.spacing["04"]};
    margin-bottom: 0;
    font-size: 14px;
    line-height: 1.45;
    font-style: italic;
    text-align: center;
    color: ${({ $contentTertiary }) => $contentTertiary};
  }

  p:has(> img:only-child) + p:has(> em:only-child) em,
  p:has(> video:only-child) + p:has(> em:only-child) em {
    font-style: italic;
    font-weight: 400;
  }

  @media (width <= 768px) {
    h3[data-md-list="grid"] + ul {
      grid-template-columns: 1fr;
    }
  }
`;
