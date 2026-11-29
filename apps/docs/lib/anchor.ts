/** The shareable URL for a heading: the page as it is, with its hash replaced. */
export function anchorUrl(base: string, id: string): string {
  const url = new URL(base);
  url.hash = id;
  return url.href;
}
