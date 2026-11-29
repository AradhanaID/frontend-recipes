import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { Browser } from "@phosphor-icons/react/dist/ssr/Browser";
import { CaretDown } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { CheckSquare } from "@phosphor-icons/react/dist/ssr/CheckSquare";
import { ChatCircle } from "@phosphor-icons/react/dist/ssr/ChatCircle";
import { RadioButton } from "@phosphor-icons/react/dist/ssr/RadioButton";
import { Rows } from "@phosphor-icons/react/dist/ssr/Rows";
import { Table } from "@phosphor-icons/react/dist/ssr/Table";
import { Tag } from "@phosphor-icons/react/dist/ssr/Tag";
import { TextAlignLeft } from "@phosphor-icons/react/dist/ssr/TextAlignLeft";
import { Textbox } from "@phosphor-icons/react/dist/ssr/Textbox";
import { ToggleLeft } from "@phosphor-icons/react/dist/ssr/ToggleLeft";
import { navGroups } from "@/lib/nav";

/* `Partial` makes a title that is not a key visible as `undefined`, which the
   read site handles; a cast would have hidden it. */
const componentIcons: Partial<Record<string, typeof Tag>> = {
  Badge: Tag,
  Button: Rows,
  Card: Browser,
  Checkbox: CheckSquare,
  Dialog: ChatCircle,
  Input: Textbox,
  Radio: RadioButton,
  Select: CaretDown,
  Switch: ToggleLeft,
  Table: Table,
  Tabs: Browser,
  Textarea: TextAlignLeft,
};

const components =
  navGroups.find((group) => group.title === "Components")?.items ?? [];

export default function HomePage(): React.JSX.Element {
  return (
    <main className="landing">
      <section className="hero">
        <div>
          <h1 className="hero__title">
            A UI library you install by copy and paste.
          </h1>

          <p className="hero__lede">
            Twelve React components with no dependencies, no package to install,
            and no build step. Open a component page, copy its source, paste it
            into your project. It runs.
          </p>

          <div className="hero__actions">
            <Link
              href="/docs"
              className="fr-button fr-button--primary fr-button--lg"
            >
              Read the docs
            </Link>
            <Link
              href="/docs/quick-start"
              className="fr-button fr-button--secondary fr-button--lg"
            >
              Quick start
            </Link>
          </div>
        </div>

        {/* The artifact is the thing the page is about — a component dropped into
          a project — shown, not described. No label strip: the code says what
          it is. */}
        <div className="hero__artifact">
          <pre>
            <code>{`ui/components/Button/
  Button.tsx
  button.css

import { Button } from "../ui/components/Button/Button";`}</code>
          </pre>
          <div className="hero__artifact-note">
            No install. React 19 is the only requirement.
          </div>
        </div>
      </section>

      <section className="index">
        <div className="index__head">
          <h2 className="index__title">Components</h2>
          <span className="index__count">
            {String(components.length).padStart(2, "0")} total
          </span>
        </div>

        <ul className="index__list">
          {components.map((component) => {
            const Icon = componentIcons[component.title] ?? Rows;
            return (
              <li className="index__row" key={component.href}>
                <Link href={component.href} className="index__link">
                  <span className="index__icon" aria-hidden="true">
                    <Icon size={15} />
                  </span>
                  <span className="index__name">{component.title}</span>
                  <span className="index__role">{component.role}</span>
                  <span className="index__arrow" aria-hidden="true">
                    <ArrowUpRight size={14} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <footer className="landing-foot">
        <span>
          No runtime dependencies. Not even this site installs the library to run
          it.
        </span>
        <span>
          <Link href="/docs/principles">Principles</Link>
          {"  ·  "}
          <Link href="/docs/guides/adding-a-component">Contributing</Link>
        </span>
      </footer>
    </main>
  );
}
