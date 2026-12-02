import type { Metadata } from "next";
import { flavorScript, themeScript } from "@/lib/theme-script";
import "@frontend-recipes/ui/styles.css";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: {
    default: "Frontend Recipes — a UI library with no dependencies",
    template: "%s — Frontend Recipes",
  },
  description:
    "A React UI library with zero runtime dependencies. Every piece is small enough to read, copy, and build yourself.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: flavorScript }} />
        <link
          rel="preload"
          href="/fonts/miranda-sans/miranda-sans-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <div className="site">
          <div className="site__frame">
            <SiteHeader />
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
