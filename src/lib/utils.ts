import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { SITE } from "@/lib/site"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const FOOTER_TEXT = SITE.name;

export const LOGO_URL = '/logo-high.png';

export const OPEN_GRAPH = {
  url: SITE.domain,
  title: SITE.name,
  description: SITE.tagline,
  images: [
    {
      url: LOGO_URL,
      alt: `${SITE.name} Logo`,
    },
  ],
};

export const getMetadata = (title: string) => ({
  metadataBase: new URL(SITE.domain),
  title,
  description: SITE.tagline,
  openGraph: OPEN_GRAPH,
});
