import { AmbientPrint } from "components/AmbientPrint";
import SectionPrint from "components/SectionPrint";
import { ExpertiseCard, SkillCategory } from "components/FieldNotes";
import { Experience } from "components/ProfileTimeline";
import { WorkList } from "components/WorkArchive";
import { FaClock, FaNetworkWired, FaExchangeAlt } from "react-icons/fa";
import { displayDate, publicWork, workCard } from "data/public-work";
import { Box, Flex, Text, SimpleGrid, Icon, VStack, HStack, Link as ChakraLink, Heading } from "@chakra-ui/react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BsArrowUpRight } from "react-icons/bs";
import { FaMicrochip, FaTools } from "react-icons/fa";
import { BiCodeAlt, BiChip, BiTimeFive } from "react-icons/bi";
import { IconType } from "react-icons/lib";
import {
  SiC, SiCplusplus, SiArduino, SiArm, SiRaspberrypi, SiUbuntu,
  SiAltiumdesigner, SiKicad, SiXilinx
} from "react-icons/si";
import { Tooltip } from "components/ui/tooltip";

const MotionBox = motion(Box) as any;
const EASE = [0.23, 1, 0.32, 1] as const;

const SectionHead = ({ kicker, title }: { kicker: string; title: string }) => (
  <MotionBox initial={{ opacity: 0, y: 20 }} data-reveal="" whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }} mb={{ base: 8, md: 12 }}>
    <Text className="mono-label" color="var(--synced-muted)" fontSize="10px" mb="3">{kicker}</Text>
    <Text as="h2" className="editorial" fontSize={{ base: "4xl", md: "5xl", lg: "6xl" }} fontWeight="600" color="var(--synced-text)" letterSpacing="-0.02em" lineHeight="1">
      {title}
    </Text>
  </MotionBox>
);

const Hardware = () => {
  const skillCategories = [
    { title: "Interfaces and firmware", skills: [
      { icon: FaMicrochip, name: "ESP32" }, { icon: FaClock, name: "FreeRTOS" }, { icon: FaNetworkWired, name: "CAN" }, { icon: FaExchangeAlt, name: "I2C" }
    ] },
    { title: "Languages & Hardware Description", icon: BiCodeAlt, delay: 0.05, skills: [
      { icon: SiC, name: "C" }, { icon: SiCplusplus, name: "C++" }, { icon: FaTools, name: "Verilog" }] },
    { title: "Systems & Embedded", icon: FaMicrochip, delay: 0.1, skills: [
      { icon: FaMicrochip, name: "STM32" }, { icon: SiArm, name: "Arm Cortex" },
      { icon: SiArduino, name: "Arduino" }, { icon: SiRaspberrypi, name: "Raspberry Pi" }, { icon: SiUbuntu, name: "Linux" }] },
    { title: "EDA & PCB Design", icon: FaTools, delay: 0.15, skills: [
      { icon: SiAltiumdesigner, name: "Altium Designer" }, { icon: SiKicad, name: "KiCAD" },
      { icon: SiXilinx, name: "Xilinx Vivado" }, { icon: FaTools, name: "UVM / SystemVerilog" }] },
  ];

  const projects = publicWork.filter((entry) => entry.areas.includes("hardware"));

  return (
    <Box pb={20}>
      {/* HERO */}
      <header className="print-hero">
        <SectionPrint motif="hardware" />
        <Box position="relative" zIndex="1">
          <Text className="mono-label" color="var(--synced-muted)" fontSize="10px" mb={{ base: 4, md: 6 }}>02 · FIRMWARE, SENSORS & CONTROLS</Text>
          <Text as="h1" className="editorial" fontSize={{ base: "17vw", md: "13vw", lg: "11vw" }} fontWeight="600" lineHeight="0.85" letterSpacing="-0.03em">
            <Box as="span" color="var(--synced-text)">Hard</Box><Box as="span" className="tiedye-text">ware</Box>
          </Text>
          <Text mt={{ base: 6, md: 8 }} maxW="660px" fontSize={{ base: "md", md: "lg" }} color="var(--synced-muted)" lineHeight="relaxed">
            My hardware work spans FPGA controllers, STM32 firmware for a solar race car, and physiological sensing on ESP32. The projects below link to code and publications where available.
          </Text>
        </Box>
      </header>

      {/* WHAT I'M GOOD AT */}
      <Box pt={{ base: 16, md: 24 }}>
        <SectionHead kicker="ENGINEERING FOCUS" title="What I work on" />
        <SimpleGrid columns={1} gap={0}>
          <ExpertiseCard
            title="Embedded firmware"
            description="I’ve written STM32 and ESP32 firmware for displays, probes and sensor acquisition."
            icon={BiChip}
            delay={0.1}
          />
          <ExpertiseCard
            title="FPGA and digital design"
            description="I brought up CAN and I2C controllers on Zynq and worked with verification engineers on timing."
            icon={BiCodeAlt}
            delay={0.2}
          />
          <ExpertiseCard
            title="Sensing and control"
            description="I’ve worked on race telemetry, control loops and measurement systems for biofeedback."
            icon={BiTimeFive}
            delay={0.3}
          />
        </SimpleGrid>
      </Box>

      <AmbientPrint form="loop" />
      {/* SELECTED SYSTEMS */}
      <Box pt={{ base: 24, md: 36 }}>
        <SectionHead kicker="BOARDS AND INSTRUMENTS" title="Hardware projects" />
        <div className="evidence-page">
          <ul className="evidence-links specialty-links">
            <li><a href="/work/embedded-systems">Firmware and FPGA design</a></li>
            <li><a href="/work/vehicle-controls">EV controls and telemetry</a></li>
            <li><a href="/work/biosignals">Biosignal processing</a></li>
          </ul>
          <WorkList entries={projects} />
        </div>
      </Box>

      {/* CAPABILITIES */}
      <div className="evidence-page"><Experience area="hardware" /></div>
      <Box pt={{ base: 24, md: 36 }}>
        <SectionHead kicker="LAB AND WORKBENCH" title="What I build with" />
        <SimpleGrid columns={1} gap={0}>
          {skillCategories.map((c) => <SkillCategory key={c.title} {...c} />)}
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default Hardware;
