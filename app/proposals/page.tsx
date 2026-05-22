import Stub from "@/components/Stub";

export const metadata = { title: "Proposals — impact-axis" };

export default function ProposalsPage() {
  return (
    <Stub
      title="Proposals"
      tagline="Draft, frame, and track proposals against the playbook."
      planned={[
        "Proposal template: problem, claimed axes, success criteria, kill criteria, sequencing, risks, anti-scope",
        "Axis-fit check: for each claimed axis, does the proposal address the questions and avoid the pitfalls?",
        "Status: drafting → reviewing → committed → in-flight → landed | killed",
        "Pre-mortem section auto-prompted from the axes' common pitfalls",
        "Linked outcomes: when shipped, generate a portfolio entry + STAR story",
      ]}
      contentPath="content/proposals/*.md"
      nextStep="Add a proposal markdown file with frontmatter { axes: [...], status, sponsor, kill_criteria }. The renderer here will mirror the axis-detail layout."
    />
  );
}
