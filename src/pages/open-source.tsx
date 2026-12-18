import { AmbientPrint } from "components/AmbientPrint";
import SectionPrint from "components/SectionPrint";
import { SkillCategory } from "components/FieldNotes";
import { Experience } from "components/ProfileTimeline";
import { SiPython, SiGit, SiGithubactions, SiPytorch, SiDocker, SiCplusplus, SiLinux } from "react-icons/si";
import {
  Box,
  Text,
  SimpleGrid,
  Spinner,
  Flex,
  Icon,
  VStack,
  HStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { BiGitRepoForked } from "react-icons/bi";
import { FaCodeBranch, FaServer, FaTerminal } from "react-icons/fa";
import MotionBox from "components/motion/Box";
import { WorkList } from "components/WorkArchive";
import { newestFirst, publicWork } from "data/public-work";
import GithubProject from "components/GithubProject";

const EASE = [0.23, 1, 0.32, 1] as const;

const SectionHead = ({ kicker, title }: { kicker: string; title: string }) => (
  <MotionBox initial={{ opacity: 0, y: 20 }} data-reveal="" whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }} mb={{ base: 6, md: 8 }}>
    <Text className="mono-label" color="var(--synced-muted)" fontSize="10px" mb="2">{kicker}</Text>
    <Text className="editorial" fontSize={{ base: "3xl", md: "4xl" }} fontWeight="600" color="var(--synced-text)" letterSpacing="-0.02em" lineHeight="1">
      {title}
    </Text>
  </MotionBox>
);

