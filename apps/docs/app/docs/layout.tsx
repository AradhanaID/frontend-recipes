import { DocsShell } from "@/components/DocsShell";
import "./specimens.css";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return <DocsShell>{children}</DocsShell>;
}
