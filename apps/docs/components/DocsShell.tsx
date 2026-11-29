"use client";

import { usePathname } from "next/navigation";
import { getAdjacent, getCurrent, navGroups } from "@/lib/nav";
import { Pager } from "./DocBlocks";
import { Outline } from "./Outline";
import { RailNav } from "./RailNav";
import { TocProvider } from "./toc";

// Client-side so the header, rail, and pager can read the path; the MDX page
// arrives as children. TocProvider renders no DOM, so the layout survives.
export function DocsShell({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  const pathname = usePathname();
  const current = getCurrent(pathname);
  const { previous, next } = getAdjacent(pathname);

  return (
    <div className="shell">
      <aside className="shell__rail site__rail-desktop">
        <RailNav groups={navGroups} />
      </aside>

      <main className="shell__main">
        <div className="shell__content">
          <TocProvider
            outline={
              <div className="shell__outline">
                <Outline />
              </div>
            }
          >
            <article className="shell__article">
              {current ? (
                <header className="page-head">
                  <h1 className="page-head__title">{current.title}</h1>
                  {current.summary ? (
                    <p className="page-head__summary">{current.summary}</p>
                  ) : null}
                </header>
              ) : null}

              <div className="prose">{children}</div>

              <Pager previous={previous} next={next} />
            </article>
          </TocProvider>
        </div>
      </main>
    </div>
  );
}
