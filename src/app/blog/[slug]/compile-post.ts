import type { Root } from "mdast";
import { toString } from "mdast-util-to-string";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/blog/mdx-components";
import styles from "../blog.module.css";

export async function compilePost(source: string) {
  const headings: { id: string; title: string }[] = [];

  // Collect the links and their targets in a single pass through the article.
  function articleLayout() {
    return (tree: Root) => {
      for (const node of tree.children) {
        if (node.type === "heading" && node.depth === 2) {
          const id = `s${headings.length}`;
          headings.push({ id, title: toString(node) });
          node.data = { ...node.data, hProperties: { id, tabIndex: -1 } };
        } else if (node.type === "paragraph" && node.children[0]?.type === "strong"
          && toString(node.children[0]) === "How to avoid this mistake:") {
          node.data = { ...node.data, hProperties: { className: styles.fix } };
        } else if (node.type === "table" && toString(node.children[0]?.children[0]) === "Step") {
          node.data = { ...node.data, hProperties: { className: styles.steps } };
        }
      }
    };
  }

  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: { mdxOptions: { remarkPlugins: [remarkGfm, articleLayout] } },
  });
  return { content, headings };
}
