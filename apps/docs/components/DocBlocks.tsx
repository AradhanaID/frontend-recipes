"use client";

import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import type { NavItem } from "@/lib/nav";

// Driven by the same nav array as the sidebar.
export function Pager({
  previous,
  next,
}: {
  previous: NavItem | null;
  next: NavItem | null;
}): React.JSX.Element | null {
  if (!previous && !next) return null;

  return (
    <nav className="pager" aria-label="Pagination">
      {previous ? (
        <Link href={previous.href} className="pager__link">
          <span className="pager__direction">
            <ArrowLeft size={11} aria-hidden="true" />
            Previous
          </span>
          <span className="pager__title">{previous.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={next.href} className="pager__link pager__link--next">
          <span className="pager__direction">
            Next
            <ArrowRight size={11} aria-hidden="true" />
          </span>
          <span className="pager__title">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}

export function Note({
  title,
  tone = "info",
  children,
}: {
  title?: string;
  tone?: "info" | "warn" | "danger";
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <aside
      className={["note", tone !== "info" && `note--${tone}`]
        .filter(Boolean)
        .join(" ")}
    >
      {title ? <div className="note__title">{title}</div> : null}
      {children}
    </aside>
  );
}

/** A paired do / don't block for component guidance. */
export function DoDont({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return <div className="dodont">{children}</div>;
}

export function Do({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <div className="dodont__item dodont__item--do">
      <span className="dodont__label">Do</span>
      {children}
    </div>
  );
}

export function Dont({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <div className="dodont__item dodont__item--dont">
      <span className="dodont__label">Don&rsquo;t</span>
      {children}
    </div>
  );
}
