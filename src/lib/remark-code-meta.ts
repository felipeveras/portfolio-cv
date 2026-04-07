type MarkdownNode = {
  type?: string;
  meta?: string;
  data?: Record<string, unknown>;
  children?: MarkdownNode[];
};

function visit(node: MarkdownNode, onVisit: (node: MarkdownNode) => void): void {
  onVisit(node);

  if (!Array.isArray(node.children)) {
    return;
  }

  for (const child of node.children) {
    visit(child, onVisit);
  }
}

export function remarkCodeMeta() {
  return (tree: MarkdownNode): void => {
    visit(tree, (node) => {
      if (node.type !== "code" || !node.meta) {
        return;
      }

      node.data = {
        ...(node.data ?? {}),
        meta: node.meta,
      };
    });
  };
}
