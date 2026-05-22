import Stub from "@/components/Stub";

export const metadata = { title: "Intel — impact-axis" };

export default function IntelPage() {
  return (
    <Stub
      title="Intel"
      tagline="Outside-in signal: tech blogs from major engineering orgs and startup funding moves, tagged by axis."
      planned={[
        "Blog digest pipeline: configurable RSS sources (Netflix, Stripe, Uber, Airbnb, Meta, LinkedIn, Cloudflare, GitHub, AWS, Google Cloud, Databricks, Snowflake, …) summarized weekly",
        "Per-post tagging by axis: which business axis + which engineering principle does the post exemplify?",
        "Funding/M&A feed: surface startup moves in adjacent categories with a 'so what' note tied to the axis",
        "Case-study capture: promote a digest item into a case-study markdown file under content/case-studies/",
        "Saved to content/intel/<yyyy-ww>.md so the index is offline-readable + version-controlled",
      ]}
      contentPath="content/intel/*.md, content/case-studies/*.md"
      nextStep="Wire a Claude Code subagent (.claude/agents/blog-scout) that fetches sources, drafts the weekly digest, tags entries by axis slug, and writes the file. Funding feed can be a separate subagent reading from a curated source set."
    />
  );
}
