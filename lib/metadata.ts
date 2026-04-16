import type { Metadata } from "next";

export function buildMeta(
  title: string,
  description: string,
  path: string
): Metadata {
  const url = `https://suninfocom.ca${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Sun Infocom`,
      description,
      url,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
  };
}
