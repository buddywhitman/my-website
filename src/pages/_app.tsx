 
import { ChakraProvider } from "@chakra-ui/react";
import { EmotionCache } from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { AppProps } from "next/app";
import Head from "next/head";
import "@fontsource/raleway/latin.css";
import "@fontsource/montserrat/latin.css";
import "@fontsource/playfair-display/latin.css";

import { SiteMetadata } from "components/SiteMetadata";
import Layout from "components/layout";
import createEmotionCache from "styles/createEmotionCache";
import customTheme from "styles/customTheme";
import { ColorModeProvider } from "components/ui/color-mode";
import { Box } from "@chakra-ui/react";
import { useRouter } from "next/router";
import "styles/globals.css";
import "styles/evidence.css";

const clientSideEmotionCache = createEmotionCache();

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
      <ChakraProvider value={customTheme}>
        <ColorModeProvider>
          <Head>
            <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
          </Head>
          <SiteMetadata pathname={router.pathname} slug={pageProps.slug} post={pageProps.frontmatter} />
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
