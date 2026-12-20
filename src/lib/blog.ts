export type BlogHeading = {
  id: string;
  text: string;
  level: number;
};

const ENTITY_MAP: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&#x27;": "'",
  "&nbsp;": " ",
};

export function stripHtml(value: string) {
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function decodeEntities(value: string) {
  return value.replace(
    /&(?:amp|lt|gt|quot|#39|#x27|nbsp);/g,
    (entity) => ENTITY_MAP[entity] ?? entity,
  );
}

function headingText(value: string) {
  return decodeEntities(
    value
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

export function getReadingTime(content: string) {
  const words = stripHtml(content).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatPostDate(date: string) {
  const normalized = date.includes("T") ? date : `${date}T00:00:00`;
  return new Date(normalized).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function slugifyHeading(value: string) {
  return decodeEntities(stripHtml(value))
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * The blog renderer emits plain HTML without heading ids. Add stable ids so
 * readers can link to sections and the table of contents can scroll correctly.
 */
export function addHeadingIds(html: string) {
  const headings: BlogHeading[] = [];
  const used = new Map<string, number>();

  const withCodeLanguages = html.replace(
    /<figure data-rehype-pretty-code-figure="">([\s\S]*?)<pre\b([^>]*)>/g,
    (match, inner: string, attributes: string) => {
      const language = attributes.match(/data-language="([^"]+)"/)?.[1];
      if (!language) {
        return match;
      }

      return `<figure data-rehype-pretty-code-figure="" data-language="${language}">${inner}<pre${attributes}>`;
    },
  );

  const withScrollableCode = withCodeLanguages.replace(
    /<pre><code>/g,
    '<pre tabindex="0"><code>',
  );

  const withIds = withScrollableCode.replace(
    /<h([2-3])>([\s\S]*?)<\/h\1>/g,
    (_match, level: string, inner: string) => {
      const text = headingText(inner);
      const base = slugifyHeading(text) || "section";
      const count = used.get(base) ?? 0;
      used.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count + 1}`;

      headings.push({ id, text, level: Number(level) });
      return `<h${level} id="${id}">${inner}</h${level}>`;
    },
  );

  return { html: withIds, headings };
}
