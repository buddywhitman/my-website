import { AmbientPrint } from "components/AmbientPrint";
import SectionPrint from "components/SectionPrint";
 
import { Box, Flex, Text, VStack, HStack, SimpleGrid, Icon, Link as ChakraLink, Badge } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { BsArrowRight, BsFileEarmarkPdf, BsMic } from "react-icons/bs";
import { FaCalendarAlt, FaMapMarkerAlt, FaUsers } from "react-icons/fa";
import Image from "next/image";

const MotionBox = motion(Box) as any;
const EASE = [0.23, 1, 0.32, 1] as const;

interface TalkCardProps {
  title: string;
  event: string;
  organization: string;
  date: string;
  location: string;
  description: string;
  topics: string[];
  imageSrc: string;
  pdfUrl: string;
  index: number;
}

const TalkCard = ({
  title,
  event,
  organization,
  date,
  location,
  description,
  topics,
  imageSrc,
  pdfUrl,
  index,
}: TalkCardProps) => {
  return (
    <article className="talk-spread">
      <figure>
        <Image src={imageSrc} alt="Pulkit speaking in front of a projected burglar alarm schematic" width={1024} height={1536} sizes="(max-width: 700px) 90vw, 37vw" />
        <figcaption>{event} · {location}</figcaption>
      </figure>
      <div>
        <p className="mono-label">{date} · {organization}</p>
        <h2>{title}</h2>
        <p>{description}</p>
        <ul aria-label="Topics">{topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
        <a href={pdfUrl}>Read the workshop slides (PDF) ↗</a>
      </div>
    </article>
  );
};

const Talks = () => {

  const talksList: TalkCardProps[] = [
    {
      title: "Open Source Hardware",
      event: "Manipal Open Source Week",
      organization: "Manipal Open Source Society (MOSS)",
      date: "13th Apr, 2024",
      location: "MIT Manipal",
      description: "What would someone need to build your board from scratch? We started with schematics, the bill of materials, Gerber files and firmware. I used a 5x10 character display to show where an Arduino library needs changing, then traced the routes from that first patch into bare-metal STM32, custom boards and open chip design.",
      topics: [
        "OpenLANE",
        "Skywalker",
        "ArduPilot",
        "Arduino",
        "Embedded Systems",
        "Hardware Design",
        "VLSI",
        "ASIC Design Flow",
        "Yosys",
        "Yocto",
        "Buildroot",
        "RISC-V",
        "CERN OHR License"
      ],
      imageSrc: "/talks-hardware-portrait.webp",
      pdfUrl: "/docs/Open-Source-Hardware.pdf",
      index: 0,
    },
  ];

  return (
    <Box pb={20}>


      {/* HERO */}
      <header className="print-hero">
        <SectionPrint motif="talks" />
        <Box position="relative" zIndex="1">
          <Text className="mono-label" color="var(--synced-muted)" fontSize="10px" mb={{ base: 4, md: 6 }}>
            02 · SPEAKING & WORKSHOPS
          </Text>
          <Text
            as="h1"
            className="editorial"
            fontSize={{ base: "20vw", md: "16vw", lg: "13vw" }}
            fontWeight="600"
            lineHeight="0.85"
            letterSpacing="-0.03em"
          >
            <Box as="span" color="var(--synced-text)">Ta</Box>
            <Box as="span" className="tiedye-text">lks</Box>
          </Text>
          <Text
            mt={{ base: 6, md: 8 }}
            maxW="640px"
            fontSize={{ base: "md", md: "lg" }}
            color="var(--synced-muted)"
            lineHeight="relaxed"
          >
            I give talks on open hardware and chip design workflows,
            embedded systems firmware, custom PCBs, and real-time safety-critical control paradigms.
          </Text>
        </Box>
      </header>

      {/* PHILOSOPHY / INTRO */}
      <Box py={{ base: 16, md: 24 }}>
        <Text
          className="editorial"
          fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
          fontWeight="500"
          color="var(--synced-text)"
          lineHeight="1.25"
          letterSpacing="-0.01em"
          maxW="100%"
        >
          Sharing design patterns and open schematics is the <Box as="span" className="tiedye-text">most direct path</Box> to collaborative engineering breakthroughs.
        </Text>
      </Box>

      <AmbientPrint form="chimes" />
      {/* LIST OF TALKS */}
      <Box>
        <Text className="mono-label" color="var(--synced-muted)" fontSize="10px" mb={{ base: 8, md: 12 }}>
          SELECTED ENGAGEMENTS
        </Text>
        <VStack gap={8} align="stretch">
          {talksList.map((talk) => (
            <TalkCard key={talk.title} {...talk} />
          ))}
        </VStack>
      </Box>

      {/* CTA */}
      <Box className="full-bleed tiedye-bg" position="relative" overflow="hidden" mt={{ base: 16, md: 24 }}>
        <Box position="absolute" inset="0" bg="rgba(0,0,0,0.12)" pointerEvents="none" />
        <Flex
          direction={{ base: "column", md: "row" }}
          align="center"
          justify="space-between"
          gap="8"
          maxW="1280px"
          mx="auto"
          px={{ base: 8, md: 20 }}
          py={{ base: 14, md: 18 }}
          position="relative"
          zIndex="1"
        >
          <Text
            className="editorial"
            fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
            fontWeight="600"
            color="#fff"
            lineHeight="1.05"
            letterSpacing="-0.02em"
            maxW="18ch"
          >
            Organizing an event or want to collaborate on a hardware workshop?
          </Text>
          <Link
            href="/contact"
            className="press-btn"
            style={{
              fontFamily: "'Space Grotesk','Inter',sans-serif",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontSize: "0.8rem",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              flexShrink: 0,
              background: "var(--void)",
              color: "var(--synced-text)",
              padding: "16px 36px",
              borderRadius: "9999px",
              cursor: "pointer",
            }}
          >
            Let's talk <BsArrowRight />
          </Link>
        </Flex>
      </Box>
    </Box>
  );
};

export default Talks;
