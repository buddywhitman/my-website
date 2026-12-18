import { Flex, Link as ChakraLink, Text, Container, HStack } from "@chakra-ui/react";
import Link from "next/link";

const Footer = () => {
  return (
    <Container maxW="container.xl" py="8">
      <Flex
        as="footer"
        width="full"
        align="center"
        justify="space-between"
        borderTop="1px solid"
        borderColor="var(--synced-border)"
        pt="8"
        flexWrap="wrap"
        gap="4"
      >
        <Flex align="baseline" gap="2">
          <ChakraLink
            href="#page-top"
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              if (window.location.hash === "#page-top") {
                window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
              }
              document.getElementById("page-top")?.focus({ preventScroll: true });
              const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
            }}
            aria-label="buddywhitman, back to top"
            _hover={{ color: "var(--accent)" }}
            fontFamily="var(--font-editorial)"
            fontStyle="italic"
            fontSize="md"
            color="var(--synced-text)"
          >
            buddywhitman
          </ChakraLink>
          <Text className="mono-label" fontSize="9px" color="var(--synced-muted)">
            © {new Date().getFullYear()}
          </Text>
        </Flex>

        <HStack as="nav" aria-label="Footer" maxW="full" flexWrap="wrap" gap="5">
          {[
            { label: "software", href: "/software", external: false },
            { label: "hardware", href: "/hardware", external: false },
            { label: "research", href: "/research", external: false },
            { label: "open-source", href: "/open-source", external: false },
            { label: "talks", href: "/talks", external: false },
            { label: "github", href: "https://github.com/buddywhitman", external: true },
          ].map(({ label, href, external }) => {
            const sharedProps = {
              className: "mono-label",
              fontSize: "9px",
              color: "var(--synced-muted)",
              _hover: { color: "var(--accent)" },
              transition: "color 200ms ease",
              textDecoration: "none",
              whiteSpace: "nowrap" as const,
            };

            if (external) {
              return (
                <ChakraLink
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...sharedProps}
                >
                  {label}
                </ChakraLink>
              );
            }

            return (
              <Link key={label} href={href} passHref legacyBehavior>
                <ChakraLink {...sharedProps}>
                  {label}
                </ChakraLink>
              </Link>
            );
          })}
        </HStack>

        <Text className="mono-label" fontSize="9px" color="var(--synced-muted)">
          Built with ♥ in <Link href="https://www.manipal.edu/mit.html" passHref legacyBehavior><ChakraLink color="var(--accent)">Manipal</ChakraLink></Link>
        </Text>
      </Flex>
    </Container>
  );
};

export default Footer;
