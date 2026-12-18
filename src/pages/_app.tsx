 
import { ChakraProvider } from "@chakra-ui/react";
import { EmotionCache } from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { AppProps } from "next/app";
import { EB_Garamond, Inter, Space_Grotesk } from "next/font/google";
import Head from "next/head";
import Script from "next/script";
import SiteMetadata from "components/SiteMetadata";

import Layout from "components/layout";
import createEmotionCache from "styles/createEmotionCache";
import customTheme from "styles/customTheme";
import { ColorModeProvider } from "components/ui/color-mode";
import { Box } from "@chakra-ui/react";
import { useRouter } from "next/router";
import "styles/globals.css";
import "styles/evidence.css";

const clientSideEmotionCache = createEmotionCache();
const editorial = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"] });
const body = Inter({ subsets: ["latin"] });
const label = Space_Grotesk({ subsets: ["latin"] });

interface MyAppProps extends AppProps {
  emotionCache?: EmotionCache;
}

const MyApp = ({
  Component,
  pageProps,
  emotionCache = clientSideEmotionCache,
}: MyAppProps) => {
  const router = useRouter();
  const isResume = router.pathname === "/resume";

  return (
    <CacheProvider value={emotionCache}>
      <Script id="portfolio-analytics" strategy="afterInteractive">{`
        if (location.hostname === "buddywhitman.tech") {
          window.dataLayer = window.dataLayer || [];
          window.gtag = window.gtag || function(){window.dataLayer.push(arguments)};
          window.gtag("js", new Date());
          window.dataLayer.push({"gtm.start": Date.now(), event: "gtm.js"});

          window.clarity = window.clarity || function(){
            (window.clarity.q = window.clarity.q || []).push(arguments);
          };
          for (const src of [
            "https://www.googletagmanager.com/gtm.js?id=GTM-5WS2MMNB",
            "https://www.clarity.ms/tag/zuymkjg1cj"
          ]) {
            const tag = document.createElement("script");
            tag.async = true;
            tag.src = src;
            document.head.appendChild(tag);
          }
        }
      `}</Script>
      <ChakraProvider value={customTheme}>
        <ColorModeProvider>
          <style jsx global>{`
            :root {
              --font-editorial: ${editorial.style.fontFamily}, Georgia, serif;
              --font-body: ${body.style.fontFamily}, sans-serif;
              --font-label: ${label.style.fontFamily}, var(--font-body);
            }
          `}</style>
          <Head>
            <meta
              name="viewport"
              content="minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, viewport-fit=cover"
            />
          </Head>
          <SiteMetadata route={router.pathname} frontmatter={pageProps.frontmatter} slug={pageProps.slug}
            guide={pageProps.guide} directory={pageProps.directory} />
          {!isResume && <Box className="aurora-bg" aria-hidden />}
          <Box className={!isResume ? "dynamic-theme-wrapper" : ""} position="relative" zIndex="1">
            <Layout>
              <Component {...pageProps} />
            </Layout>
          </Box>
        </ColorModeProvider>
      </ChakraProvider>
    </CacheProvider>
  );
};

export default MyApp;
