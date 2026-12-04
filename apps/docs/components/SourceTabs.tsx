"use client";

import { useStore } from "zustand";
import { flavorStore } from "@/lib/flavor-store";
import type { FlavorSource } from "@/lib/source";
import { CopyButton } from "./CopyButton";

// The picker lives in the site header, so this block only reads the shared
// choice. All three flavors arrive with the page, so switching is instant.
export function SourceTabs({
  flavors,
}: {
  flavors: FlavorSource[];
}): React.JSX.Element {
  const selected = useStore(flavorStore, (state) => state.flavor);

  const active = flavors.find((flavor) => flavor.id === selected) ?? flavors[0];

  if (!active) return <div className="source" />;

  return (
    <div className="source">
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
