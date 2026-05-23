import { getAxesByCategory } from "@/lib/content";
import AxisCard from "@/components/AxisCard";

export const metadata = { title: "Technical Bar — impact-axis" };

export default async function DepthIndex() {
  const axes = await getAxesByCategory("depth");
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-white tracking-tight">Technical Bar</h1>
        <p className="mt-2 text-[var(--color-fg-dim)] max-w-3xl leading-relaxed">
          The depth dimensions staff/principal engineers are graded on alongside business
          impact: deep technical chops, systematic thinking, and presentation impact. Each
          bar carries signals, anti-signals, a starter / strong / staff+ rubric, the
          questions to ask yourself, and a canon — the references that anchor the
          industry-standard bar.
        </p>
      </header>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {axes.map((a) => (
          <AxisCard key={a.slug} axis={a} hrefBase="/depth" />
        ))}
      </div>
    </div>
  );
}
