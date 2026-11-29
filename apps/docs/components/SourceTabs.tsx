"use client";

import { useCallback, useSyncExternalStore } from "react";
import { CopyButton } from "./CopyButton";
import type { FlavorId, FlavorSource } from "@/lib/source";

export const FLAVOR_STORAGE_KEY = "fr-flavor";

const FLAVOR_IDS = ["css-modules", "tailwind", "stylex"];

// `includes` takes the array's element type while `value` may be any string.
// Widening the array is a smaller lie than casting, and yields a real predicate.
function isFlavorId(value: string | null | undefined): value is FlavorId {
  if (value === null || value === undefined) return false;
  return (FLAVOR_IDS satisfies string[]).includes(value);
}

// `<html data-flavor>` is the state, not a mirror: the head script sets it
// before first paint, so there is nothing for an effect to synchronise.
const listeners = new Set<() => void>();

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function readFlavor(): FlavorId {
  const applied = document.documentElement.dataset.flavor;
  return isFlavorId(applied) ? applied : "css-modules";
}

/** The server has no <html data-flavor>, so it renders the default. */
function readServerFlavor(): FlavorId {
  return "css-modules";
}

function writeFlavor(next: FlavorId): void {
  document.documentElement.dataset.flavor = next;
  try {
    localStorage.setItem(FLAVOR_STORAGE_KEY, next);
  } catch {
    // Storage can be blocked; the choice still applies to this page.
  }
  for (const listener of listeners) listener();
}

// A fieldset of real radios, so keyboard behaviour and grouping come from the
// platform. All three flavors arrive with the page, so switching is instant.
export function SourceTabs({
  flavors,
}: {
  flavors: FlavorSource[];
}): React.JSX.Element {
  const selected = useSyncExternalStore(
    subscribe,
    readFlavor,
    readServerFlavor,
  );

  const select = useCallback((next: FlavorId) => {
    writeFlavor(next);
  }, []);

  const active = flavors.find((flavor) => flavor.id === selected) ?? flavors[0];

  if (!active) return <div className="source" />;

  return (
    <div className="source">
      <fieldset className="flavor">
        <legend className="flavor__legend">Styling</legend>
        <div className="flavor__segments">
          {flavors.map((flavor) => (
            <label
              key={flavor.id}
              className={
                flavor.id === selected
                  ? "flavor__segment flavor__segment--active"
                  : "flavor__segment"
              }
            >
              <input
                type="radio"
                name="fr-flavor"
                value={flavor.id}
                checked={flavor.id === selected}
                onChange={() => select(flavor.id)}
                className="fr-visually-hidden"
              />
              {flavor.label}
            </label>
          ))}
        </div>
      </fieldset>

      <p className="source__requires">Requires: {active.requires}</p>

      <p className="source__lead">{active.lead}</p>

      {active.files.map((file) => (
        <div className="source__file" key={file.target}>
          <div className="source__path">
            <code>{file.target}</code>
          </div>
          <RenderedSource
            code={file.content}
            html={file.html}
            language={file.language}
          />
        </div>
      ))}

      <p className="source__lead">{active.sharedNote}</p>

      {active.shared.map((file) => (
        <details className="source__file" key={file.target}>
          <summary className="source__path">
            <code>{file.target}</code>
          </summary>
          <RenderedSource
            code={file.content}
            html={file.html}
            language={file.language}
          />
        </details>
      ))}

      <p className="source__lead">
        Then import the component from its file. A page that holds state needs{" "}
        <code>&quot;use client&quot;</code>.
      </p>

      {active.wiringCss ? (
        <RenderedSource
          code={active.wiringCss.code}
          html={active.wiringCss.html}
          language="css"
        />
      ) : null}

      <RenderedSource
        code={active.wiring}
        html={active.wiringHtml}
        language="tsx"
      />
    </div>
  );
}

// The `html` is Shiki output from the build; the copy button is the only part
// that needs the browser.
function RenderedSource({
  code,
  html,
  language,
}: {
  code: string;
  html: string;
  language: string;
}): React.JSX.Element {
  return (
    <div className="code" data-lang={language}>
      <div className="code__head">
        <span className="code__lang">{language}</span>
        <CopyButton code={code} />
      </div>
      <div className="code__body" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}