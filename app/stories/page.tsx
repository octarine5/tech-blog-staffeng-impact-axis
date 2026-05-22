import Stub from "@/components/Stub";

export const metadata = { title: "Stories — impact-axis" };

export default function StoriesPage() {
  return (
    <Stub
      title="Stories"
      tagline="STAR-format stories tied to axes — usable in perf reviews and senior engineering interviews."
      planned={[
        "Story schema: Situation, Task, Action, Result; tagged with axes[] + principles[] exercised",
        "Coverage matrix: which axes/principles do my stories already cover? Which are thin?",
        "Interview-prep view: 6–10 strongest stories, with the axis-language each one supports",
        "Promo packet view: stories grouped by axis, with quantified results pulled forward",
        "Auto-suggest: from a portfolio project + the axis-detail rubric, draft a STAR skeleton",
      ]}
      contentPath="content/stories/*.md"
      nextStep="Add a story file per major impact moment. The coverage matrix will read frontmatter and highlight axes with zero or thin stories — your interview-prep gap list."
    />
  );
}
