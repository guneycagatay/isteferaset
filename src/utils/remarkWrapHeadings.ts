type MdAstNode = {
  type: string;
  depth?: number;
  children?: MdAstNode[];
  data?: any;
  [key: string]: any;
};

const isHeading = (node: MdAstNode) => node?.type === 'heading' && typeof node.depth === 'number';

// Groups each heading and the content that follows it into a single <section class="details-section">.
// This keeps the blog post "boxed" per-section instead of boxing every paragraph.
export default function remarkWrapHeadings() {
  return (tree: MdAstNode) => {
    if (!tree || tree.type !== 'root' || !Array.isArray(tree.children)) {
      return;
    }

    const nextChildren: MdAstNode[] = [];
    let currentSection: MdAstNode | null = null;

    for (const node of tree.children) {
      if (isHeading(node)) {
        currentSection = {
          type: 'container',
          data: {
            hName: 'section',
            hProperties: {
              className: ['details-section'],
            },
          },
          children: [node],
        };
        nextChildren.push(currentSection);
        continue;
      }

      if (currentSection) {
        currentSection.children!.push(node);
      } else {
        // Content before the first heading stays unboxed
        nextChildren.push(node);
      }
    }

    tree.children = nextChildren;
  };
}
