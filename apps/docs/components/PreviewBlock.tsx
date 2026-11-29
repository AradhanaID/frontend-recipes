import { highlight } from "@/lib/highlight";
import { Preview } from "./Preview";

// A client component cannot await the highlighter, so this server wrapper
// produces the markup at build time and passes it across as a string.
export async function PreviewBlock({
  code,
  language,
  ...rest
}: {
  code?: string;
  language?: string;
} & Omit<React.ComponentProps<typeof Preview>, "code" | "codeHtml">): Promise<
  React.JSX.Element
> {
  const codeHtml =
    code === undefined ? undefined : await highlight(code, language ?? "tsx");

  return (
    <Preview {...rest} code={code} codeHtml={codeHtml} language={language} />
  );
}
