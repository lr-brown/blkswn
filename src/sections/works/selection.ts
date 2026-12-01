import type { PortfolioEntry, WorkSelection } from ".";

const PREFIX = "#works/";

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const entrySlug = (entry: PortfolioEntry) =>
  slugify(entry.kind === "employer" ? entry.companyName : entry.projectTitle);

/** e.g. `#works/squarespace/layers-panel` or `#works/ourcampus`. */
export const selectionToHash = (
  entries: PortfolioEntry[],
  { workIndex, subIndex }: WorkSelection,
) => {
  const entry = entries[workIndex];
  const parts = [entrySlug(entry)];
  if (entry.kind === "employer" && subIndex !== undefined) {
    parts.push(slugify(entry.projects[subIndex].projectTitle));
  }
  return PREFIX + parts.join("/");
};

/** Returns null when the hash isn't a works link or matches nothing. */
export const hashToSelection = (
  entries: PortfolioEntry[],
  hash: string,
): WorkSelection | null => {
  if (!hash.startsWith(PREFIX)) return null;
  const [entrySlugPart, subSlug] = hash.slice(PREFIX.length).split("/");
  const workIndex = entries.findIndex((e) => entrySlug(e) === entrySlugPart);
  if (workIndex === -1) return null;

  const entry = entries[workIndex];
  if (entry.kind !== "employer") return { workIndex };

  const found = entry.projects.findIndex(
    (p) => slugify(p.projectTitle) === subSlug,
  );
  return { workIndex, subIndex: found === -1 ? 0 : found };
};
