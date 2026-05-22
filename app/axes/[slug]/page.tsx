import Link from "next/link";
import { notFound } from "next/navigation";
import { getAxesByCategory, getAxis } from "@/lib/content";

export async function generateStaticParams() {
  const axes = await getAxesByCategory("business");
  return axes.map((a) => ({ slug: a.slug }));
}

export default async function AxisPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const axis = await getAxis("business", slug);
  if (!axis) notFound();

  return (
    <article className="max-w-3xl">
      <div className="text-xs uppercase tracking-wider text-[var(--color-fg-dim)]">
        <Link href="/axes" className="no-underline hover:underline">
          ← Business Impact Axes
        </Link>
        <span className="mx-2">·</span>
        <span>horizon: {axis.horizon}</span>
      </div>
      <h1 className="mt-2 text-3xl font-semibold text-white tracking-tight">{axis.name}</h1>
      <p className="mt-2 text-lg text-[var(--color-fg-dim)] leading-relaxed">{axis.summary}</p>

      <Meta axis={axis} />

      <div
        className="prose-axis mt-6"
        dangerouslySetInnerHTML={{ __html: axis.html }}
      />

      {axis.related && axis.related.length > 0 && (
        <section className="mt-10 pt-6 border-t border-[var(--color-border)]">
          <h2 className="text-sm uppercase tracking-wider text-[var(--color-fg-dim)]">Related</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {axis.related.map((slug) => (
              <Link
                key={slug}
                href={`/axes/${slug}`}
                className="no-underline px-2 py-1 rounded bg-[var(--color-panel)] border border-[var(--color-border)] hover:bg-[var(--color-panel-2)] text-sm"
              >
                {slug}
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

function Meta({ axis }: { axis: Awaited<ReturnType<typeof getAxis>> }) {
  if (!axis) return null;
  const blocks: Array<[string, string[] | undefined]> = [
    ["Typical artifacts", axis.typical_artifacts],
    ["Common pitfalls", axis.common_pitfalls],
  ];
  return (
    <div className="mt-6 grid sm:grid-cols-2 gap-3">
      {blocks.map(([title, items]) =>
        items && items.length > 0 ? (
          <div
            key={title}
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-4"
          >
            <h2 className="text-xs uppercase tracking-wider text-[var(--color-accent-warm)]">
              {title}
            </h2>
            <ul className="mt-2 text-sm text-[var(--color-fg)] space-y-1 list-disc list-inside">
              {items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ) : null,
      )}
    </div>
  );
}
