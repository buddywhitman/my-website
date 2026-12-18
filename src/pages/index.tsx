import { AmbientPrint } from "components/AmbientPrint";
import { displayDate, publicWork, workCard } from "data/public-work";
import { Box, Flex, Text, VStack, HStack, Link as ChakraLink } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { BsLinkedin, BsGithub, BsArrowUpRight, BsArrowRight } from "react-icons/bs";
import { FaOrcid } from "react-icons/fa";
import { Magnetic } from "components/motion/Magnetic";
import HeroPrint from "components/HeroPrint";

const MotionBox = motion(Box) as any;
const EASE = [0.23, 1, 0.32, 1] as const;

/* ─── MARQUEE ─────────────────────────────────── */
const MARQUEE_TEXT =
  "SOLAR RACE TELEMETRY · ESP32 BIOFEEDBACK · HOSPITAL VOICE ROUTING · MODEL SERVING · COMPUTER USE AGENTS · FPGA CONTROLLERS · EMPLOYER JOB DATA · ";

const Marquee = () => (
  <Box className="full-bleed tiedye-bg" overflow="hidden" py="3" cursor="default">
    <Box aria-hidden="true" className="marquee-track">
      {[0, 1].map((i) => (
        <Text key={i} as="span" className="mono-label" fontSize={{ base: "10px", md: "11px" }} color="#fff" whiteSpace="nowrap" px="2">
          {MARQUEE_TEXT.repeat(4)}
        </Text>
      ))}
    </Box>
  </Box>
);

/* ─── WORLD ROW (the new IA centerpiece) ──────── */
interface WorldRowProps {
  num: string;
  label: string;
  blurb: string;
  href: string;
  external?: boolean;
  last?: boolean;
}
const WorldRow = ({ num, label, blurb, href, external, last }: WorldRowProps) => {
  const [hover, setHover] = useState(false);
  const inner = (
    <Box
      py={{ base: 6, md: 8 }}
      borderBottom={last ? "none" : "1px solid"}
      borderColor="var(--synced-border)"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        paddingLeft: hover ? "20px" : "0px",
        transition: "padding-left 320ms cubic-bezier(0.23,1,0.32,1)",
      }}
    >
      <Flex align="center" justify="space-between" gap="6">
        <HStack gap={{ base: 4, md: 8 }} align="baseline" minW="0">
          <Text className="mono-label" color="var(--synced-muted)" fontSize={{ base: "10px", md: "11px" }} flexShrink={0}>
            {num}
          </Text>
          <Text
            className={hover ? "editorial tiedye-text" : "editorial"}
            fontSize={{ base: "4xl", md: "6xl", lg: "7xl" }}
            fontWeight="600"
            lineHeight="1"
            letterSpacing="-0.02em"
            color={hover ? undefined : "var(--synced-text)"}
            style={{ transition: "color 200ms ease" }}
          >
            {label}
          </Text>
        </HStack>
        <Box
          flexShrink={0}
          color={hover ? "var(--accent)" : "var(--synced-muted)"}
          style={{
            transform: hover ? "translate(6px,-6px) rotate(0deg)" : "translate(0,0)",
            transition: "transform 280ms cubic-bezier(0.23,1,0.32,1), color 200ms ease",
          }}
        >
          <BsArrowUpRight size={26} />
        </Box>
      </Flex>
      <Text
        color="var(--synced-muted)"
        fontSize={{ base: "sm", md: "md" }}
        mt={{ base: 3, md: 4 }}
        maxW="100%"
        opacity={hover ? 1 : 0.72}
        style={{ transition: "opacity 200ms ease" }}
      >
        {blurb}
      </Text>
    </Box>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block" }}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} style={{ textDecoration: "none", display: "block" }}>
      {inner}
    </Link>
  );
};

/* ─── STAT ────────────────────────────────────── */
/* ─── WORK CARD ───────────────────────────────── */
const WorkCard = ({ name, kicker, description, tags, link, index, wide = false }: {
  name: string; kicker: string; description: string; tags: string[]; link?: string; index: number; wide?: boolean;
}) => (
  <MotionBox
    initial={{ opacity: 0, y: 32 }} data-reveal="" whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, ease: EASE, delay: index * 0.07 }}
    className="lift-card"
    position="relative" p={{ base: 7, md: 9 }} borderRadius="2xl" border="1px solid"
    borderColor="var(--synced-border)" bg="var(--synced-surface)"
    gridColumn={wide ? { base: "span 1", md: "span 2" } : "span 1"} overflow="hidden"
    style={{ backdropFilter: "blur(10px)" }}
    _hover={{ borderColor: "var(--accent)" }}
  >
    {link && (
      <Box position="absolute" top="6" right="6" zIndex="1" color="var(--synced-muted)">
        <a href={link} aria-label={`View ${name}`} target="_blank" rel="noopener noreferrer"><BsArrowUpRight size={16} /></a>
      </Box>
    )}
    <Text className="mono-label" color="var(--accent)" mb="3" fontSize="9px">{kicker}</Text>
    <Text as="h3" className="editorial" fontSize={{ base: "2xl", md: "3xl" }} fontWeight="600" color="var(--synced-text)" lineHeight="1.15" mb="4">
      {name}
    </Text>
    <Text fontSize="sm" color="var(--synced-muted)" lineHeight="relaxed" mb="6" w="full">{description}</Text>
    <Flex gap="2" flexWrap="wrap">
      {tags.map((t) => (
        <Text key={t} className="mono-label" fontSize="9px" px="2.5" py="1" border="1px solid" borderColor="var(--synced-border)" borderRadius="full" color="var(--synced-muted)">
          {t}
        </Text>
      ))}
    </Flex>
  </MotionBox>
);

