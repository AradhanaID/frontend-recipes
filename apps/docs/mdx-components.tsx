import type { MDXComponents } from "mdx/types";
import { CodeBlock } from "./components/CodeBlock";
import { CopySource } from "./components/CopySource";
import { PreviewBlock } from "./components/PreviewBlock";
import { PropsTable } from "./components/PropsTable";
import { TocHeading } from "./components/toc";

// A fenced block reaches MDX as a `code` element with a `language-x` class and
// the source as its child.
interface FencedCode {
  props: {
    className?: string;
    children?: React.ReactNode;
  };
}

function isFencedCode(node: unknown): node is FencedCode {
  if (typeof node !== "object" || node === null) return false;
  if (!("props" in node)) return false;
  const props: unknown = node.props;
  return typeof props === "object" && props !== null && "children" in props;
}

/** The language label off a `language-x` class, defaulting to plain text. */
function languageOf(node: FencedCode): string {
  const className = node.props.className ?? "";
  return className.replace("language-", "") || "text";
}

// Anything not listed here falls back to a plain HTML element styled by
// `.prose` in globals.css.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => <h1 className="page-head__title">{children}</h1>,
    h2: ({ children, className }) => (
      <TocHeading level={2} className={className}>
        {children}
      </TocHeading>
    ),
    h3: ({ children, className }) => (
      <TocHeading level={3} className={className}>
        {children}
      </TocHeading>
    ),
    // A fenced code block arrives as <pre><code className="language-x">.
    // Unwrap it into the docs' own framed, copyable block.
    pre: ({ children }) => {
      if (!isFencedCode(children)) return <pre>{children}</pre>;
      const code = String(children.props.children ?? "").replace(/\n$/, "");
      return <CodeBlock code={code} language={languageOf(children)} />;
    },
    Preview: PreviewBlock,
    PropsTable,
    CopySource,
    ...components,
  };
}
