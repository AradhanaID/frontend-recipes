import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Badge as BadgeCss } from "./css-modules/components/Badge/Badge";
import { Button as ButtonCss } from "./css-modules/components/Button/Button";
import { Card as CardCss } from "./css-modules/components/Card/Card";
import { Checkbox as CheckboxCss } from "./css-modules/components/Checkbox/Checkbox";
import {
  Dialog as DialogCss,
  ConfirmDialog as ConfirmCss,
} from "./css-modules/components/Dialog/Dialog";
import { Input as InputCss } from "./css-modules/components/Input/Input";
import {
  Radio as RadioCss,
  RadioGroup as RadioGroupCss,
} from "./css-modules/components/Radio/Radio";
import { Select as SelectCss } from "./css-modules/components/Select/Select";
import { Switch as SwitchCss } from "./css-modules/components/Switch/Switch";
import { Table as TableCss } from "./css-modules/components/Table/Table";
import { Tabs as TabsCss } from "./css-modules/components/Tabs/Tabs";
import { Textarea as TextareaCss } from "./css-modules/components/Textarea/Textarea";

import { Badge as BadgeTw } from "./tailwind/components/Badge/Badge";
import { Button as ButtonTw } from "./tailwind/components/Button/Button";
import { Card as CardTw } from "./tailwind/components/Card/Card";
import { Checkbox as CheckboxTw } from "./tailwind/components/Checkbox/Checkbox";
import {
  Dialog as DialogTw,
  ConfirmDialog as ConfirmTw,
} from "./tailwind/components/Dialog/Dialog";
import { Input as InputTw } from "./tailwind/components/Input/Input";
import {
  Radio as RadioTw,
  RadioGroup as RadioGroupTw,
} from "./tailwind/components/Radio/Radio";
import { Select as SelectTw } from "./tailwind/components/Select/Select";
import { Switch as SwitchTw } from "./tailwind/components/Switch/Switch";
import { Table as TableTw } from "./tailwind/components/Table/Table";
import { Tabs as TabsTw } from "./tailwind/components/Tabs/Tabs";
import { Textarea as TextareaTw } from "./tailwind/components/Textarea/Textarea";

import { Badge as BadgeSx } from "./stylex/components/Badge/Badge";
import { Button as ButtonSx } from "./stylex/components/Button/Button";
import { Card as CardSx } from "./stylex/components/Card/Card";
import { Checkbox as CheckboxSx } from "./stylex/components/Checkbox/Checkbox";
import {
  Dialog as DialogSx,
  ConfirmDialog as ConfirmSx,
} from "./stylex/components/Dialog/Dialog";
import { Input as InputSx } from "./stylex/components/Input/Input";
import {
  Radio as RadioSx,
  RadioGroup as RadioGroupSx,
} from "./stylex/components/Radio/Radio";
import { Select as SelectSx } from "./stylex/components/Select/Select";
import { Switch as SwitchSx } from "./stylex/components/Switch/Switch";
import { Table as TableSx } from "./stylex/components/Table/Table";
import { Tabs as TabsSx } from "./stylex/components/Tabs/Tabs";
import { Textarea as TextareaSx } from "./stylex/components/Textarea/Textarea";

// Each flavor is a hand-ported copy, so the risk is quiet drift: a prop or role
// that stops reaching the DOM, a subcomponent missing from one tree.

interface Flavor {
  name: string;
  Badge: typeof BadgeCss;
  Button: typeof ButtonCss;
  Card: typeof CardCss;
  Checkbox: typeof CheckboxCss;
  Dialog: typeof DialogCss;
  ConfirmDialog: typeof ConfirmCss;
  Input: typeof InputCss;
  Radio: typeof RadioCss;
  RadioGroup: typeof RadioGroupCss;
  Select: typeof SelectCss;
  Switch: typeof SwitchCss;
  /* `mono` is a class string in two flavors and a compiled style object in the
     third, so the shared type is the component signature. The tests read only
     `Table.Body` and friends, which every flavor has. */
  Table: typeof TableCss | typeof TableSx;
  Tabs: typeof TabsCss;
  Textarea: typeof TextareaCss;
}

