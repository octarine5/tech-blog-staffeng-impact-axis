export default function Stub({
  title,
  tagline,
  planned,
  contentPath,
  nextStep,
}: {
  title: string;
  tagline: string;
  planned: string[];
  contentPath: string;
  nextStep: string;
}) {
  return (
    <div className="max-w-3xl space-y-6">
      <header>
        <span className="inline-block text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[var(--color-panel-2)] border border-[var(--color-border)] text-[var(--color-accent-warm)]">
          stub
        </span>
        <h1 className="mt-2 text-3xl font-semibold text-white tracking-tight">{title}</h1>
        <p className="mt-2 text-lg text-[var(--color-fg-dim)] leading-relaxed">{tagline}</p>
      </header>

      <section className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-5">
        <h2 className="text-sm uppercase tracking-wider text-[var(--color-accent-warm)]">
          Planned shape
        </h2>
        <ul className="mt-2 space-y-1.5 text-sm list-disc list-inside text-[var(--color-fg)]">
          {planned.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-5">
        <h2 className="text-sm uppercase tracking-wider text-[var(--color-accent-warm)]">
          Content path
        </h2>
        <code className="block mt-2 text-sm">{contentPath}</code>
      </section>

      <section className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-5">
        <h2 className="text-sm uppercase tracking-wider text-[var(--color-accent-warm)]">
          Next step to make this real
        </h2>
        <p className="mt-2 text-sm leading-relaxed">{nextStep}</p>
      </section>
    </div>
  );
}
