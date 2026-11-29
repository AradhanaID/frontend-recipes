// StyleX is compiled and Vitest runs no such pass, so this stands in for it at
// test time. It does not emulate the cascade or shorthand expansion.
const ID = "__stylexId";

let keyframeCount = 0;

/** A token map: one CSS-variable reference per declared name. */
export function defineVars(
  vars: Record<string, unknown>,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of Object.keys(vars)) {
    out[key] = `var(--stylex-${key})`;
  }
  return out;
}

/** Tag each entry with its own key, so `props` can name it later. */
export function create(
  styles: Record<string, unknown>,
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(styles)) {
    out[name] =
      value && typeof value === "object"
        ? Object.assign(Object.create(null), value, { [ID]: `stylex-${name}` })
        : value;
  }
  return out;
}

export function keyframes(
  _frames: Record<string, Record<string, unknown>>,
): string {
  keyframeCount += 1;
  return `stylex-keyframes-${keyframeCount}`;
}

/** Read the tag `create` wrote, if this is one of its entries. */
function tagOf(style: unknown): string | undefined {
  if (typeof style !== "object" || style === null) return undefined;
  if (!(ID in style)) return undefined;
  const tag = Reflect.get(style, ID);
  return typeof tag === "string" ? tag : undefined;
}

export function props(
  ...styles: unknown[]
): { className: string | undefined; style: undefined } {
  const names = styles
    .map(tagOf)
    .filter((name): name is string => typeof name === "string");
  return {
    className: names.length > 0 ? names.join(" ") : undefined,
    style: undefined,
  };
}

export default { defineVars, create, keyframes, props };
