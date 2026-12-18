import Head from "next/head";
import { personId, profiles, publicWork, siteUrl } from "data/public-work";
import type { PostFrontmatter } from "types/blog";
import type { WorkGuide } from "data/disciplines";

const name = "Pulkit Kumar";
const website = { "@id": siteUrl + "/#website" };
const person = { "@id": personId };

type PageInfo = {
  title: string;
  description: string;
  type: string;
};

const pages: Record<string, PageInfo> = {
  "/": {
    title: "Pulkit Kumar | Applied AI, Embedded Systems and HCI",
    description: "Pulkit Kumar leads engineering at Guaq AI and studies AI at MIT Manipal. Explore his hospital voice systems, solar race telemetry and published biofeedback research.",
    type: "ProfilePage",
  },
  "/about": {
    title: "About | Engineering Experience and Education",
    description: "Experience and education of Pulkit Kumar, an electrical engineering undergraduate at MIT Manipal, co-founder of Guaq AI and former founding engineer at Fettle.",
    type: "AboutPage",
  },
  "/software": {
    title: "Software Engineering | Applied AI and Data Systems",
    description: "Software projects by Pulkit Kumar, including Employed, real-time hospital voice agents, document processing, model serving and multimodal retrieval.",
    type: "CollectionPage",
  },
  "/hardware": {
    title: "Embedded Systems | ESP32, FPGA and Solar EV Controls",
    description: "Hardware and firmware work by Pulkit Kumar, from STM32 solar race systems and FPGA digital design to ESP32 biofeedback and prosthetics.",
    type: "CollectionPage",
  },
  "/research": {
    title: "Research | Computer Use Agents, Biofeedback and Control",
    description: "Pulkit Kumar's MIT Manipal research, with two published biofeedback papers, an HCI thesis proposal on computer use agents, a submitted causal inference manuscript and funded graduate research interests.",
    type: "CollectionPage",
  },
  "/open-source": {
    title: "Open Source | Releases and Upstream Contributions",
    description: "Dated open-source releases and upstream contributions by Pulkit Kumar across GitHub, npm, PyPI, Arduino and model serving.",
    type: "CollectionPage",
  },
  "/talks": {
    title: "Talks and Workshops | Open Source Hardware",
    description: "Pulkit Kumar's public talks and slides, including Open Source Hardware at Manipal Open Source Week.",
    type: "CollectionPage",
  },
  "/blog": {
    title: "Engineering and Research Writing",
    description: "Pulkit Kumar writes about building voice agents, evaluating biofeedback, indexing employer job listings, and measuring computer use and control systems.",
    type: "CollectionPage",
  },
  "/work": {
    title: "Engineering Work Samples | Code, Papers and Measurements",
    description: "Pulkit Kumar’s work on hospital voice latency, job indexing, interruptible computer use, biofeedback and solar EV telemetry, with code, papers and deployment notes.",
    type: "CollectionPage",
  },
  "/resume": {
    title: "Résumé | Applied AI and Embedded Engineering",
    description: "Pulkit Kumar's résumé, with engineering roles, research, technical skills, publications and education at Manipal Institute of Technology.",
    type: "ProfilePage",
  },
  "/contact": {
    title: "Contact | Engineering, Research and Graduate Study",
    description: "Pulkit Kumar graduates from MIT Manipal in July 2027. Contact him about AI product and backend roles in India, remote engineering, paid predocs or funded HCI research.",
    type: "ContactPage",
  },
};

const profile = {
  "@type": "Person",
  "@id": personId,
  name,
  alternateName: "buddywhitman",
  url: siteUrl,
  image: siteUrl + "/hero_2026.webp",
  sameAs: Object.values(profiles),
  identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: profiles.orcid.split("/").pop() },
  jobTitle: "Co-founder and engineering lead",
  worksFor: { "@type": "Organization", name: "Guaq AI", url: "https://guaqai.me" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Manipal Institute of Technology", url: "https://www.manipal.edu/mit.html" },
  knowsAbout: ["Applied artificial intelligence", "Embedded systems", "Human-computer interaction", "Computer use agents", "Biofeedback", "Solar vehicle controls", "Backend engineering", "Voice AI", "Model serving", "Real-time telemetry"],
};

