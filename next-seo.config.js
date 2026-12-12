/** @type {import('next-seo').DefaultSeoProps} */
const defaultSEOConfig = {
  title: "Pulkit Kumar | Applied AI, Embedded Systems and HCI",
  titleTemplate: "%s | Pulkit Kumar",
  defaultTitle: "Pulkit Kumar",
  description: "Engineering notes and research by Pulkit Kumar on hospital voice systems, solar race telemetry and biofeedback.",
  canonical: "https://buddywhitman.tech",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://buddywhitman.tech",
    title: "Pulkit Kumar | Applied AI, Embedded Systems and HCI",
    description: "Engineering notes and research by Pulkit Kumar on hospital voice systems, solar race telemetry and biofeedback.",
    images: [
      {
        url: "https://buddywhitman.tech/hero_2026.webp",
        width: 1600,
        height: 900,
        alt: "Pulkit Kumar portfolio",
      },
    ],
    site_name: "Pulkit Kumar Portfolio",
  },
  twitter: {
    handle: "@desihippe",
    site: "@desihippe",
    cardType: "summary_large_image",
  },
};

export default defaultSEOConfig;
