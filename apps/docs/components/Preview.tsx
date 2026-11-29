"use client";

import { useId, useState } from "react";
import { CaretDown } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { CaretUp } from "@phosphor-icons/react/dist/ssr/CaretUp";
import { CopyButton } from "./CopyButton";

export interface PreviewProps {
  /** Headline for the frame, e.g. "Button — variants". */
  label: string;
  /** The live example. Pass a client component, not a function. */
  children: React.ReactNode;
  /** The source shown under the example. Omit to hide the code. */
  code?: string;
  /** The highlighted markup for `code`, produced at build time by the caller. */
  codeHtml?: string;
  language?: string;
  /** Vertical alignment of the example within its stage. */
  align?: "start" | "center";
  /** Paints the faint 16px square grid behind the example. */
  grid?: boolean;
  /** Recesses the stage to the sunken ground instead of white. */
  muted?: boolean;
}

// Code is collapsed by default so a page can show several examples without
// becoming a wall of code.
export function Preview({
  label,
  children,
  code,
  codeHtml,
  language = "tsx",
  align = "start",
  grid = false,
  muted = false,
}: PreviewProps): React.JSX.Element {
  const [showCode, setShowCode] = useState(false);
  const regionId = useId();

  return (
    <div className="preview">
      <div className="preview__head">
        <span className="preview__label">{label}</span>
        {code && codeHtml ? (
          <div className="preview__actions">
            <button
              type="button"
              className="code__copy"
              onClick={() => setShowCode((open) => !open)}
              aria-expanded={showCode}
              aria-controls={regionId}
            >
              {showCode ? "Hide code" : "Show code"}
              {showCode ? (
                <CaretUp size={11} aria-hidden="true" />
              ) : (
                <CaretDown size={11} aria-hidden="true" />
              )}
            </button>
          </div>
        ) : null}
      </div>

      <div
        className={[
          "preview__stage",
          align === "center" && "preview__stage--centered",
          grid && "preview__stage--grid",
          muted && "preview__stage--muted",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </div>

      {code && codeHtml && showCode ? (
        <div className="preview__source" id={regionId}>
          <div className="code" data-lang={language}>
            <div className="code__head">
              <span className="code__lang">{language}</span>
              <CopyButton code={code} />
            </div>
            <div
              className="code__body"
              dangerouslySetInnerHTML={{ __html: codeHtml }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
