import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type AxisCategory = "business" | "engineering" | "depth";
export type Horizon = "short" | "medium" | "long";

export interface AxisFrontmatter {
  name: string;
  slug: string;
  category: AxisCategory;
  summary: string;
  horizon: Horizon;
  typical_artifacts?: string[];
  common_pitfalls?: string[];
  related?: string[];
  /** Canonical references — papers, books, talks — that anchor the industry bar. */
  canon?: string[];
}

export interface Axis extends AxisFrontmatter {
  html: string;
  raw: string;
}

const CONTENT_ROOT = path.join(process.cwd(), "content");

async function listMarkdown(dir: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(dir);
    return entries.filter((f) => f.endsWith(".md")).map((f) => path.join(dir, f));
  } catch {
    return [];
  }
}

async function loadAxisFile(file: string): Promise<Axis> {
  const raw = await fs.readFile(file, "utf8");
  const { data, content } = matter(raw);
  const fm = data as AxisFrontmatter;
  const html = await marked.parse(content);
  return { ...fm, html, raw: content };
}

function dirForCategory(category: AxisCategory): string {
  switch (category) {
    case "business":
      return path.join(CONTENT_ROOT, "axes");
    case "engineering":
      return path.join(CONTENT_ROOT, "principles");
    case "depth":
      return path.join(CONTENT_ROOT, "depth");
  }
}

export async function getAxesByCategory(category: AxisCategory): Promise<Axis[]> {
  const files = await listMarkdown(dirForCategory(category));
  const axes = await Promise.all(files.map(loadAxisFile));
  return axes.sort((a, b) => a.name.localeCompare(b.name));
}

export async function getAxis(
  category: AxisCategory,
  slug: string,
): Promise<Axis | null> {
  const file = path.join(dirForCategory(category), `${slug}.md`);
  try {
    return await loadAxisFile(file);
  } catch {
    return null;
  }
}
