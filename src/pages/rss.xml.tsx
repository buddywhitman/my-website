import type { GetServerSideProps } from "next";
import { siteUrl } from "data/public-work";
import { getAllPosts } from "lib/mdx";

const entities: Record<string, string> = {
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;",
};

function xml(value: string) {
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const items = getAllPosts().map((post) => {
    const url = siteUrl + "/blog/" + post.slug;
    return [
      "<item>",
      "<title>" + xml(post.title) + "</title>",
      "<link>" + xml(url) + "</link>",
      "<guid>" + xml(url) + "</guid>",
      "<description>" + xml(post.description) + "</description>",
      "<pubDate>" + new Date(post.date).toUTCString() + "</pubDate>",
      "</item>",
    ].join("\n");
  });

  res.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.end([
    '<?xml version="1.0" encoding="utf-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>',
    "<title>Pulkit Kumar | Engineering and research writing</title>",
    "<link>" + siteUrl + "/blog</link>",
    '<atom:link href="' + siteUrl + '/rss.xml" rel="self" type="application/rss+xml" />',
    "<description>Articles on applied AI, hardware, computer use and research methods.</description>",
    "<language>en</language>",
    ...items,
    "</channel></rss>",
  ].join("\n"));

  return { props: {} };
};

export default function RssFeed() {
  return null;
}
