import { GalaxyPrint } from "components/GalaxyPrint";
import { AmbientPrint } from "components/AmbientPrint";
import { experience } from "data/profile";
import { archives, displayDate, publicWork } from "data/public-work";
import { Box, Heading, Text, Flex, Link, HStack, Badge } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import MotionBox from "components/motion/Box";
import { Education } from "components/ProfileTimeline";
import { WorkList } from "components/WorkArchive";

export default function About() {
  return <Box pb={20} overflowX="clip">
    <header className="print-hero about-print">
      <GalaxyPrint />
      <div className="about-intro">
        <h1 className="editorial">How I got <i className="tiedye-text">here.</i></h1>
        <p>I started with HTML in fifth grade and kept following the pieces I couldn’t explain. That led me from websites to FPGA controllers and real-time firmware. I’m studying electrical and electronics engineering at MIT Manipal and co-founded{" "}
                <Link href="https://guaqai.me" color="var(--accent)">Guaq AI</Link>, where I built Employed and worked on model serving and data infrastructure.</p>
      </div>
    </header>
    <section className="about-film" aria-labelledby="solar-story">
      <figure className="film-wide">
        <Image src="/about/campus.webp" width={1560} height={1040} sizes="(max-width: 1200px) 100vw, 1200px" alt="A low solar race car in profile outside Manipal Institute of Technology" />
        <figcaption>SolarMobil Manipal · Team archive</figcaption>
      </figure>
      <div className="film-sequence">
        <div>
          <h2 id="solar-story">From the driver’s seat</h2>
          <p>From the pavement, you can see the whole car in a glance. The driver gets a different view. Part of my job at SolarMobil was writing the firmware for the display inside the cockpit.</p>
        </div>
        <figure><Image src="/about/bench.webp" width={1280} height={960} sizes="(max-width: 700px) 92vw, 500px" alt="Laptop, circuit boards and loose displays laid out on the electronics bench" /><figcaption>The display, before it went into the car.</figcaption></figure>

      </div>
      <div className="film-cut">
        <Image src="/about/bodywork.webp" width={1024} height={768} sizes="(max-width: 700px) 90vw, 480px" alt="Black and white close-up of the cockpit and Zenith lettering" />
        <p>The other view was the one we got after a run. I used telemetry to estimate drag and rolling resistance. At Fettle, the trace I cared about was the gap between a caller finishing a sentence and hearing a reply. In the biofeedback lab, it was a sensor trace beside a reference instrument. <NextLink href="/work">See the measurements.</NextLink></p>
      </div>
      <div className="film-coda">
        <Image src="/about/portrait.webp" width={592} height={469} sizes="(max-width: 700px) 80vw, 400px" alt="Pulkit standing in front of a whiteboard" />
        <div>
          <h2>After hours</h2>
          <p>I release music as <a href="https://2wenzy.vercel.app">2wenzy</a> and write as <a href="https://desihippe.vercel.app">desihippe</a>.</p>
        </div>
      </div>
    </section>
    <AmbientPrint form="ember" />
      <div className="about-studies evidence-page"><Education /><section className="evidence-section"><h2>Recognition</h2><WorkList entries={publicWork.filter(entry => entry.kind === "recognition")} /></section></div>
      {/* Comprehensive Career Timeline */}
      <Box px={{ base: 6, md: 10, lg: 20 }} mt={40} position="relative">
        <Heading as="h3" fontSize={{ base: "5xl", md: "7xl" }} mb={24} fontWeight="600" letterSpacing="-0.02em" fontFamily="'EB Garamond', serif" fontStyle="italic" textAlign="center" color="var(--synced-text)">
          The journey so far
        </Heading>
        
        <Box position="relative" maxW="5xl" mx="auto">
          {/* Central Line */}
          <Box 
            position="absolute" 
            left={{ base: "20px", md: "50%" }}
            top="0"
            bottom="0"
            width="2px"
            transform={{ base: "none", md: "translateX(-50%)" }}
            bgGradient="to-b"
            gradientFrom="brand.500"
            gradientTo="purple.500"
            opacity="0.3"
            borderRadius="full"
          />

          {experience.map((role, index) => {
            const isEven = index % 2 === 0;
            return (
              <Flex 
                key={role.org}
                direction={{ base: "column", md: "row" }}
                justifyContent={{ base: "flex-start", md: isEven ? "flex-end" : "flex-start" }}
                alignItems="center"
                position="relative"
                w="full"
                mb={16}
                _last={{ mb: 0 }}
              >
                {/* Timeline Dot */}
                <Box 
                  position="absolute"
                  left={{ base: "20px", md: "50%" }}
                  transform={{ base: "translateX(-4px)", md: "translateX(-50%)" }}
                  w="10px"
                  h="10px"
                  bg="brand.400"
                  borderRadius="full"
                  zIndex={2}
                  boxShadow="0 0 10px var(--chakra-colors-brand-500)"
                />

                <MotionBox
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0, rotate: isEven ? 2 : -2 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                  w={{ base: "calc(100% - 50px)", md: "45%" }}
                  ml={{ base: "50px", md: isEven ? "55%" : 0 }}
                  mr={{ base: 0, md: isEven ? 0 : "55%" }}
                  p={8}
                  bg="var(--synced-surface)"
                  borderRadius="3xl"
                  borderWidth="1px"
                  borderColor="var(--synced-border)"
                  _hover={{ borderColor: "brand.500", boxShadow: "2xl", transform: "scale(1.05) rotate(0deg)" }}
                  position="relative"
                >
                  <Text color="brand.400" fontWeight="900" fontSize="sm" letterSpacing="widest" mb={2}>
                    <time dateTime={role.date}>{displayDate(role.date)}</time>{role.end ? <> to <time dateTime={role.end}>{displayDate(role.end)}</time></> : role.past ? null : " to present"}
                  </Text>
                  <Heading size="xl" fontWeight="800" mb={1} color="var(--synced-text)">{role.title}</Heading>
                  <Text color="var(--synced-muted)" fontSize="lg" fontWeight="bold" mb={4}>{role.org}</Text>
                  <Text color="var(--synced-muted)" lineHeight="relaxed" mb={6}>{role.notes[0]}</Text>
                  <HStack gap={2} flexWrap="wrap">
                    {role.areas.map((area) => archives[area].title).map(tag => (
                      <Badge key={tag} variant="outline" color="var(--synced-text)" borderColor="var(--synced-border)" borderRadius="full" px={3} py={1}>
                        {tag}
                      </Badge>
                    ))}
                  </HStack>
                </MotionBox>
              </Flex>
            );
          })}
        </Box>
      </Box>

    <div className="portrait-end"><Link href="/resume">Read my résumé ↗</Link></div>
  </Box>;
}
