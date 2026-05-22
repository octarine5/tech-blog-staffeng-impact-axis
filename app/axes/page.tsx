import { getAxesByCategory } from "@/lib/content";
import AxisCard from "@/components/AxisCard";

export const metadata = { title: "Business Impact Axes — impact-axis" };

export default async function AxesIndex() {
  const axes = await getAxesByCategory("business");
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-white tracking-tight">Business Impact Axes</h1>
        <p className="mt-2 text-[var(--color-fg-dim)] max-w-3xl">
          The axes the business actually pays for. Use these to frame what impact a project
          claims, what evidence proves it, and which axis it is *not* on.
        </p>
      </header>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {axes.map((a) => (
          <AxisCard key={a.slug} axis={a} hrefBase="/axes" />
        ))}
      </div>
    </div>
  );
}
