import { AmbientPrint } from "components/AmbientPrint";
import SectionPrint from "components/SectionPrint";
import { ExpertiseCard, SkillCategory } from "components/FieldNotes";
import { Experience } from "components/ProfileTimeline";
import { WorkList, trackPortfolioClick } from "components/WorkArchive";
import { SiPostgresql, SiGooglebigquery, SiApacheparquet } from "react-icons/si";
import { displayDate, publicWork, workCard } from "data/public-work";
import { Box, Flex, Text, SimpleGrid, Icon, VStack, HStack, Link as ChakraLink, Heading } from "@chakra-ui/react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BsArrowUpRight, BsCodeSquare } from "react-icons/bs";
import { FaPython, FaJava, FaRobot, FaServer, FaCloud } from "react-icons/fa";
import { BiCodeAlt, BiBrain, BiStats } from "react-icons/bi";
import { IconType } from "react-icons/lib";
import {
  SiJavascript, SiTypescript, SiDocker, SiKubernetes, SiVercel, SiGooglecloud,
  SiGit, SiReact, SiNextdotjs, SiSpring, SiChakraui, SiNumpy, SiAmazonec2,
  SiPytorch, SiTensorflow, SiKeras, SiOpenai, SiNodered, SiFastapi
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

const Software = () => {
  const skillCategories = [
    { title: "Data infrastructure", skills: [
      { icon: SiPostgresql, name: "PostgreSQL" }, { icon: SiGooglebigquery, name: "BigQuery" }, { icon: SiApacheparquet, name: "Parquet" }
    ] },
    { title: "Languages", icon: BiCodeAlt, delay: 0.05, skills: [
      { icon: SiTypescript, name: "TypeScript" }, { icon: SiJavascript, name: "JavaScript" },
      { icon: FaPython, name: "Python" }, { icon: FaJava, name: "Java" }] },
    { title: "ML & AI", icon: FaRobot, delay: 0.1, skills: [
      { icon: SiPytorch, name: "PyTorch" }, { icon: SiTensorflow, name: "TensorFlow" }, { icon: SiKeras, name: "Keras" },
      { icon: SiOpenai, name: "OpenAI / LLMs" }, { icon: SiNodered, name: "Agentic / n8n" }, { icon: SiNumpy, name: "NumPy" }] },
    { title: "Web & Full-Stack", icon: FaServer, delay: 0.15, skills: [
      { icon: SiReact, name: "React" }, { icon: SiNextdotjs, name: "Next.js" },
      { icon: SiSpring, name: "Spring Boot" }, { icon: SiFastapi, name: "FastAPI" }, { icon: SiChakraui, name: "Chakra UI" }] },
    { title: "Cloud & DevOps", icon: FaCloud, delay: 0.2, skills: [
      { icon: SiAmazonec2, name: "AWS" }, { icon: SiGooglecloud, name: "Google Cloud" }, { icon: SiDocker, name: "Docker" },
      { icon: SiKubernetes, name: "Kubernetes" }, { icon: SiVercel, name: "Vercel" }, { icon: SiGit, name: "Git" }] },
  ];

  const projects = publicWork.filter((entry) => entry.areas.includes("software"));
  const clientSites = projects.filter((entry) => entry.context.endsWith("website"));

  return (
    <Box pb={20}>
      {/* HERO */}
      <header className="print-hero">
        <SectionPrint motif="software" />
        <Box position="relative" zIndex="1">
          <Text className="mono-label" color="var(--synced-muted)" fontSize="10px" mb={{ base: 4, md: 6 }}>01 · VOICE, JOB DATA & MODEL SERVING</Text>
          <Text as="h1" className="editorial" fontSize={{ base: "17vw", md: "13vw", lg: "11vw" }} fontWeight="600" lineHeight="0.85" letterSpacing="-0.03em">
            <Box as="span" color="var(--synced-text)">Soft</Box><Box as="span" className="tiedye-text">ware</Box>
          </Text>
          <Text mt={{ base: 6, md: 8 }} maxW="660px" fontSize={{ base: "md", md: "lg" }} color="var(--synced-muted)" lineHeight="relaxed">
            I built the employer-data pipeline behind Employed and multilingual phone infrastructure at Fettle. My open-source serving work explores scheduling and how to spend less time moving model state.
          </Text>
        </Box>
      </header>

      <nav className="evidence-page" aria-label="Software evidence">
        <ul className="evidence-links specialty-links">
          <li><a href="/work" onClick={() => trackPortfolioClick("case_study", "work")}>Engineering case studies</a></li>
          <li><a href="/research" onClick={() => trackPortfolioClick("research", "research")}>Papers and methods</a></li>
          <li><a href="#client-websites">Client websites</a></li>
          <li><a href="/contact" onClick={() => trackPortfolioClick("contact", "software")}>Contact</a></li>
        </ul>
      </nav>

      {/* What I work on Section */}
      <Box pt={{ base: 16, md: 24 }}>
        <SectionHead kicker="ENGINEERING FOCUS" title="What I work on" />
        <SimpleGrid columns={1} gap={0}>
          <ExpertiseCard
            title="Model serving"
            description="I work on how model servers schedule requests and move KV cache, and I measure what happens to tail latency."
            icon={BiBrain}
            delay={0.1}
          />
          <ExpertiseCard
            title="Real-time data"
            description="I’ve built pipelines for job listings, scanned documents, voice calls and race telemetry. Each has a different cost when data arrives late."
            icon={BiStats}
            delay={0.2}
          />
          <ExpertiseCard
            title="Backend reliability"
            description="I build replay, retries and deploy checks into the services I maintain."
            icon={BiCodeAlt}
            delay={0.3}
          />
        </SimpleGrid>
      </Box>

      {/* SELECTED SYSTEMS */}
      <Box pt={{ base: 24, md: 36 }}>
        <SectionHead kicker="CODE AND DESIGN NOTES" title="Software projects" />
        <div className="evidence-page">
          <section aria-labelledby="client-websites">
            <h3 id="client-websites">Client websites</h3>
            <ul className="evidence-links specialty-links">
              {clientSites.map((entry) => (
                <li key={entry.id}><a href={`#${entry.id}`}>{entry.title}</a></li>
              ))}
            </ul>
          </section>
          <ul className="evidence-links specialty-links">
            <li><a href="/work/voice-ai">Voice AI</a></li>
            <li><a href="/work/backend-data">Data pipelines</a></li>
            <li><a href="/work/document-ai">Document AI</a></li>
            <li><a href="/work/product-engineering">Product engineering</a></li>
            <li><a href="/work/applied-ml">Multimodal search</a></li>
            <li><a href="/work/quantitative-systems">Low-latency C++</a></li>
          </ul>
          <WorkList entries={projects} />
        </div>
      </Box>

      <AmbientPrint form="canopy" />
      {/* CAPABILITIES */}
      <div className="evidence-page"><Experience area="software" /></div>
      <Box pt={{ base: 24, md: 36 }}>
        <SectionHead kicker="LANGUAGES AND TOOLS" title="What I write & deploy" />
        <SimpleGrid columns={1} gap={0}>
          {skillCategories.map((c) => <SkillCategory key={c.title} {...c} />)}
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default Software;
