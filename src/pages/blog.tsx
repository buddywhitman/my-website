import type { GetStaticProps } from "next";
import Link from "next/link";
import { displayDate } from "data/public-work";
import { getAllPosts } from "lib/mdx";
import type { PostFrontmatter } from "types/blog";

type Props = { posts: (PostFrontmatter & { slug: string })[] };

export default function Blog({ posts }: Props) {
  return (
    <div className="evidence-page">
      <header className="evidence-header">
        <h1>Writing</h1>
        <p>Notes on measuring sensor signals, testing interventions, and building interfaces around speech and job listings.</p>
      </header>
      <ol className="evidence-list">
        {posts.map((post) => (
          <li key={post.slug} className="evidence-row">
            <time dateTime={post.date}>{displayDate(post.date)}</time>
            <div>
              <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
              <p>{post.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { posts: getAllPosts() },
});
