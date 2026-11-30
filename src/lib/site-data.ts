import raw from "@/data/pages.json";

export type SitePage = {
  path: string;
  slug: string;
  title: string;
  type: "home" | "article" | "product" | "listing" | "page";
  navigation?: { label: string; href: string }[];
  sections?: { key: string; title: string; text: string[]; images: string[]; video?: string | null; links: { title: string; href: string; image?: string | null }[] }[];
  breadcrumbs?: { label: string; href: string }[];
  body?: string | null;
  blocks?: string[];
  images?: string[];
  cards?: { title: string; href: string; image: string | null; text: string }[];
  product?: { image?: string | null; price?: string; description?: string };
};

export const pages = raw as SitePage[];
