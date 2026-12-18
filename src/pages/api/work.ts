import type { NextApiRequest, NextApiResponse } from "next";
import { sampleIndex } from "data/work";

export default function work(_req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.json(sampleIndex);
}
