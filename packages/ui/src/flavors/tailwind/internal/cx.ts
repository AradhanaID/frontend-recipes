export type ClassValue = string | false | null | undefined;

// The only part of `clsx` this library needs, without the dependency.
export function cx(...values: ClassValue[]): string {
  const out: string[] = [];
  for (const value of values) {
    if (value) out.push(value);
  }
  return out.join(" ");
}
