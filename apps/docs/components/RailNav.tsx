"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { Palette } from "@phosphor-icons/react/dist/ssr/Palette";
import { Sparkle } from "@phosphor-icons/react/dist/ssr/Sparkle";
import { Textbox } from "@phosphor-icons/react/dist/ssr/Textbox";
import type { NavGroup } from "@/lib/nav";

type IconComponent = typeof BookOpen;

/* `Partial` makes a title that is not a key visible as `undefined`, which the
   read site handles; a cast would have hidden it. */
const groupIcons: Partial<Record<NavGroup["title"], IconComponent>> = {
  "Getting started": Sparkle,
  Foundations: Palette,
  Components: Textbox,
  Guides: BookOpen,
};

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
      {groups.map((group) => {
        const Icon = groupIcons[group.title] ?? BookOpen;
        return (
          <div className="rail__group" key={group.title}>
            <div className="rail__title">
              <Icon size={13} aria-hidden="true" />
              {group.title}
            </div>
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
        );
      })}
    </nav>
  );
}
