import { slugifyTr } from './slugifyTr';

export interface TOCItem {
  id: string;
  title: string;
  level: number;
}

export { slugifyTr };

export const generateTOC = (markdownContent: string): TOCItem[] => {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const htmlHeadingRegex = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi;
  const toc: TOCItem[] = [];
  const seen: Record<string, number> = {};
  let match: RegExpExecArray | null;

  const decodeHtmlEntitiesLite = (input: string) => {
    return input
      .replace(/&nbsp;/g, ' ')
      .replace(/\u00a0/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&#(\d+);/g, (_full, digits) => String.fromCodePoint(Number(digits)));
  };

  const stripHtmlTags = (input: string) => input.replace(/<[^>]+>/g, '');

  const candidates: Array<{ index: number; level: number; title: string }> = [];

  while ((match = headingRegex.exec(markdownContent)) !== null) {
    candidates.push({
      index: match.index,
      level: match[1].length,
      title: match[2].trim(),
    });
  }

  while ((match = htmlHeadingRegex.exec(markdownContent)) !== null) {
    candidates.push({
      index: match.index,
      level: Number(match[1]),
      title: decodeHtmlEntitiesLite(stripHtmlTags(match[2] ?? '')).trim(),
    });
  }

  candidates.sort((a, b) => a.index - b.index);

  for (const candidate of candidates) {
    const level = candidate.level;
    const title = candidate.title;

    const baseId = slugifyTr(title);
    if (!baseId) {
      continue;
    }

    const count = (seen[baseId] ?? 0) + 1;
    seen[baseId] = count;
    const id = count === 1 ? baseId : `${baseId}-${count}`;

    toc.push({
      id,
      title,
      level,
    });
  }

  return toc;
};

export default generateTOC;
