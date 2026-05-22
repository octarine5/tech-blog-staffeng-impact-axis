import Stub from "@/components/Stub";

export const metadata = { title: "Portfolio — impact-axis" };

export default function PortfolioPage() {
  return (
    <Stub
      title="Portfolio"
      tagline="Your projects, mapped to axes, with measured impact."
      planned={[
        "Project record schema (frontmatter): goal, axes[], horizon, status, evidence[], stakeholders, kill criteria",
        "List view: filter by axis, horizon, status",
        "Project detail: claimed axes + supporting evidence + linked stories",
        "Score: per-axis 0–5 with rubric (starter / strong / staff+)",
        "Quarterly review export (markdown) for perf cycle / promo packets",
      ]}
      contentPath="content/portfolio/*.md"
      nextStep="Create content/portfolio/<project-slug>.md with frontmatter (axes, status, evidence) and a body. Then wire this page to read from it the same way axes do."
    />
  );
}
