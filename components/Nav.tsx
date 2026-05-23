import Link from "next/link";

const items = [
  { href: "/", label: "Home" },
  { href: "/axes", label: "Business Axes" },
  { href: "/principles", label: "Eng Principles" },
  { href: "/depth", label: "Technical Bar" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/proposals", label: "Proposals" },
  { href: "/intel", label: "Intel" },
  { href: "/stories", label: "Stories" },
];

export default function Nav() {
  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-panel)]">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-6">
        <Link href="/" className="font-semibold tracking-tight no-underline text-white">
          impact<span className="text-[var(--color-accent)]">·</span>axis
        </Link>
        <nav className="flex flex-wrap gap-4 text-sm text-[var(--color-fg-dim)]">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="hover:text-white no-underline">
              {i.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
