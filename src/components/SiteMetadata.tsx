import Head from "next/head";
import { archives, personId, profiles, publicWork, siteUrl, type Area } from "data/public-work";
import type { PostFrontmatter } from "types/blog";

const pages: Record<string, { title: string; description: string }> = {
  "/": { title: "Pulkit Kumar", description: "Publications on multimodal biofeedback, Employed software releases, and open source work by Pulkit Kumar." },
  "/about": { title: "About", description: "Pulkit Kumar co-founded Guaq AI, studies electrical and electronics engineering at Manipal Institute of Technology, and co-authored two biofeedback papers." },
  "/resume": { title: "Résumé", description: "Pulkit Kumar’s publications, releases, open source contributions, and contact information." },
  "/contact": { title: "Contact", description: "Email Pulkit Kumar or find his GitHub and LinkedIn profiles." },
  "/blog": { title: "Writing", description: "Notes by Pulkit Kumar on biofeedback measurement, pilot trials, voice interfaces, and job listings." },
};

export function SiteMetadata({ pathname, slug, post }: { pathname: string; slug?: string; post?: PostFrontmatter }) {
  const archive = archives[pathname.slice(1) as Area];
  const page = post || pages[pathname] || archive;
  if (!page) return <Head><title>Page not found | Pulkit Kumar</title><meta name="robots" content="noindex" /></Head>;
  const canonical = siteUrl + (post && slug ? "/blog/" + slug : pathname === "/" ? "" : pathname);
  const title = pathname === "/" ? page.title : page.title + " | Pulkit Kumar";
  const image = siteUrl + "/hero_2026.webp";
  const graph: Record<string, unknown>[] = [
    { "@type": "Person", "@id": personId, name: "Pulkit Kumar", alternateName: "buddywhitman", url: siteUrl, sameAs: Object.values(profiles) },
    { "@type": "WebSite", "@id": siteUrl + "/#website", url: siteUrl, name: "Pulkit Kumar", publisher: { "@id": personId }, inLanguage: "en" },
    { "@type": pathname === "/research" || pathname === "/blog" ? "CollectionPage" : "WebPage", "@id": canonical + "#page", url: canonical, name: page.title, description: page.description, isPartOf: { "@id": siteUrl + "/#website" }, inLanguage: "en" },
  ];
  if (pathname === "/research") {
    for (const work of publicWork) {
      if (!work.publication) continue;
      graph.push({
        "@type": "ScholarlyArticle", "@id": work.sources[0].url,
        url: work.sources[0].url, headline: work.title, description: work.summary,
        datePublished: work.date, identifier: work.publication.doi,
        isPartOf: { "@type": "Periodical", name: work.publication.journal },
        author: [{ "@type": "Person", name: "C. R. Srinivasan" }, { "@id": personId }, { "@type": "Person", name: "S. Meenatchi Sundaram" }],
        subjectOf: { "@id": canonical + "#page" },
      });
    }
  }
  if (post) graph.push({
    "@type": "BlogPosting", "@id": canonical + "#article", url: canonical,
    mainEntityOfPage: { "@id": canonical + "#page" }, headline: post.title,
    description: post.description, image, author: { "@id": personId },
    datePublished: post.date, dateModified: post.updated || post.date,
    keywords: post.tags, inLanguage: "en",
  });
  return (
    <Head>
      <title>{title}</title>
      <meta key="description" name="description" content={page.description} />
      <link key="canonical" rel="canonical" href={canonical} />
      <meta property="og:site_name" content="Pulkit Kumar" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={post ? "article" : "website"} />
      <meta property="og:image" content={image} />
      {post && <meta property="article:published_time" content={post.date} />}
      {post?.updated && <meta property="article:modified_time" content={post.updated} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />
      <script key="site-graph" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />
    </Head>
  );
}
