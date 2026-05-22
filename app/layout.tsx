import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Impact Axis — Staff/Principal Playbook",
  description:
    "A governing playbook of business and engineering impact axes, case studies, projects, and interview stories.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <Nav />
          <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">{children}</main>
          <footer className="border-t border-[var(--color-border)] py-4 text-sm text-[var(--color-fg-dim)]">
            <div className="max-w-6xl mx-auto px-6">
              impact-axis · governing playbook · edit content in <code>content/</code>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
