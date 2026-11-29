"use client";

import { createContext, useContext, useMemo } from "react";
import { slugify } from "@frontend-recipes/ui";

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
    </Tag>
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
