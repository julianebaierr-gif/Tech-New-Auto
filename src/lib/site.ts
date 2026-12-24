export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.compors.com";
export const SITE_NAME = "Com Pors";
export const CONTACT_EMAIL = "williamcheeke4@gmail.com";
// Shown on every article and in schema. There are no named staff writers.
export const SITE_AUTHOR = { name: "Com Pors Team", url: `${SITE_URL}/about/` };

export function pageMeta(path: string, title: string, description: string) {
  const url = `${SITE_URL}${path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: SITE_NAME }],
    },
  };
}

// Google Analytics 4 measurement ID (G-XXXX). Empty = analytics off.
export const GA_MEASUREMENT_ID = "G-MW0WWBMF9D";
// Google AdSense publisher ID (ca-pub-XXXX). Empty = no AdSense code on the site.
export const ADSENSE_CLIENT = "ca-pub-5220591099681567";