/* ─── PAGE ────────────────────────────────────── */
const Home = () => {

  return (
    <Box position="relative">


      {/* ── HERO ─────────────────────────── */}
      <MotionBox
        className="home-hero" minH={{ base: "90vh", md: "94vh" }} display="flex" flexDirection="column" justifyContent="flex-end"
        pb={{ base: 12, md: 16 }} position="relative">
        <HeroPrint />
        <Box position="relative" zIndex="1">
          <Box mb={{ base: 5, md: 8 }} className="hero-line" style={{ animationDelay: "0s" }}>
            <Text className="mono-label" color="var(--synced-muted)" fontSize="10px">PULKIT KUMAR · PORTFOLIO 2026</Text>
          </Box>

          <Box as="h1">
            <Text as="span" display="block" className="editorial hero-line" fontSize={{ base: "15vw", md: "11vw", lg: "9.5vw" }} fontWeight="600"
              lineHeight={{ base: "0.92", md: "0.88" }} color="var(--synced-text)" letterSpacing="-0.02em" style={{ animationDelay: "0.1s" }}>
              what makes{" "}
            </Text>
            <Text as="span" className="editorial hero-line" fontSize={{ base: "15vw", md: "11vw", lg: "9.5vw" }} fontWeight="600"
              lineHeight={{ base: "0.92", md: "0.88" }} letterSpacing="-0.02em" display="block" style={{ animationDelay: "0.22s" }}>
              <Text as="span" color="var(--synced-text)">us </Text>
              <Text as="span" className="tiedye-text editorial">human?</Text>
            </Text>
          </Box>

          <Box className="hero-line" mt={{ base: 8, md: 10 }} mb={{ base: 6, md: 8 }} h="1px" bg="var(--synced-border)" style={{ animationDelay: "0.5s" }} />

          <Flex direction={{ base: "column", md: "row" }} align={{ base: "flex-start", md: "flex-end" }} justify="space-between"
            gap="6" className="hero-line" style={{ animationDelay: "0.6s" }}>
            <Box maxW={{ base: "560px", lg: "760px" }}>
              <Text fontSize={{ base: "sm", md: "md" }} color="var(--synced-muted)" lineHeight="relaxed">
                I’m Pulkit Kumar, and I lead engineering at{" "}
                <ChakraLink href="https://guaqai.me" color="var(--accent)" fontWeight="600">Guaq AI</ChakraLink>. I’m pursuing AI research as a senior undergraduate at MIT Manipal. I’ve built hospital voice systems at Fettle, worked on electronics for SolarMobil’s race car, and co-authored two papers on biofeedback. I also make music as{" "}
                <a href="https://2wenzy.vercel.app" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "none" }}>2wenzy</a> and
                write at <a href="https://desihippe.vercel.app" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "none" }}>desihippe</a>.
              </Text>
            </Box>
            <HStack gap="5" flexShrink={0} pb="1">
              {[
                { icon: BsLinkedin, label: "LinkedIn", url: "https://www.linkedin.com/in/buddywhitman" },
                { icon: BsGithub, label: "GitHub", url: "https://github.com/buddywhitman" },
                { icon: FaOrcid, label: "ORCID", url: "https://orcid.org/0000-0003-4078-1780" },
              ].map(({ icon: Icon, url, label }, i) => (
                <Magnetic key={i}>
                  <ChakraLink href={url} aria-label={label} target="_blank" color="var(--synced-muted)" _hover={{ color: "var(--accent)" }} transition="color 200ms ease">
                    <Icon size={20} />
                  </ChakraLink>
                </Magnetic>
              ))}
            </HStack>
          </Flex>
        </Box>
      </MotionBox>

      {/* ── MARQUEE ──────────────────────── */}
      <Marquee />

        {/* ── INDEX OF PRACTICES ───────────── */}
      <Box py={{ base: 20, md: 28 }}>
        <MotionBox initial={{ opacity: 0, y: 20 }} data-reveal="" whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }} mb={{ base: 8, md: 12 }}>
          <Flex align="baseline" justify="space-between" flexWrap="wrap" gap="3">
            <Text as="h2" className="mono-label" color="var(--synced-muted)" fontSize="10px">PROJECTS, PAPERS & TALKS</Text>

          </Flex>
        </MotionBox>

        <Box>
          <WorldRow num="01" label="Software" href="/software"
            blurb="Systems serving 260K+ monthly active users, hospital voice infrastructure, job-search pipelines and model serving." />
          <WorldRow num="02" label="Hardware" href="/hardware"
            blurb="Race car electronics, physiological sensing, FPGA controllers, and firmware you can inspect." />
          <WorldRow num="03" label="Research" href="/research"
            blurb="Two published biofeedback papers, three patent filings, and research on solar racing and causal estimation." />
          <WorldRow num="04" label="Open Source" href="/open-source"
            blurb="Scheduler patches, published packages, and hardware code." />
          <WorldRow num="05" label="Talks" href="/talks" last
            blurb="Open-source hardware slides and campus workshops." />
        </Box>
      </Box>

      {/* ── MANIFESTO + STATS ────────────── */}
      <Box py={{ base: 16, md: 24 }} position="relative" overflow="hidden">
        <Box position="absolute" inset="0" zIndex="0" pointerEvents="none"
          bg="radial-gradient(ellipse at 15% 50%, color-mix(in srgb, var(--c-violet) 14%, transparent) 0%, transparent 55%), radial-gradient(ellipse at 85% 50%, color-mix(in srgb, var(--c-coral) 12%, transparent) 0%, transparent 60%)"
        />
        <Flex direction={{ base: "column", lg: "row" }} gap={{ base: 12, lg: 20 }} align={{ base: "flex-start", lg: "center" }} position="relative" zIndex="1">
          <Box flex="1.4">
            <MotionBox initial={{ opacity: 0, y: 24 }} data-reveal="" whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: EASE }}>
              <Text as="h2" className="mono-label" color="var(--accent)" mb="5" fontSize="10px">ENGINEERING &amp; RESEARCH</Text>
              <Text className="editorial" fontSize={{ base: "2xl", md: "3xl", lg: "3.5xl" }} fontWeight="500" color="var(--synced-text)" lineHeight="1.3" letterSpacing="-0.01em">
                At Fettle, I timed how long callers waited for the first reply. At SolarMobil, I used race telemetry to estimate drag. In the biofeedback lab, we checked what an ESP32 could measure against reference instruments.{" "}
                <Link className="tiedye-text" href="/work" style={{ textDecoration: "none" }}>Read the code, papers and measurements.</Link>
              </Text>
            </MotionBox>
          </Box>
        </Flex>
      </Box>

      <AmbientPrint form="tide" />
      {/* ── SELECTED WORK ────────────────── */}
      <Box py={{ base: 16, md: 20 }}>
        <MotionBox initial={{ opacity: 0, y: 20 }} data-reveal="" whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }} mb={{ base: 10, md: 14 }}>
          <Flex align="baseline" justify="space-between" flexWrap="wrap" gap="4">
            <Box>
              <Text className="mono-label" color="var(--synced-muted)" mb="3" fontSize="10px">SELECTED WORK</Text>
              <Text as="h2" className="editorial" fontSize={{ base: "4xl", md: "5xl" }} fontWeight="600" color="var(--synced-text)" letterSpacing="-0.02em" lineHeight="1">
                Selected projects
              </Text>
            </Box>
            <HStack gap="2" flexWrap="wrap">
              <Link href="/resume" className="mono-label press-btn" style={{ fontSize: "10px", color: "var(--accent)", padding: "10px 0", marginRight: 8 }}>
                RÉSUMÉ <BsArrowUpRight style={{ display: "inline" }} />
              </Link>
              <Link href="/software" className="mono-label press-btn" style={{ fontSize: "10px", color: "var(--synced-muted)", border: "1px solid var(--synced-border)", padding: "10px 16px", borderRadius: "6px", textDecoration: "none", transition: "all 200ms ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--accent)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--synced-muted)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--synced-border)"; }}>
                SOFTWARE →
              </Link>
              <Link href="/hardware" className="mono-label press-btn" style={{ fontSize: "10px", color: "var(--synced-muted)", border: "1px solid var(--synced-border)", padding: "10px 16px", borderRadius: "6px", textDecoration: "none", transition: "all 200ms ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--accent)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--synced-muted)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--synced-border)"; }}>
                HARDWARE →
              </Link>
              <Link href="/research" className="mono-label press-btn" style={{ fontSize: "10px", color: "var(--synced-muted)", border: "1px solid var(--synced-border)", padding: "10px 16px", borderRadius: "6px", textDecoration: "none", transition: "all 200ms ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--accent)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--synced-muted)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--synced-border)"; }}>
                RESEARCH →
              </Link>
            </HStack>
          </Flex>
        </MotionBox>

        <Box display="grid" gridTemplateColumns={{ base: "1fr", md: "1fr 1fr" }} gap="4">
          {publicWork.filter(({ id }) => ["employed", "heliark", "fettle-voice", "teachafy-ocr", "coreel"].includes(id)).map((entry, index) => (
            <WorkCard key={entry.id} index={index} wide={index === 0} {...workCard(entry)} />
          ))}
        </Box>
      </Box>

      {/* ── RECOGNITION ──────────────────── */}
      <Box py={{ base: 12, md: 16 }}>
        <Box p={{ base: 8, md: 10 }} border="1px solid" borderColor="var(--synced-border)" borderRadius="2xl" bg="var(--synced-surface)" style={{ backdropFilter: "blur(10px)" }} position="relative" overflow="hidden">
          <Box position="absolute" bottom="-40%" left="-10%" w="300px" h="300px" bg="radial-gradient(circle, var(--c-teal) 0%, transparent 70%)" opacity="0.08" filter="blur(50px)" pointerEvents="none" />
          <Text as="h2" className="mono-label" color="var(--accent)" mb="6" fontSize="10px">PAPERS, FILINGS & AWARDS</Text>
          <VStack align="stretch" gap="0" position="relative" zIndex="1">
            {publicWork.filter((entry) => entry.publication || entry.id === "solar-control" || entry.kind === "patent" || entry.kind === "recognition").map((pub, i, arr) => (
              <MotionBox key={pub.id} initial={{ opacity: 0, x: -16 }} data-reveal="" whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
                py="6" borderBottom={i < arr.length - 1 ? "1px solid" : "none"} borderColor="var(--synced-border)">
                <Flex justify="space-between" align="flex-start" gap="6" flexWrap="wrap">
                  <Box flex="1">
                    <Text className="mono-label" color="var(--synced-muted)" mb="2" fontSize="9px">{pub.context} · <time dateTime={pub.date}>{displayDate(pub.date)}</time></Text>
                    <Text className="editorial" fontSize={{ base: "lg", md: "xl" }} color="var(--synced-text)" lineHeight="1.3">{pub.title}</Text>
                  </Box>
                  {pub.sources[0] && (
                    <a href={pub.sources[0].url} aria-label={pub.sources[0].label}>
                      <BsArrowUpRight size={16} style={{ color: "var(--accent)", marginTop: "4px" }} />
                    </a>
                  )}
                </Flex>
              </MotionBox>
            ))}
          </VStack>
        </Box>
      </Box>

      {/* ── CTA ──────────────────────────── */}
      <MotionBox initial={{ opacity: 0, y: 32 }} data-reveal="" whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }} py={{ base: 16, md: 20 }} mb={{ base: 8, md: 12 }}>
        <Box className="full-bleed tiedye-bg" position="relative" overflow="hidden">
          <Box position="absolute" inset="0" bg="rgba(0,0,0,0.12)" pointerEvents="none" />
          <Flex direction={{ base: "column", md: "row" }} align="center" justify="space-between" gap="8" maxW="1280px" mx="auto" px={{ base: 8, md: 20 }} py={{ base: 14, md: 20 }} position="relative" zIndex="1">
            <Box>
              <Text className="mono-label" fontSize="10px" color="#fff" opacity={0.75} mb="3">OPEN TO WORK</Text>
              <Text as="h2" className="editorial" fontSize={{ base: "4xl", md: "5xl", lg: "6xl" }} fontWeight="600" color="#fff" lineHeight="1.05" letterSpacing="-0.02em">
                Let’s talk about<br />the work.
              </Text>
              <Text mt="4" fontSize="sm" color="#fff" opacity={0.85} maxW="440px" lineHeight="relaxed">
                I graduate in July 2027. I’d love to hear from teams building AI products in India or remotely, and from labs studying how people steer computer use agents.
              </Text>
            </Box>
            <Link href="/contact" className="press-btn"
              style={{ fontFamily: "'Space Grotesk','Inter',sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "0.8rem", textDecoration: "none", display: "flex", alignItems: "center", gap: "8px", padding: "12px 20px", border: "1.5px solid #fff", borderRadius: "6px", color: "#fff", transition: "all 200ms ease" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#fff"; (e.currentTarget as HTMLElement).style.color = "var(--void)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}>
              Start a conversation <BsArrowRight />
            </Link>
          </Flex>
        </Box>
      </MotionBox>
    </Box>
  );
};

export default Home;
