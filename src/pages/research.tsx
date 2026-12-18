import { AmbientPrint } from "components/AmbientPrint";
import SectionPrint from "components/SectionPrint";
import { ExpertiseCard, SkillCategory } from "components/FieldNotes";
import { Experience } from "components/ProfileTimeline";
import { WorkList } from "components/WorkArchive";
import { FaSlidersH, FaRoute, FaWaveSquare, FaBrain } from "react-icons/fa";
import { displayDate, publicWork, workCard } from "data/public-work";
import { Box, Flex, Text, SimpleGrid, Icon, VStack, HStack, Link as ChakraLink, Heading, Badge } from "@chakra-ui/react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BsArrowUpRight } from "react-icons/bs";
import { FaFlask, FaUniversity, FaFileAlt, FaLightbulb, FaExternalLinkAlt } from "react-icons/fa";
import { BiCodeAlt, BiBrain, BiStats, BiChip } from "react-icons/bi";
import { IconType } from "react-icons/lib";
import {
  SiCplusplus, SiPytorch, SiTensorflow, SiNumpy, SiUbuntu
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

const Research = () => {
  const skillCategories = [
    { title: "Control and estimation", skills: [
      { icon: FaSlidersH, name: "CasADi" }, { icon: FaRoute, name: "IPOPT" }, { icon: FaWaveSquare, name: "Kalman filtering" }, { icon: FaBrain, name: "LSTM" }
    ] },
    { title: "Quantitative & Math Tools", icon: BiCodeAlt, delay: 0.05, skills: [
      { icon: SiCplusplus, name: "C++" }, { icon: SiNumpy, name: "NumPy" }, { icon: SiPytorch, name: "PyTorch" },
      { icon: SiTensorflow, name: "TensorFlow" }, { icon: SiUbuntu, name: "Linux" }] },
  ];

  const papers = publicWork.filter((entry) => entry.publication || entry.id === "solar-control");
  const patents = publicWork.filter((entry) => entry.kind === "patent");
  const projects = publicWork.filter((entry) => entry.areas.includes("research") && !papers.includes(entry) && entry.kind !== "patent");

  return (
    <Box pb={20}>
      {/* HERO */}
      <header className="print-hero">
        <SectionPrint motif="research" />
        <Box position="relative" zIndex="1">
          <Text className="mono-label" color="var(--synced-muted)" fontSize="10px" mb={{ base: 4, md: 6 }}>03 · BIOFEEDBACK, CONTROL & HCI</Text>
          <Text as="h1" className="editorial" fontSize={{ base: "17vw", md: "13vw", lg: "11vw" }} fontWeight="600" lineHeight="0.85" letterSpacing="-0.03em">
            <Box as="span" color="var(--synced-text)">Rese</Box><Box as="span" className="tiedye-text">arch</Box>
          </Text>
          <Text mt={{ base: 6, md: 8 }} maxW="660px" fontSize={{ base: "md", md: "lg" }} color="var(--synced-muted)" lineHeight="relaxed">
            My published work asks how to validate a multimodal measurement system and how to evaluate a closed-loop intervention. The same problem comes up in my control and computer use work. What can the system infer from a noisy signal, and how can a person tell what it did with that information?
          </Text>
        </Box>
      </header>

      {/* WHAT I'M GOOD AT */}
      <Box pt={{ base: 16, md: 24 }}>
        <SectionHead kicker="RESEARCH QUESTIONS" title="What I measure" />
        <SimpleGrid columns={1} gap={0}>
          <ExpertiseCard
            title="Control under uncertainty"
            description="I used telemetry and a receding-horizon controller to study energy use in solar racing."
            icon={BiChip}
            delay={0.1}
          />
          <ExpertiseCard
            title="Physiological measurement"
            description="I worked with ECG, skin conductance and respiration, first in technical validation and then in a pilot study."
            icon={BiBrain}
            delay={0.2}
          />
          <ExpertiseCard
            title="Inference under confounding"
            description="I use simulation to ask what can be estimated when the processes generating observations change over time."
            icon={BiStats}
            delay={0.3}
          />
        </SimpleGrid>
      </Box>

      <AmbientPrint form="interference" />
      {/* SELECTED SYSTEMS */}
      <Box pt={{ base: 24, md: 36 }}>
        <SectionHead kicker="METHODS AND PROTOTYPES" title="Research projects" />
        <div className="evidence-page">
          <ul className="evidence-links specialty-links">
            <li><a href="/work/human-computer-interaction">HCI and computer use agents</a></li>
            <li><a href="/work/biosignals">Biofeedback studies</a></li>
            <li><a href="/work/causal-inference">Causal inference</a></li>
            <li><a href="/work/vehicle-controls">Model predictive control</a></li>
          </ul>
          <WorkList entries={projects} />
        </div>
      </Box>

      <Box mt={32} id="publications">
        <SectionHead kicker="PAPERS AND FILINGS" title="Publications & IP" />
        <div className="evidence-page"><WorkList entries={publicWork.filter(entry => papers.includes(entry) || patents.includes(entry))} /></div>
      </Box>
      <Box pt={{ base: 16, md: 24 }} id="research-interests">
        <SectionHead kicker="POSTGRADUATE RESEARCH INTERESTS" title="Human control of real-time AI" />
        <Text maxW="68ch" color="var(--synced-muted)" lineHeight="relaxed">
          My undergraduate proposal asks whether a person can understand, interrupt and correct a computer use agent while it works. I want to study that question alongside multimodal inference, where latency and compute limits change what feedback an interface can give. I’m looking for paid predoc or research engineering roles starting between July and September 2027 and fully funded graduate research in human-computer interaction and AI systems.
        </Text>
        <HStack gap={5} mt={5} flexWrap="wrap">
          <ChakraLink href="/blog/interruptible-computer-use" color="var(--accent)">Read the thesis design notes</ChakraLink>
          <ChakraLink href="/contact" color="var(--accent)">Contact me about research</ChakraLink>
        </HStack>
      </Box>

      {/* CAPABILITIES */}
      <div className="evidence-page"><Experience area="research" /></div>
      <Box pt={{ base: 24, md: 36 }}>
        <SectionHead kicker="MODELS AND INSTRUMENTS" title="Methods and tools" />
        <SimpleGrid columns={1} gap={0}>
          {skillCategories.map((c) => <SkillCategory key={c.title} {...c} />)}
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default Research;
