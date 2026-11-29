"use client";

import { useToc } from "./toc";

// Entries registered while the article rendered, so this is part of the initial
// server-rendered HTML rather than appearing after hydration.
export function Outline(): React.JSX.Element | null {
  const entries = useToc();

  if (entries.length === 0) return null;

  return (
    <nav className="outline" aria-label="On this page">
      <div className="outline__title">On this page</div>
      <ul className="outline__list">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className={
                entry.level === 3
                  ? "outline__link outline__link--sub"
                  : "outline__link"
              }
            >
              {entry.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
