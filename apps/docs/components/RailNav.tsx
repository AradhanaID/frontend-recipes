"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavGroup } from "@/lib/nav";

export function RailNav({
  groups,
  onNavigate,
}: {
  groups: NavGroup[];
  onNavigate?: () => void;
}): React.JSX.Element {
  const pathname = usePathname();

  return (
    <nav aria-label="Documentation">
      {groups.map((group) => (
        <div className="rail__group" key={group.title}>
          <div className="rail__title">{group.title}</div>
          <ul className="rail__list">
            {group.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rail__link"
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={onNavigate}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
