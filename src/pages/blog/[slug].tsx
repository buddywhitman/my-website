import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { MDXRemote, type MDXRemoteSerializeResult } from "next-mdx-remote";
import { serialize } from "next-mdx-remote/serialize";
import { displayDate } from "data/public-work";
import { getPostBySlug, getSlugs } from "lib/mdx";
import type { PostFrontmatter } from "types/blog";

type Props = { source: MDXRemoteSerializeResult; frontmatter: PostFrontmatter; slug: string };

export default function PostPage({ source, frontmatter }: Props) {
  return (
    <article className="evidence-page evidence-article">
      <Link className="evidence-back" href="/blog">All writing</Link>
      <header className="evidence-header">
        <p className="evidence-kicker">Pulkit Kumar · <time dateTime={frontmatter.date}>{displayDate(frontmatter.date)}</time></p>
        <h1>{frontmatter.title}</h1>
        <p>{frontmatter.description}</p>
        {frontmatter.updated && <p>Updated <time dateTime={frontmatter.updated}>{displayDate(frontmatter.updated)}</time></p>}
      </header>
      <div className="evidence-prose"><MDXRemote {...source} /></div>
    </article>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getSlugs().map((file) => ({ params: { slug: file.replace(/\.mdx$/, "") } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = params?.slug;
  if (typeof slug !== "string") return { notFound: true };
  const { content, frontmatter } = getPostBySlug(slug);
  return { props: { slug, frontmatter, source: await serialize(content) } };
};
