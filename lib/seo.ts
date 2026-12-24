import type { Metadata } from "next";
import { site } from "@/data/site";

export const shareImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Lead Softwares: We manage your IT. You handle success.",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = new URL(path, site.url);
  return {
    title,
    description,
    keywords: site.keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}
