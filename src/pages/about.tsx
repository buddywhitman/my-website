import { GalaxyPrint } from "components/GalaxyPrint";
import { AmbientPrint } from "components/AmbientPrint";
import { experience } from "data/profile";
import { archives, displayDate, publicWork } from "data/public-work";
import { Box, Heading, Text, Flex, Link, HStack, Badge } from "@chakra-ui/react";
import Image from "next/image";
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
    <div className="portrait-spread about-workshop">
      <figure className="about-photo"><Image src="/talks-hardware-portrait.webp" alt="Pulkit at the lectern during his open hardware talk" width={720} height={920} /><figcaption>Open-source hardware · Manipal Open Source Society</figcaption></figure>

      <figure className="about-slide"><a href="/docs/Open-Source-Hardware.pdf#page=8"><Image src="/arduino-stm32-slide.webp" alt="My workshop slide comparing an LED blink in Arduino IDE and STM32CubeIDE" width={1280} height={720} /></a><figcaption>From my workshop slides · <a href="/docs/Open-Source-Hardware.pdf#page=8">Open slide 8 ↗</a></figcaption></figure>
    </div>
    <div className="about-studies evidence-page">
      <p>At SolarMobil, I worked on the driver display and race telemetry. At Fettle, I spent much of my time trying to make hospital phone calls respond sooner and recover when a service failed. My undergraduate research has given me a chance to ask a related question in a more controlled setting. How do you tell whether the signal reaching a system is good enough to act on?</p>
    </div>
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