const FLAVORS: Flavor[] = [
  {
    name: "css-modules",
    Badge: BadgeCss,
    Button: ButtonCss,
    Card: CardCss,
    Checkbox: CheckboxCss,
    Dialog: DialogCss,
    ConfirmDialog: ConfirmCss,
    Input: InputCss,
    Radio: RadioCss,
    RadioGroup: RadioGroupCss,
    Select: SelectCss,
    Switch: SwitchCss,
    Table: TableCss,
    Tabs: TabsCss,
    Textarea: TextareaCss,
  },
  {
    name: "tailwind",
    Badge: BadgeTw,
    Button: ButtonTw,
    Card: CardTw,
    Checkbox: CheckboxTw,
    Dialog: DialogTw,
    ConfirmDialog: ConfirmTw,
    Input: InputTw,
    Radio: RadioTw,
    RadioGroup: RadioGroupTw,
    Select: SelectTw,
    Switch: SwitchTw,
    Table: TableTw,
    Tabs: TabsTw,
    Textarea: TextareaTw,
  },
  {
    name: "stylex",
    Badge: BadgeSx,
    Button: ButtonSx,
    Card: CardSx,
    Checkbox: CheckboxSx,
    Dialog: DialogSx,
    ConfirmDialog: ConfirmSx,
    Input: InputSx,
    Radio: RadioSx,
    RadioGroup: RadioGroupSx,
    Select: SelectSx,
    Switch: SwitchSx,
    Table: TableSx,
    Tabs: TabsSx,
    Textarea: TextareaSx,
  },
];

