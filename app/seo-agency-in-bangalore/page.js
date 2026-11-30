
import SEOAgencyBangalore from "./client";

export const metadata = {
  title: "Best SEO Agency in Bangalore for Business Growth | Digital Solution 360",
  description:
    "Looking for the best SEO agency in Bangalore? Digital Solution 360 offers SEO, local SEO, technical SEO and content optimization to improve online visibility.",
  alternates: {
    canonical: "https://www.digitalsolution360.com/seo-agency-in-bangalore",
  },
  openGraph: {
    title: "Best SEO Agency in Bangalore for Business Growth | Digital Solution 360",
    description:
      "Looking for the best SEO agency in Bangalore? Digital Solution 360 offers SEO, local SEO, technical SEO and content optimization to improve online visibility.",
    url: "https://www.digitalsolution360.com/seo-agency-in-bangalore",
    siteName: "Digital Solution 360",
    type: "website",
    images: [
      {
        url: "https://www.digitalsolution360.com/images/seo-agency-bangalore-og.webp",
        width: 1200,
        height: 630,
        alt: "Best SEO Agency in Bangalore - Digital Solution 360",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best SEO Agency in Bangalore | Digital Solution 360",
    description:
      "SEO, local SEO,  technical SEO and content optimization services in Bangalore.",
    images: [
      "https://www.digitalsolution360.com/images/seo-agency-bangalore-og.webp",
    ],
  },
};

export default function Page() {
  return <SEOAgencyBangalore />;
}
