"use client";

import { useCallback, useState } from "react";
import { Check } from "@phosphor-icons/react/dist/ssr/Check";
import { Copy } from "@phosphor-icons/react/dist/ssr/Copy";

// Isolated so a page with thirty blocks ships one small component, not thirty
// highlighted trees: the block itself is build-time HTML.
export function CopyButton({ code }: { code: string }): React.JSX.Element {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard permission denied; leave the button unchanged.
    }
  }, [code]);

  return (
    <button type="button" className="code__copy" onClick={copy}>
      {copied ? (
        <Check size={12} weight="bold" aria-hidden="true" />
      ) : (
        <Copy size={12} aria-hidden="true" />
      )}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
