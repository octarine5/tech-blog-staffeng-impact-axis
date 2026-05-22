import { getAxesByCategory } from "@/lib/content";
import AxisCard from "@/components/AxisCard";

export const metadata = { title: "Engineering Principles — impact-axis" };

export default async function PrinciplesIndex() {
  const axes = await getAxesByCategory("engineering");
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-white tracking-tight">Engineering Principles</h1>
        <p className="mt-2 text-[var(--color-fg-dim)] max-w-3xl">
          The design axes that make systems livable: modularity, clarity, simplicity,
          safety, scalability, observability, security, and how to manage tech debt as
          a deliberate instrument.
        </p>
      </header>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {axes.map((a) => (
          <AxisCard key={a.slug} axis={a} hrefBase="/principles" />
        ))}
      </div>
    </div>
  );
}
