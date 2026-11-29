import * as stylex from "@stylexjs/stylex";
import { cx } from "./cx";

// `stylex.props()` returns `{ className, style }`, so spreading it before
// `className={className}` would drop the generated class rather than add to it.
type StyleArg = stylex.CompiledStyles | false | null | undefined;

export function sx(
  className: string | undefined,
  ...styles: StyleArg[]
): { className: string | undefined; style: React.CSSProperties | undefined } {
  const applied = stylex.props(...styles);
  return {
    className: cx(applied.className, className) || undefined,
    style: applied.style,
  };
}
