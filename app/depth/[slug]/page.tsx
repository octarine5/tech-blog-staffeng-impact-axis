import Link from "next/link";
import { notFound } from "next/navigation";
import { getAxesByCategory, getAxis } from "@/lib/content";

export async function generateStaticParams() {
  const axes = await getAxesByCategory("depth");
  return axes.map((a) => ({ slug: a.slug }));
}

export default async function DepthPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const axis = await getAxis("depth", slug);
  if (!axis) notFound();

  return (
    <article className="max-w-3xl">
      <div className="text-xs uppercase tracking-wider text-[var(--color-fg-dim)]">
        <Link href="/depth" className="no-underline hover:underline">
          ← Technical Bar
        </Link>
        <span className="mx-2">·</span>
        <span>horizon: {axis.horizon}</span>
      </div>
      <h1 className="mt-2 text-3xl font-semibold text-white tracking-tight">{axis.name}</h1>
      <p className="mt-2 text-lg text-[var(--color-fg-dim)] leading-relaxed">{axis.summary}</p>

      <div className="mt-6 grid sm:grid-cols-2 gap-3">
        {axis.typical_artifacts && axis.typical_artifacts.length > 0 && (
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
            <h2 className="text-xs uppercase tracking-wider text-[var(--color-accent-warm)]">
              Typical artifacts
            </h2>
            <ul className="mt-2 text-sm space-y-1 list-disc list-inside">
              {axis.typical_artifacts.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        )}
        {axis.common_pitfalls && axis.common_pitfalls.length > 0 && (
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
            <h2 className="text-xs uppercase tracking-wider text-[var(--color-accent-warm)]">
              Common pitfalls
            </h2>
            <ul className="mt-2 text-sm space-y-1 list-disc list-inside">
              {axis.common_pitfalls.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {axis.canon && axis.canon.length > 0 && (
        <section className="mt-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
          <h2 className="text-xs uppercase tracking-wider text-[var(--color-accent-warm)]">
            Canon — industry-standard references
          </h2>
          <p className="mt-1 text-xs text-[var(--color-fg-dim)]">
            The references that anchor the bar. Read these so you share the vocabulary the
            field uses.
          </p>
          <ul className="mt-3 text-sm space-y-1 list-disc list-inside">
            {axis.canon.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </section>
      )}

      <div
        className="prose-axis mt-6"
        dangerouslySetInnerHTML={{ __html: axis.html }}
      />

      {axis.related && axis.related.length > 0 && (
        <section className="mt-10 pt-6 border-t border-[var(--color-border)]">
          <h2 className="text-sm uppercase tracking-wider text-[var(--color-fg-dim)]">Related</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {axis.related.map((slug) => (
              <span
                key={slug}
                className="px-2 py-1 rounded bg-[var(--color-panel)] border border-[var(--color-border)] text-sm text-[var(--color-fg-dim)]"
              >
                {slug}
              </span>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
