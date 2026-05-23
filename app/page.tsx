import Link from "next/link";
import { getAxesByCategory } from "@/lib/content";

export default async function Home() {
  const [business, principles, depth] = await Promise.all([
    getAxesByCategory("business"),
    getAxesByCategory("engineering"),
    getAxesByCategory("depth"),
  ]);

  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-semibold text-white tracking-tight">
          The Impact Axis Playbook
        </h1>
        <p className="mt-3 max-w-3xl text-[var(--color-fg-dim)] leading-relaxed">
          A governing playbook for staff/principal engineers. Three lenses on the work:
          the <strong className="text-white">business axes</strong> the work is graded
          against, the <strong className="text-white">engineering principles</strong> that
          keep systems livable, and the <strong className="text-white">technical bar</strong>
          — depth, systematic thinking, and presentation impact — that proves you operate at
          the industry-standard senior level. Use it to frame proposals, score projects,
          collect interview stories, and benchmark against the industry.
        </p>
      </section>

      <section>
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-semibold text-white">Business Impact Axes</h2>
          <Link href="/axes" className="text-sm no-underline hover:underline">
            See all →
          </Link>
        </div>
        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {business.slice(0, 6).map((a) => (
            <Link
              key={a.slug}
              href={`/axes/${a.slug}`}
              className="no-underline block rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] hover:bg-[var(--color-panel-2)] p-4 transition"
            >
              <h3 className="text-white font-semibold">{a.name}</h3>
              <p className="mt-1 text-sm text-[var(--color-fg-dim)]">{a.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-semibold text-white">Engineering Principles</h2>
          <Link href="/principles" className="text-sm no-underline hover:underline">
            See all →
          </Link>
        </div>
        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {principles.slice(0, 6).map((a) => (
            <Link
              key={a.slug}
              href={`/principles/${a.slug}`}
              className="no-underline block rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] hover:bg-[var(--color-panel-2)] p-4 transition"
            >
              <h3 className="text-white font-semibold">{a.name}</h3>
              <p className="mt-1 text-sm text-[var(--color-fg-dim)]">{a.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-semibold text-white">Technical Bar</h2>
          <Link href="/depth" className="text-sm no-underline hover:underline">
            See all →
          </Link>
        </div>
        <p className="mt-1 text-sm text-[var(--color-fg-dim)] max-w-3xl">
          Depth, systematic thinking, and presentation impact — each bar carries a canon of
          industry-standard references so you can show you are matching the high bar, not
          guessing at it.
        </p>
        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {depth.slice(0, 6).map((a) => (
            <Link
              key={a.slug}
              href={`/depth/${a.slug}`}
              className="no-underline block rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] hover:bg-[var(--color-panel-2)] p-4 transition"
            >
              <h3 className="text-white font-semibold">{a.name}</h3>
              <p className="mt-1 text-sm text-[var(--color-fg-dim)]">{a.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white">Working surfaces</h2>
        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <NavTile href="/portfolio" title="Portfolio" body="Your projects, mapped to axes, with measured impact." />
          <NavTile href="/proposals" title="Proposals" body="Draft & track proposals framed by axis." />
          <NavTile href="/intel" title="Intel" body="Tech-blog digests and startup funding signals." />
          <NavTile href="/stories" title="Stories" body="STAR-format stories for perf reviews & interviews." />
        </div>
      </section>
    </div>
  );
}

function NavTile({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <Link
      href={href}
      className="no-underline block rounded-lg border border-dashed border-[var(--color-border)] bg-[var(--color-panel)] hover:bg-[var(--color-panel-2)] p-4 transition"
    >
      <h3 className="text-white font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-[var(--color-fg-dim)]">{body}</p>
      <span className="mt-2 inline-block text-[10px] uppercase tracking-wider text-[var(--color-accent-warm)]">
        stub · extend me
      </span>
    </Link>
  );
}
