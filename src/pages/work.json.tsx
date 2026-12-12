import type { GetServerSideProps } from "next";
import { sampleIndex } from "data/work";

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.end(JSON.stringify(sampleIndex));
  return { props: {} };
};

export default function WorkSamplesJson() {
  return null;
}