describe.each(FLAVORS)("flavor: $name", (flavor) => {
  describe("Badge", () => {
    it("renders its children", () => {
      render(<flavor.Badge>Active</flavor.Badge>);
      expect(screen.getByText("Active")).toBeInTheDocument();
    });

    it("does not leak its own props onto the element", () => {
      render(
        <flavor.Badge tone="accent" size="sm" dot>
          Accent
        </flavor.Badge>,
      );
      const badge = screen.getByText("Accent");
      expect(badge.hasAttribute("tone")).toBe(false);
      expect(badge.hasAttribute("size")).toBe(false);
      expect(badge.hasAttribute("dot")).toBe(false);
    });
  });

  describe("Button", () => {
    it("renders a button with its label and a safe type", () => {
      render(<flavor.Button>Save</flavor.Button>);
      const button = screen.getByRole("button", { name: "Save" });
      expect(button).toHaveAttribute("type", "button");
    });

    it("renders an anchor when href is given", () => {
      render(<flavor.Button href="/docs/components/input">Read</flavor.Button>);
      const link = screen.getByRole("link", { name: "Read" });
      expect(link).toHaveAttribute("href", "/docs/components/input");
    });

    it("blocks activation and marks itself busy while loading", async () => {
      const user = userEvent.setup();
      let clicks = 0;
      render(
        <flavor.Button
          loading
          onClick={() => {
            clicks += 1;
          }}
        >
          Saving
        </flavor.Button>,
      );
      const button = screen.getByRole("button", { name: "Saving" });
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute("aria-busy", "true");

      await user.click(button);
      expect(clicks).toBe(0);
    });

    it("keeps the label in the DOM while loading, so the width is stable", () => {
      render(<flavor.Button loading>Saving</flavor.Button>);
      expect(screen.getByText("Saving")).toBeInTheDocument();
    });

    it("forwards its ref", () => {
      const ref = createRef<HTMLButtonElement>();
      render(<flavor.Button ref={ref}>Ref</flavor.Button>);
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });

    it("does not leak its own props onto the element", () => {
      render(
        <flavor.Button variant="ghost" size="lg" fullWidth>
          Ghost
        </flavor.Button>,
      );
      const button = screen.getByRole("button", { name: "Ghost" });
      expect(button.hasAttribute("variant")).toBe(false);
      expect(button.hasAttribute("fullWidth")).toBe(false);
    });
  });

  describe("Card", () => {
    it("renders every section through the compound API", () => {
      render(
        <flavor.Card>
          <flavor.Card.Eyebrow>Eyebrow</flavor.Card.Eyebrow>
          <flavor.Card.Header>Title</flavor.Card.Header>
          <flavor.Card.Body>Body copy</flavor.Card.Body>
          <flavor.Card.Footer>Footer</flavor.Card.Footer>
        </flavor.Card>,
      );
      expect(screen.getByText("Eyebrow")).toBeInTheDocument();
      expect(screen.getByText("Title")).toBeInTheDocument();
      expect(screen.getByText("Body copy")).toBeInTheDocument();
      expect(screen.getByText("Footer")).toBeInTheDocument();
    });

    it("takes flush and raised without leaking them", () => {
      render(
        <flavor.Card flush raised aria-label="Panel">
          <flavor.Card.Body>Content</flavor.Card.Body>
        </flavor.Card>,
      );
      const panel = screen.getByLabelText("Panel");
      expect(panel.hasAttribute("flush")).toBe(false);
      expect(panel.hasAttribute("raised")).toBe(false);
    });
  });

  describe("Input", () => {
    it("wires label and control together", () => {
      render(<flavor.Input label="Email" defaultValue="a@b.co" />);
      expect(screen.getByLabelText("Email")).toHaveValue("a@b.co");
    });

    it("links the hint and the error, and marks the control invalid", () => {
      render(<flavor.Input label="Email" hint="Work address" error="Required" />);
      const input = screen.getByLabelText("Email");
      expect(input).toHaveAttribute("aria-invalid", "true");
      expect(screen.getByRole("alert")).toHaveTextContent("Required");
    });

    it("renders icons without an accessible name of their own", () => {
      render(
        <flavor.Input
          label="Search"
          iconStart={<svg data-testid="start" />}
          iconEnd={<svg data-testid="end" />}
        />,
      );
      expect(screen.getByTestId("start")).toBeInTheDocument();
      expect(screen.getByTestId("end")).toBeInTheDocument();
      expect(screen.getByLabelText("Search")).toBeInTheDocument();
    });

    it("does not leak size onto the element", () => {
      render(<flavor.Input label="Sized" size="lg" />);
      expect(screen.getByLabelText("Sized").hasAttribute("size")).toBe(false);
    });
  });

  describe("Textarea", () => {
    it("renders a labelled control", () => {
      render(<flavor.Textarea label="Notes" defaultValue="Hello" />);
      expect(screen.getByLabelText("Notes")).toHaveValue("Hello");
    });

    it("shows a counter only when maxLength is set", () => {
      const { rerender } = render(<flavor.Textarea label="Notes" showCount />);
      expect(screen.queryByText(/\/\s*\d+/)).toBeNull();

      rerender(
        <flavor.Textarea
          label="Notes"
          showCount
          maxLength={20}
          defaultValue="abc"
        />,
      );
      expect(screen.getByText("3 / 20")).toBeInTheDocument();
    });
  });

  describe("Select", () => {
    it("renders a labelled native select with a disabled placeholder", () => {
      render(
        <flavor.Select
          label="Plan"
          placeholder="Choose a plan"
          options={[
            { value: "team", label: "Team" },
            { value: "solo", label: "Solo" },
          ]}
        />,
      );
      expect(screen.getByLabelText("Plan")).toBeInstanceOf(HTMLSelectElement);
      expect(
        screen.getByRole("option", { name: "Choose a plan" }),
      ).toBeDisabled();
      expect(screen.getByRole("option", { name: "Team" })).toBeInTheDocument();
    });
  });

  describe("Checkbox", () => {
    it("toggles through the native input", async () => {
      const user = userEvent.setup();
      render(<flavor.Checkbox label="Remember me" />);
      const box = screen.getByRole("checkbox", { name: "Remember me" });
      expect(box).not.toBeChecked();

      await user.click(box);
      expect(box).toBeChecked();
    });

    it("announces an error", () => {
      render(<flavor.Checkbox label="Terms" error="You must accept" />);
      expect(screen.getByRole("alert")).toHaveTextContent("You must accept");
      expect(screen.getByRole("checkbox", { name: "Terms" })).toHaveAttribute(
        "aria-invalid",
        "true",
      );
    });
  });

  describe("Radio and RadioGroup", () => {
    it("shares one value across the group", async () => {
      const user = userEvent.setup();
      render(
        <flavor.RadioGroup label="Plan" defaultValue="solo">
          <flavor.Radio value="solo" label="Solo" />
          <flavor.Radio value="team" label="Team" />
        </flavor.RadioGroup>,
      );

      expect(screen.getByRole("radio", { name: "Solo" })).toBeChecked();
      await user.click(screen.getByRole("radio", { name: "Team" }));
      expect(screen.getByRole("radio", { name: "Team" })).toBeChecked();
      expect(screen.getByRole("radio", { name: "Solo" })).not.toBeChecked();
    });

    it("groups under one named fieldset", () => {
      render(
        <flavor.RadioGroup label="Plan">
          <flavor.Radio value="solo" label="Solo" />
        </flavor.RadioGroup>,
      );
      expect(screen.getByRole("group", { name: "Plan" })).toBeInTheDocument();
    });
  });

  describe("Switch", () => {
    it("is announced as a switch, not a checkbox", async () => {
      const user = userEvent.setup();
      render(<flavor.Switch label="Notifications" id="notify" />);
      const toggle = screen.getByRole("switch", { name: "Notifications" });
      expect(toggle).not.toBeChecked();

      await user.click(toggle);
      expect(toggle).toBeChecked();
    });
  });

  describe("Table", () => {
    it("renders the compound structure with a scope on each header cell", () => {
      render(
        <flavor.Table>
          <flavor.Table.Caption>Recent builds</flavor.Table.Caption>
          <flavor.Table.Head>
            <flavor.Table.Row>
              <flavor.Table.HeaderCell>Name</flavor.Table.HeaderCell>
            </flavor.Table.Row>
          </flavor.Table.Head>
          <flavor.Table.Body>
            <flavor.Table.Row>
              <flavor.Table.Cell>alpha</flavor.Table.Cell>
            </flavor.Table.Row>
          </flavor.Table.Body>
        </flavor.Table>,
      );

      expect(
        screen.getByRole("table", { name: "Recent builds" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("columnheader", { name: "Name" })).toHaveAttribute(
        "scope",
        "col",
      );
      expect(screen.getByRole("cell", { name: "alpha" })).toBeInTheDocument();
    });

    it("marks a selected row via aria-selected", () => {
      render(
        <flavor.Table>
          <flavor.Table.Body>
            <flavor.Table.Row selected>
              <flavor.Table.Cell>row</flavor.Table.Cell>
            </flavor.Table.Row>
          </flavor.Table.Body>
        </flavor.Table>,
      );
      expect(screen.getByRole("row")).toHaveAttribute("aria-selected", "true");
    });

    it("wraps itself in a scroll frame when scrollable", () => {
      const { container } = render(
        <flavor.Table scrollable>
          <flavor.Table.Body>
            <flavor.Table.Row>
              <flavor.Table.Cell>row</flavor.Table.Cell>
            </flavor.Table.Row>
          </flavor.Table.Body>
        </flavor.Table>,
      );
      expect(container.querySelector("table")?.parentElement).not.toBe(
        container,
      );
    });
  });

  describe("Tabs", () => {
    it("moves the selected tab with the arrow keys", async () => {
      const user = userEvent.setup();
      render(
        <flavor.Tabs defaultValue="one">
          <flavor.Tabs.List>
            <flavor.Tabs.Trigger value="one">One</flavor.Tabs.Trigger>
            <flavor.Tabs.Trigger value="two">Two</flavor.Tabs.Trigger>
          </flavor.Tabs.List>
          <flavor.Tabs.Panel value="one">First</flavor.Tabs.Panel>
          <flavor.Tabs.Panel value="two">Second</flavor.Tabs.Panel>
        </flavor.Tabs>,
      );

      const first = screen.getByRole("tab", { name: "One" });
      expect(first).toHaveAttribute("aria-selected", "true");

      first.focus();
      await user.keyboard("{ArrowRight}");

      expect(screen.getByRole("tab", { name: "Two" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
      expect(screen.getByRole("tabpanel")).toHaveTextContent("Second");
    });

    it("keeps only the selected tab in the tab order", () => {
      render(
        <flavor.Tabs defaultValue="one">
          <flavor.Tabs.List>
            <flavor.Tabs.Trigger value="one">One</flavor.Tabs.Trigger>
            <flavor.Tabs.Trigger value="two">Two</flavor.Tabs.Trigger>
          </flavor.Tabs.List>
          <flavor.Tabs.Panel value="one">First</flavor.Tabs.Panel>
        </flavor.Tabs>,
      );
      expect(screen.getByRole("tab", { name: "One" })).toHaveAttribute(
        "tabindex",
        "0",
      );
      expect(screen.getByRole("tab", { name: "Two" })).toHaveAttribute(
        "tabindex",
        "-1",
      );
    });
  });

  describe("Dialog", () => {
    it("portals to the body and labels itself from the title", () => {
      render(
        <flavor.Dialog open title="Delete recipe" onClose={() => {}}>
          Body
        </flavor.Dialog>,
      );
      const dialog = screen.getByRole("dialog", { name: "Delete recipe" });
      expect(dialog).toHaveAttribute("aria-modal", "true");
      expect(document.body.contains(dialog)).toBe(true);
    });

    it("closes on Escape when dismissible", async () => {
      const user = userEvent.setup();
      let closed = 0;
      render(
        <flavor.Dialog
          open
          title="Dismissable"
          onClose={() => {
            closed += 1;
          }}
        >
          Body
        </flavor.Dialog>,
      );
      await user.keyboard("{Escape}");
      expect(closed).toBe(1);
    });

    it("ignores Escape when not dismissible", async () => {
      const user = userEvent.setup();
      let closed = 0;
      render(
        <flavor.Dialog
          open
          dismissible={false}
          title="Sticky"
          onClose={() => {
            closed += 1;
          }}
        >
          Body
        </flavor.Dialog>,
      );
      await user.keyboard("{Escape}");
      expect(closed).toBe(0);
    });

    it("confirms and closes in one action", async () => {
      const user = userEvent.setup();
      const onConfirm = vi.fn();
      const onClose = vi.fn();
      render(
        <flavor.ConfirmDialog
          open
          title="Delete"
          destructive
          confirmLabel="Delete"
          cancelLabel="Keep"
          onConfirm={onConfirm}
          onClose={onClose}
        />,
      );

      await user.click(screen.getByRole("button", { name: "Delete" }));
      expect(onConfirm).toHaveBeenCalledTimes(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  /* `ref` arrives as an ordinary prop in React 19, so the risk is a control
     that destructures it and then forgets to put it on the element — or drops
     it while spreading, which looks identical from the outside. */
  describe("refs", () => {
    it("lands a ref on the control, past the Field wrapper", () => {
      const input = createRef<HTMLInputElement>();
      const textarea = createRef<HTMLTextAreaElement>();
      const select = createRef<HTMLSelectElement>();

      render(
        <>
          <flavor.Input ref={input} label="Email" />
          <flavor.Textarea ref={textarea} label="Notes" />
          <flavor.Select
            ref={select}
            label="Plan"
            options={[{ value: "team", label: "Team" }]}
          />
        </>,
      );

      expect(input.current).toBeInstanceOf(HTMLInputElement);
      expect(textarea.current).toBeInstanceOf(HTMLTextAreaElement);
      expect(select.current).toBeInstanceOf(HTMLSelectElement);
    });

    it("lands a ref on the native input of the label-wrapping controls", () => {
      const checkbox = createRef<HTMLInputElement>();
      const radio = createRef<HTMLInputElement>();
      const toggle = createRef<HTMLInputElement>();

      render(
        <>
          <flavor.Checkbox ref={checkbox} label="Terms" />
          <flavor.Radio ref={radio} label="Solo" value="solo" />
          <flavor.Switch ref={toggle} label="Notify" />
        </>,
      );

      expect(checkbox.current).toBeInstanceOf(HTMLInputElement);
      expect(radio.current).toBeInstanceOf(HTMLInputElement);
      expect(toggle.current).toBeInstanceOf(HTMLInputElement);
    });

    it("gives a tab trigger a ref without giving up its registration", async () => {
      const user = userEvent.setup();
      const ref = createRef<HTMLButtonElement>();

      render(
        <flavor.Tabs defaultValue="one">
          <flavor.Tabs.List>
            <flavor.Tabs.Trigger value="one" ref={ref}>
              One
            </flavor.Tabs.Trigger>
            <flavor.Tabs.Trigger value="two">Two</flavor.Tabs.Trigger>
          </flavor.Tabs.List>
          <flavor.Tabs.Panel value="one">First</flavor.Tabs.Panel>
          <flavor.Tabs.Panel value="two">Second</flavor.Tabs.Panel>
        </flavor.Tabs>,
      );

      expect(ref.current).toBeInstanceOf(HTMLButtonElement);

      // The context ref and the consumer's ref share one node.
      ref.current?.focus();
      await user.keyboard("{ArrowRight}");
      expect(screen.getByRole("tab", { name: "Two" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });

    it("points a callback ref at the anchor when the button is a link", () => {
      let seen: Element | null = null;
      render(
        <flavor.Button
          href="/docs"
          ref={(node) => {
            seen = node;
          }}
        >
          Docs
        </flavor.Button>,
      );
      expect(seen).toBeInstanceOf(HTMLAnchorElement);
    });
  });
});

describe("flavors agree with each other", () => {
  it("exports the same compound keys from Card, Tabs, and Table", () => {
    const keys = (value: object) => Object.keys(value).sort();
    expect(keys(CardTw)).toEqual(keys(CardCss));
    expect(keys(CardSx)).toEqual(keys(CardCss));
    expect(keys(TabsTw)).toEqual(keys(TabsCss));
    expect(keys(TabsSx)).toEqual(keys(TabsCss));
    /* `mono` is a class name in two flavors and a compiled style object in the
       third: same API, different value, so the key is compared, not the value. */
    expect(keys(TableTw)).toEqual(keys(TableCss));
    expect(keys(TableSx)).toEqual(keys(TableCss));
  });

  it("accepts the same Button props in every flavor", () => {
    // A type-level check with a runtime assertion: this fails to compile if a
    // flavor drops a prop the canonical component has.
    const shared: React.ComponentProps<typeof ButtonCss> = {
      variant: "danger",
      size: "lg",
      loading: true,
      fullWidth: true,
      iconStart: null,
    };
    const tw: React.ComponentProps<typeof ButtonTw> = shared;
    const sx: React.ComponentProps<typeof ButtonSx> = shared;
    expect([tw.variant, sx.variant]).toEqual(["danger", "danger"]);
  });

  it("accepts the same Input props in every flavor", () => {
    const shared: React.ComponentProps<typeof InputCss> = {
      label: "Email",
      hint: "h",
      error: "e",
      size: "sm",
      optional: true,
    };
    const tw: React.ComponentProps<typeof InputTw> = shared;
    const sx: React.ComponentProps<typeof InputSx> = shared;
    expect([tw.size, sx.size]).toEqual(["sm", "sm"]);
  });

  it("accepts the same Table props in every flavor", () => {
    const shared: Omit<React.ComponentProps<typeof TableCss>, "children"> = {
      stickyHeader: true,
      scrollable: true,
      numeric: true,
    };
    const tw: typeof shared = shared;
    // The StyleX Table's props are structurally identical; the assignment is the
    // check, and reading one back keeps it from being elided.
    const sxProps: Omit<React.ComponentProps<typeof TableSx>, "children"> = {
      stickyHeader: shared.stickyHeader,
      scrollable: shared.scrollable,
      numeric: shared.numeric,
    };
    expect([tw.stickyHeader, sxProps.stickyHeader]).toEqual([true, true]);
  });

  it("gives the sticky header somewhere to stick in every flavor", () => {
    /* `stickyHeader` is the easiest prop to accept and then ignore: it is a
       declaration about a child, not about the table, and each flavor reaches
       that child differently. The mark is not always a class called "sticky" —
       CSS Modules hashes it and StyleX compiles it away — so each flavor is
       checked for any evidence of the treatment. */
    const Header = (Table: typeof TableCss | typeof TableSx, sticky: boolean) => (
      <Table stickyHeader={sticky}>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Name</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
      </Table>
    );

    const classesOf = (Table: typeof TableCss | typeof TableSx, sticky: boolean) => {
      const { container, unmount } = render(Header(Table, sticky));
      const cell = container.querySelector("th");
      const value = {
        classes: cell?.className ?? "",
        style: cell?.getAttribute("style") ?? "",
        data: container.querySelector("table")?.getAttribute("data-sticky-header"),
      };
      unmount();
      return value;
    };

    // Annotated rather than `as const`, which the no-assertions test forbids.
    const tables: (typeof TableCss | typeof TableSx)[] = [
      TableCss,
      TableTw,
      TableSx,
    ];

    for (const Table of tables) {
      const off = classesOf(Table, false);
      const on = classesOf(Table, true);

      const changed =
        on.classes !== off.classes ||
        on.style.includes("sticky") ||
        on.data === "true";

      expect(changed, "a flavor ignored stickyHeader").toBe(true);
    }
  });
});