const OpenSource = () => {
  const [repos, setRepos] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [orgCount, setOrgCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGitHub = async () => {
      try {
        const resp = await fetch("/api/get-repos");
        const toks = await resp.json();
        if (toks.status && toks.data) {
          const owned = toks.data.repositories?.nodes || [];
          const contributed = toks.data.repositoriesContributedTo?.nodes || [];
          
          // Merge and de-duplicate by nameWithOwner
          const all = [...owned, ...contributed];
          const uniqueMap = new Map();
          all.forEach((r: any) => {
            if (r && r.nameWithOwner) {
              uniqueMap.set(r.nameWithOwner.toLowerCase(), r);
            }
          });
          setRepos(newestFirst(Array.from(uniqueMap.values(), (repo) => ({ ...repo, date: repo.pushedAt ?? repo.createdAt ?? "" }))));

          if (toks.data.contributionsCollection) {
            setStats(toks.data.contributionsCollection);
          }
          if (toks.data.organizations) {
            setOrgCount(toks.data.organizations.totalCount);
          }
        }
      } catch (e) {
        console.error("GitHub fetch failed", e);
      } finally {
        setLoading(false);
      }
    };
    fetchGitHub();
  }, []);

  const LLM_REPOS = ["vidur", "vllm", "sglang", "sglang-jax", "aiter"];
  const DEV_REPOS = ["dist-gcs-pdf-processing", "hr_agent", "WakeWord_Recognition", "VaxBot"];
  const LINUX_REPOS = ["risc-v-core", "solarmobil/stm32h750b-dk"];

  const matchesCategory = (repo: any, list: string[]) => {
    const nameWithOwner = repo?.nameWithOwner?.toLowerCase() || "";
    const name = nameWithOwner.split("/").pop();
    return list.some(item => {
      const target = item.toLowerCase();
      return name === target || nameWithOwner === target;
    });
  };

  const llmCategoryRepos = repos.filter(r => matchesCategory(r, LLM_REPOS));
  const devCategoryRepos = repos.filter(r => matchesCategory(r, DEV_REPOS));
  const linuxCategoryRepos = repos.filter(r => matchesCategory(r, LINUX_REPOS));

  // Fallback data in case API fetches nothing or is loading
  const fallbackLLM = [
    { name: "sglang", date: "2026-06-05T01:51:26Z", nameWithOwner: "buddywhitman/sglang", description: "SGLang is a high-performance serving framework for large language models and multimodal models.", url: "https://github.com/buddywhitman/sglang", stargazerCount: 0, forkCount: 0, primaryLanguage: { name: "Python", color: "#3572A5" } },
    { name: "vllm", date: "2026-06-05T01:52:17Z", nameWithOwner: "buddywhitman/vllm", description: "A high-throughput and memory-efficient inference and serving engine for LLMs", url: "https://github.com/buddywhitman/vllm", stargazerCount: 0, forkCount: 0, primaryLanguage: { name: "Python", color: "#3572A5" } },
    { name: "sglang-jax", date: "2026-06-10T18:18:46Z", nameWithOwner: "buddywhitman/sglang-jax", description: "JAX backend for SGL serving stack.", url: "https://github.com/buddywhitman/sglang-jax", stargazerCount: 0, forkCount: 0, primaryLanguage: { name: "Python", color: "#3572A5" } },
    { name: "aiter", date: "2026-06-05T01:49:09Z", nameWithOwner: "buddywhitman/aiter", description: "AI Tensor Engine for ROCm AMD GPUs.", url: "https://github.com/buddywhitman/aiter", stargazerCount: 0, forkCount: 0, primaryLanguage: { name: "Python", color: "#3572A5" } }
  ];

  const fallbackDev = [
    { name: "dist-gcs-pdf-processing", date: "2025-07-03", nameWithOwner: "buddywhitman/dist-gcs-pdf-processing", description: "Distributed Multilingual Document Processing System Built for XX-TB Scale with persistent error logging and resume capabilities.", url: "https://github.com/buddywhitman/dist-gcs-pdf-processing", stargazerCount: 1, forkCount: 1, primaryLanguage: { name: "Python", color: "#3572A5" } },
  ];

  const fallbackLinux = [
    { name: "risc-v-core", date: "2024-11-13", nameWithOwner: "buddywhitman/risc-v-core", description: "A RISC-V RV32I core implemented using Verilog & SystemVerilog.", url: "https://github.com/buddywhitman/risc-v-core", stargazerCount: 0, forkCount: 0, primaryLanguage: { name: "Verilog", color: "#b2b7f8" } },
  ];

  const finalLLM = loading || llmCategoryRepos.length === 0 ? newestFirst(fallbackLLM) : llmCategoryRepos;
  const finalDev = loading || devCategoryRepos.length === 0 ? newestFirst(fallbackDev) : devCategoryRepos;
  const finalLinux = loading || linuxCategoryRepos.length === 0 ? newestFirst(fallbackLinux) : linuxCategoryRepos;

  return (
    <Box pb={20}>
      {/* HERO */}
      <header className="print-hero">
        <SectionPrint motif="open-source" />
        <Box position="relative" zIndex="1">
          <Text className="mono-label" color="var(--synced-muted)" fontSize="10px" mb={{ base: 4, md: 6 }}>04 · OPEN SOURCE</Text>
          <Text as="h1" className="editorial" fontSize={{ base: "17vw", md: "13vw", lg: "11vw" }} fontWeight="600" lineHeight="0.85" letterSpacing="-0.03em">
            <Box as="span" color="var(--synced-text)">Open</Box><Box as="span" className="tiedye-text"> Source</Box>
          </Text>
          <Text mt={{ base: 6, md: 8 }} maxW="660px" fontSize={{ base: "md", md: "lg" }} color="var(--synced-muted)" lineHeight="relaxed">
            I publish tools for document processing and job search, and submit upstream work on model inference and embedded systems. The dated archive links to each release or pull request.
          </Text>
        </Box>
      </header>

      <section className="evidence-page evidence-section" aria-labelledby="contributions-title">
        <h2 id="contributions-title">Dated releases and contributions</h2>
        <ul className="evidence-links specialty-links">
          <li><a href="/work/developer-tools">Developer tools and integrations</a></li>
          <li><a href="/work/inference">Inference scheduling</a></li>
        </ul>
        <WorkList entries={publicWork.filter((entry) => entry.areas.includes("open-source") && entry.id !== "schedul" && entry.context !== "Closed pull request")} />
      </section>

      {/* GITHUB STATS PANEL */}
      {stats && (
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          data-reveal="" whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          mb={12}
          p={{ base: 6, md: 8 }}
          border="1px solid"
          borderColor="var(--synced-border)"
          borderRadius="2xl"
          bg="var(--synced-surface)"
          style={{ backdropFilter: "blur(10px)" }}
          position="relative"
          overflow="hidden"
        >
          <Box position="absolute" top="-40%" right="-10%" w="300px" h="300px" bg="radial-gradient(circle, var(--c-violet) 0%, transparent 70%)" opacity="0.08" filter="blur(50px)" pointerEvents="none" />
          <Text className="mono-label" color="var(--accent)" mb={6} fontSize="10px">GITHUB CONTRIBUTIONS & ACTIVITY</Text>
          <SimpleGrid columns={{ base: 2, md: 3, lg: 5 }} gap={6}>
            <Box>
              <Text className="editorial" fontSize={{ base: "3xl", md: "4xl" }} fontWeight="700" color="var(--synced-text)" lineHeight="1">
                {stats.contributionCalendar?.totalContributions || 0}
              </Text>
              <Text className="mono-label" color="var(--synced-muted)" mt="1" fontSize="9px">Total Contributions</Text>
            </Box>
            <Box>
              <Text className="editorial" fontSize={{ base: "3xl", md: "4xl" }} fontWeight="700" color="var(--synced-text)" lineHeight="1">
                {stats.totalCommitContributions || 0}
              </Text>
              <Text className="mono-label" color="var(--synced-muted)" mt="1" fontSize="9px">Commits Pushed</Text>
            </Box>
            <Box>
              <Text className="editorial" fontSize={{ base: "3xl", md: "4xl" }} fontWeight="700" color="var(--synced-text)" lineHeight="1">
                {stats.totalPullRequestContributions || 0}
              </Text>
              <Text className="mono-label" color="var(--synced-muted)" mt="1" fontSize="9px">Pull Request Contributions</Text>
            </Box>
            <Box>
              <Text className="editorial" fontSize={{ base: "3xl", md: "4xl" }} fontWeight="700" color="var(--synced-text)" lineHeight="1">
                {stats.totalIssueContributions || 0}
              </Text>
              <Text className="mono-label" color="var(--synced-muted)" mt="1" fontSize="9px">Issue Contributions</Text>
            </Box>
            <Box>
              <Text className="editorial" fontSize={{ base: "3xl", md: "4xl" }} fontWeight="700" color="var(--synced-text)" lineHeight="1">
                {orgCount || 0}
              </Text>
              <Text className="mono-label" color="var(--synced-muted)" mt="1" fontSize="9px">Organizations</Text>
            </Box>
          </SimpleGrid>
        </MotionBox>
      )}

      {loading && (
        <Flex justify="center" align="center" py={12}>
          <Spinner color="var(--accent)" size="xl" />
        </Flex>
      )}

      <AmbientPrint form="flock" />
      {/* REPOSITORIES BY CATEGORY */}
      <VStack gap={20} align="stretch" pt={12}>
        {/* LLMs & Inference Optimization */}
        <Box>
          <Flex justify="space-between" align="baseline" borderBottom="1px solid var(--synced-border)" pb={4} mb={6}>
            <SectionHead kicker="SCHEDULERS AND RUNTIMES" title="LLMs & Inference Optimization" />
            <Icon as={FaCodeBranch} color="var(--accent)" boxSize={5} />
          </Flex>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
            {finalLLM.map((repo) => (
              <GithubProject key={repo.nameWithOwner} data={repo as any} />
            ))}
          </SimpleGrid>
        </Box>

        {/* Developer Tools & Self-Hosting */}
        <Box>
          <Flex justify="space-between" align="baseline" borderBottom="1px solid var(--synced-border)" pb={4} mb={6}>
            <SectionHead kicker="PACKAGES AND SERVICES" title="Developer Tools & Self-Hosting" />
            <Icon as={FaServer} color="var(--accent)" boxSize={5} />
          </Flex>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
            {finalDev.map((repo) => (
              <GithubProject key={repo.nameWithOwner} data={repo as any} />
            ))}
          </SimpleGrid>
        </Box>

        {/* Linux Kernel & Ecosystem */}
        <Box>
          <Flex justify="space-between" align="baseline" borderBottom="1px solid var(--synced-border)" pb={4} mb={6}>
            <SectionHead kicker="FIRMWARE AND DIGITAL DESIGN" title="Embedded & VLSI" />
            <Icon as={FaTerminal} color="var(--accent)" boxSize={5} />
          </Flex>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
            {finalLinux.map((repo) => (
              <GithubProject key={repo.nameWithOwner} data={repo as any} />
            ))}
          </SimpleGrid>
        </Box>
      </VStack>
      <div className="evidence-page"><Experience area="open-source" /></div>
      <Box pt={20}>
        <SectionHead kicker="TOOLS" title="Inside the repositories" />
        <SkillCategory title="Development" skills={[{ icon: SiPython, name: "Python" }, { icon: SiCplusplus, name: "C++" }, { icon: SiPytorch, name: "PyTorch" }]} />
        <SkillCategory title="Build and review" skills={[{ icon: SiGit, name: "Git" }, { icon: SiGithubactions, name: "GitHub Actions" }, { icon: SiLinux, name: "Linux" }, { icon: SiDocker, name: "Docker" }]} />
      </Box>
    </Box>
  );
};

export default OpenSource;
