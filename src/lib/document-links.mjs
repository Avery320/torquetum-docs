import { posix } from "node:path";

/** Adapt relative links without changing the source Markdown. */
export default function remarkDocumentLinks(documentSources) {
  return (tree, file) => {
    const filePath = file.path?.replaceAll("\\", "/");
    if (!filePath) return;
    const source = documentSources.find(({ prefix }) => filePath.includes(prefix));
    if (!source) return;
    const { prefix, href } = source;
    const documentPath = filePath.slice(filePath.lastIndexOf(prefix) + prefix.length);

    function visit(node) {
      if (node.type === "link" && !/^(?:[a-z][a-z\d+.-]*:|[/#])/iu.test(node.url)) {
        const match = node.url.match(/^([^?#]+)\.md([?#].*)?$/u);
        if (match) {
          const id = posix.normalize(posix.join(posix.dirname(documentPath), match[1]));
          if (/^[a-z0-9-]+\/[a-z0-9-]+$/u.test(id)) {
            node.url = href(id, match[2] ?? "");
          }
        }
      }
      for (const child of node.children ?? []) visit(child);
    }

    visit(tree);
  };
}
