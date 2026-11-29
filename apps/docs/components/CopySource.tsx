import { readComponentSource } from "@/lib/source";
import { SourceTabs } from "./SourceTabs";

// All three flavors are read at build time, so switching costs nothing. The
// instructions describe a `ui/` folder at the project root.
export async function CopySource({
  components,
}: {
  /** Component folder names, e.g. ["Dialog"] or ["Radio", "Button"]. */
  components: string[];
}): Promise<React.JSX.Element> {
  const flavors = await readComponentSource(components);
  return <SourceTabs flavors={flavors} />;
}
