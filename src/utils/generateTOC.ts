import { slugifyTr } from './slugifyTr';

export interface TOCItem {
  id: string;
  title: string;
  level: number;
}

export { slugifyTr };

export const generateTOC = (markdownContent: string): TOCItem[] => {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const toc: TOCItem[] = [];
  const seen: Record<string, number> = {};
  let match: RegExpExecArray | null;

  while ((match = headingRegex.exec(markdownContent)) !== null) {
    const level = match[1].length;
    const title = match[2].trim();

    const baseId = slugifyTr(title);
    if (!baseId) continue;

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
