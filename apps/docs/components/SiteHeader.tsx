"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { List } from "@phosphor-icons/react/dist/ssr/List";
import { Moon } from "@phosphor-icons/react/dist/ssr/Moon";
import { Sun } from "@phosphor-icons/react/dist/ssr/Sun";
import { X } from "@phosphor-icons/react/dist/ssr/X";
import { THEME_STORAGE_KEY } from "@/lib/theme-script";
import { navGroups } from "@/lib/nav";
import { FlavorPicker } from "./FlavorPicker";
import { RailNav } from "./RailNav";

type Theme = "light" | "dark";

export function SiteHeader(): React.JSX.Element {
  const pathname = usePathname();
  // The <html> attribute holds the theme. Mirroring it into state would need a
  // setState in an effect and a second render on every mount.
  const [themeOverride, setThemeOverride] = useState<Theme | null>(null);
  const [menuOpenFor, setMenuOpenFor] = useState<string | null>(null);

  // The mobile menu is open only for the route it was opened on, so navigating
  // closes it without an effect.
  const menuOpen = menuOpenFor === pathname;
  // Copy blocks exist only under /docs, so the picker has nothing to act on
  // elsewhere and stays out of the bar there.
  const onDocs = pathname.startsWith("/docs");

  const toggleTheme = () => {
    const current =
      themeOverride ??
      (document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light");
    const next: Theme = current === "dark" ? "light" : "dark";
    setThemeOverride(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private mode — the theme simply will not persist.
    }
  };

  return (
    <>
      <header className="site__bar">
        <Link href="/" className="site__brand">
          {/* The brand text beside it carries the name, so the mark is decorative. */}
          <img
            src="/logo.svg"
            alt=""
            width={160}
            height={136}
            className="site__mark"
          />
          Frontend Recipes
        </Link>

        <div className="site__bar-spacer" />

        <div className="site__bar-links">
          <span className="site__version">v0.1.0</span>
          <Link
            href="/docs"
            className="site__icon-button"
            aria-label="Documentation"
          >
            <BookOpen size={16} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="site__icon-button site__theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle dark theme"
            data-theme-state={themeOverride ?? "system"}
          >
            <span className="site__theme-icon site__theme-icon--light">
              <Moon size={16} aria-hidden="true" />
            </span>
            <span className="site__theme-icon site__theme-icon--dark">
              <Sun size={16} aria-hidden="true" />
            </span>
          </button>
          <button
            type="button"
            className="site__icon-button site__nav-toggle"
            onClick={() => setMenuOpenFor(menuOpen ? null : pathname)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? (
              <X size={16} aria-hidden="true" />
            ) : (
              <List size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {onDocs ? (
        <div className="docs-bar">
          <FlavorPicker />
        </div>
      ) : null}

      {menuOpen ? (
        <div className="mobile-nav__panel" id="mobile-nav">
          <RailNav groups={navGroups} onNavigate={() => setMenuOpenFor(null)} />
        </div>
      ) : null}
    </>
  );
}
