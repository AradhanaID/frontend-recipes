"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Check } from "@phosphor-icons/react/dist/ssr/Check";
import { LinkSimple } from "@phosphor-icons/react/dist/ssr/LinkSimple";
import { slugify } from "@frontend-recipes/ui";
import { anchorUrl } from "@/lib/anchor";

export interface TocEntry {
  id: string;
  title: string;
  level: 2 | 3;
}

interface TocContextValue {
  entries: TocEntry[];
  register: (entry: TocEntry) => void;
}

const TocContext = createContext<TocContextValue | null>(null);

// Headings register during render and the outline renders after `children`, so
// the list is complete in the initial HTML, with no effect and no page load.
export function TocProvider({
  children,
  outline,
}: {
  children: React.ReactNode;
  outline: React.ReactNode;
}): React.JSX.Element {
  const value = useMemo<TocContextValue>(() => {
    const entries: TocEntry[] = [];
    return {
      entries,
      register: (entry) => {
        if (entries.some((existing) => existing.id === entry.id)) return;
        entries.push(entry);
      },
    };
  }, []);

  return (
    <TocContext.Provider value={value}>
      {children}
      {outline}
    </TocContext.Provider>
  );
}

export function useToc(): TocEntry[] {
  return useContext(TocContext)?.entries ?? [];
}

function useTocRegister(): (entry: TocEntry) => void {
  const context = useContext(TocContext);
  return context?.register ?? (() => {});
}

// The id comes from the same `slugify` the outline links use, so an anchor
// always resolves.
export function TocHeading({
  level,
  children,
  className,
}: {
  level: 2 | 3;
  children: React.ReactNode;
  className?: string;
}): React.JSX.Element {
  const register = useTocRegister();
  const text = flatten(children);
  const id = slugify(text);

  if (text) register({ id, title: text, level });

  const Tag = level === 2 ? "h2" : "h3";
  return (
    <Tag id={id} className={className}>
      {children}
      {text ? <HeadingAnchor id={id} title={text} /> : null}
    </Tag>
  );
}

// The icon sits inside the heading so the link is part of the line rather than a
// floating control; the click copies instead of navigating, because the reader
// already has the page open and usually wants to paste the link elsewhere.
function HeadingAnchor({
  id,
  title,
}: {
  id: string;
  title: string;
}): React.JSX.Element {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    const url = anchorUrl(window.location.href, id);
    window.history.replaceState(null, "", url);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard permission denied; the address bar already carries the anchor.
    }
  }, [id]);

  return (
    <>
      <button
        type="button"
        className="heading-anchor"
        aria-label={`Copy link to ${title}`}
        onClick={copy}
      >
        {copied ? (
          <Check size={12} weight="bold" aria-hidden="true" />
        ) : (
          <LinkSimple size={12} aria-hidden="true" />
        )}
      </button>
      <span className="fr-visually-hidden" role="status">
        {copied ? "Link copied" : ""}
      </span>
    </>
  );
}

/** Reduce arbitrary heading children to the plain text used for the slug. */
function flatten(node: React.ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(flatten).join("");
  if (isElementWithChildren(node)) return flatten(node.props.children);
  return "";
}

// `"props" in node` widens `node` to an untyped `props`, which is the assertion
// this replaces; the guard answers the same question with the narrow type.
function isElementWithChildren(
  node: unknown,
): node is { props: { children?: React.ReactNode } } {
  return (
    typeof node === "object" &&
    node !== null &&
    "props" in node &&
    typeof node.props === "object" &&
    node.props !== null
  );
}
