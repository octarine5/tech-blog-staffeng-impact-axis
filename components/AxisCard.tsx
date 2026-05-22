import Link from "next/link";
import type { Axis } from "@/lib/content";

export default function AxisCard({ axis, hrefBase }: { axis: Axis; hrefBase: string }) {
  return (
    <Link
      href={`${hrefBase}/${axis.slug}`}
      className="no-underline block rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] hover:bg-[var(--color-panel-2)] p-4 transition"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-white font-semibold tracking-tight">{axis.name}</h3>
        <span className="text-xs uppercase tracking-wider text-[var(--color-fg-dim)]">
          {axis.horizon}
        </span>
      </div>
      <p className="mt-2 text-sm text-[var(--color-fg-dim)] leading-relaxed">{axis.summary}</p>
      {axis.related && axis.related.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {axis.related.map((r) => (
            <span
              key={r}
              className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[var(--color-panel-2)] border border-[var(--color-border)] text-[var(--color-fg-dim)]"
            >
              {r}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