const researchArticles = publicWork.flatMap((entry) => entry.publication ? [{
  "@type": "ScholarlyArticle",
  "@id": "https://doi.org/" + entry.publication.doi,
  url: "https://doi.org/" + entry.publication.doi,
  headline: entry.title,
  description: entry.summary,
  datePublished: entry.date,
  author: person,
  isPartOf: { "@type": "Periodical", name: entry.publication.journal },
  identifier: { "@type": "PropertyValue", propertyID: "DOI", value: entry.publication.doi },
}] : []);

type Props = {
  route: string; slug?: string; frontmatter?: PostFrontmatter;
  guide?: WorkGuide; directory?: { title: string; slug: string }[];
};

export default function SiteMetadata({ route, slug, frontmatter, guide, directory }: Props) {
  const post = route === "/blog/[slug]" && slug ? frontmatter : undefined;
  const path = guide ? "/work/" + guide.slug : post ? "/blog/" + slug : route;
  const page = guide ? { title: guide.title, description: guide.description, type: "CollectionPage" }
    : post ? { title: post.title, description: post.description, type: "WebPage" } : pages[route];
  if (!page) {
    return <Head><title>Page unavailable | Pulkit Kumar</title><meta name="robots" content="noindex,follow" /></Head>;
  }

  const canonical = siteUrl + path;
  const title = route === "/" ? page.title : page.title + " | " + name;
  const shareImages: Record<string, [string, string]> = {
    "/talks": ["/talks-hardware-portrait.webp", "Pulkit Kumar speaking about open source hardware at Manipal Open Source Week"],
  };
  const [imagePath, imageAlt] = shareImages[route] ?? ["/what-makes-us-human.jpg", "What makes us human? Pulkit Kumar portfolio with multicoloured line artwork."];
  const image = siteUrl + imagePath;
  const pageId = canonical + "#webpage";
  const breadcrumbId = canonical + "#breadcrumb";
  const crumbs = [
    { name: "Home", item: siteUrl },
    ...(guide ? [{ name: "Engineering and research", item: siteUrl + "/work" }] : []),
    ...(post ? [{ name: "Writing", item: siteUrl + "/blog" }] : []),
    { name: page.title.split(" | ")[0], item: canonical },
  ];

  const items = guide
    ? guide.projects.map(entry => ({ name: entry.title, url: canonical + "#" + entry.id }))
    : directory?.map(item => ({ name: item.title, url: siteUrl + "/work/" + item.slug }));
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      profile,
      { "@type": "WebSite", ...website, name, url: siteUrl, publisher: person, inLanguage: "en" },
      {
        "@type": page.type,
        "@id": pageId,
        url: canonical,
        name: page.title,
        description: page.description,
        isPartOf: website,
        about: person,
        ...(items ? {
          author: person,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
          },
        } : {}),
        inLanguage: "en",
        ...(page.type === "ProfilePage" ? { mainEntity: person } : {}),
        ...(route !== "/" ? { breadcrumb: { "@id": breadcrumbId } } : {}),
        ...(post ? { mainEntity: { "@id": canonical + "#article" } } : {}),
        ...(route === "/research" ? { hasPart: researchArticles.map((article) => ({ "@id": article["@id"] })) } : {}),
      },
      ...(route === "/" ? [] : [{
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, ...crumb })),
      }]),
      ...(post ? [{
        "@type": "BlogPosting",
        "@id": canonical + "#article",
        headline: post.title,
        description: post.description,
        image,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        author: person,
        publisher: person,
        mainEntityOfPage: { "@id": pageId },
        isPartOf: website,
        inLanguage: "en",
        keywords: post.tags,
      }] : []),
      ...(route === "/research" ? researchArticles : []),
    ],
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={page.description} />
      <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1" />
      <link rel="canonical" href={canonical} />
      {(route === "/" || route === "/about") && Object.values(profiles).map(url => <link key={url} rel="me" href={url} />)}
      {route === "/work" && <link rel="alternate" type="application/json" href={siteUrl + "/work.json"} title="Engineering work samples with sources" />}
      {(post || items) && <link rel="author" href={siteUrl + "/about"} />}
      <link rel="alternate" type="application/rss+xml" title={name + " writing"} href={siteUrl + "/rss.xml"} />
      <meta property="og:site_name" content={name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={post ? "article" : "website"} />
      <meta property="og:image" content={image} />
      {imagePath === "/what-makes-us-human.jpg" && <>
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
      </>}
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
      {post && <meta property="article:published_time" content={post.date} />}
      {post && <meta property="article:modified_time" content={post.updated ?? post.date} />}
      {post && <meta property="article:author" content={siteUrl + "/about"} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
    </Head>
  );
}
