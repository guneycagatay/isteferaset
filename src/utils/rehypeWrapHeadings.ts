type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
  [key: string]: unknown;
};

const HEADING_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

const isElement = (node: HastNode): boolean => node?.type === 'element' && typeof node.tagName === 'string';

const isHeadingElement = (node: HastNode): boolean => isElement(node) && HEADING_TAGS.has(node.tagName!);

const isMeaningfulText = (node: HastNode): boolean => node?.type === 'text' && Boolean(String(node.value ?? '').trim());

const shouldStartIntroSection = (node: HastNode): boolean => {
  if (isMeaningfulText(node)) {
    return true;
  }
  if (!isElement(node)) {
    return false;
  }

  // Common top-level content nodes produced by `rehypeRaw`
  const tag = node.tagName!;
  return tag === 'p' || tag === 'ul' || tag === 'ol' || tag === 'blockquote' || tag === 'pre' || tag === 'table' || tag === 'img';
};

const createSection = (firstChild: HastNode): HastNode => ({
  type: 'element',
  tagName: 'section',
  properties: {
    className: ['details-section'],
  },
  children: [firstChild],
});

// Wraps each top-level heading element and the content that follows it into a <section class="details-section">.
// Also boxes "intro" content before the first heading when the source is mostly raw HTML.
export default function rehypeWrapHeadings() {
  return (tree: HastNode) => {
    if (!tree || tree.type !== 'root' || !Array.isArray(tree.children)) {
      return;
    }

    const nextChildren: HastNode[] = [];
    let currentSection: HastNode | null = null;

    for (const node of tree.children) {
      if (isHeadingElement(node)) {
        currentSection = createSection(node);
        nextChildren.push(currentSection);
        continue;
      }

      if (!currentSection && shouldStartIntroSection(node)) {
        currentSection = createSection(node);
        nextChildren.push(currentSection);
        continue;
      }

      if (currentSection) {
        currentSection.children = currentSection.children ?? [];
        currentSection.children.push(node);
      } else {
        nextChildren.push(node);
      }
    }

    tree.children = nextChildren;
  };
}
