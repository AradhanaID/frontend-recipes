import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "./Input/Input";
import { Textarea } from "./Textarea/Textarea";
import { Select } from "./Select/Select";
import { Checkbox } from "./Checkbox/Checkbox";
import { Radio, RadioGroup } from "./Radio/Radio";
import { Switch } from "./Switch/Switch";
import { Button } from "./Button/Button";

describe("Input", () => {
  it("associates its label and hint by id", () => {
    render(<Input label="Workspace" hint="Lowercase only" />);
    const input = screen.getByLabelText("Workspace");
    expect(input).toHaveAccessibleDescription("Lowercase only");
  });

  it("marks the control invalid and announces the error", () => {
    render(<Input label="Email" error="Enter a valid address" />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Enter a valid address");
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid address");
  });

  it("accepts and reports typing", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Input label="Name" onChange={onChange} />);
    await user.type(screen.getByLabelText("Name"), "abc");
    expect(onChange).toHaveBeenCalled();
  });

  it("can be used without a label wrapper", () => {
    render(<Input aria-label="Bare input" />);
    expect(screen.getByLabelText("Bare input").tagName).toBe("INPUT");
  });

  it("does not leak its own props onto the DOM node", () => {
    render(<Input label="Clean" hint="Help" optional />);
    const input = screen.getByRole("textbox", { name: /^Clean/ });
    for (const attribute of ["label", "hint", "error", "optional", "iconstart"]) {
      expect(input.hasAttribute(attribute)).toBe(false);
    }
  });
});

describe("Textarea", () => {
  it("wires label and error like Input", () => {
    render(<Textarea label="Notes" error="Too long" />);
    const textarea = screen.getByLabelText("Notes");
    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea).toHaveAttribute("aria-invalid", "true");
  });
});

describe("Select", () => {
  it("renders options and reports selection", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Select
        label="Framework"
        defaultValue="react"
        onChange={onChange}
        options={[
          { value: "react", label: "React" },
          { value: "vue", label: "Vue" },
        ]}
      />,
    );

    const select = screen.getByLabelText("Framework");
    expect(select).toHaveValue("react");
    await user.selectOptions(select, "vue");
    expect(onChange).toHaveBeenCalled();
    expect(select).toHaveValue("vue");
  });
});

describe("Checkbox", () => {
  it("toggles via its label and exposes the checked state", async () => {
    const user = userEvent.setup();
    render(<Checkbox id="terms" label="Accept terms" />);
    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });

    expect(checkbox).not.toBeChecked();
    await user.click(screen.getByText("Accept terms"));
    expect(checkbox).toBeChecked();
  });

  it("is focusable and toggles with the keyboard", async () => {
    const user = userEvent.setup();
    render(<Checkbox id="kbd" label="Keyboard" />);
    await user.tab();
    expect(screen.getByRole("checkbox")).toHaveFocus();
    await user.keyboard(" ");
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("links its hint and error without an explicit id", () => {
    render(<Checkbox label="Digest" hint="Every Monday" />);
    const box = screen.getByRole("checkbox", { name: "Digest" });
    expect(box).toHaveAccessibleDescription("Every Monday");
  });

  it("associates the label when no id is passed", () => {
    render(<Checkbox label="Auto id" />);
    // The generated id must exist, or htmlFor points at nothing.
    expect(screen.getByRole("checkbox", { name: "Auto id" })).toHaveAttribute("id");
  });
});

describe("RadioGroup", () => {
  it("selects one option and reports the change", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <RadioGroup label="Plan" defaultValue="free" onValueChange={onValueChange}>
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
      </RadioGroup>,
    );

    const free = screen.getByRole("radio", { name: "Free" });
    const pro = screen.getByRole("radio", { name: "Pro" });
    expect(free).toBeChecked();

    await user.click(pro);
    expect(pro).toBeChecked();
    expect(free).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith("pro");
  });

  it("shares one name across its radios", () => {
    render(
      <RadioGroup label="Plan" defaultValue="free" name="plan">
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
      </RadioGroup>,
    );
    expect(screen.getByRole("radio", { name: "Free" })).toHaveAttribute(
      "name",
      "plan",
    );
    expect(screen.getByRole("radio", { name: "Pro" })).toHaveAttribute(
      "name",
      "plan",
    );
  });

  it("disables every option when the group is disabled", () => {
    render(
      <RadioGroup label="Plan" defaultValue="free" disabled>
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
      </RadioGroup>,
    );
    expect(screen.getByRole("radio", { name: "Free" })).toBeDisabled();
    expect(screen.getByRole("radio", { name: "Pro" })).toBeDisabled();
  });
});

describe("Switch", () => {
  it("is exposed as a switch and toggles", async () => {
    const user = userEvent.setup();
    render(<Switch id="wifi" label="Wi-Fi" />);
    const toggle = screen.getByRole("switch", { name: "Wi-Fi" });
    expect(toggle).not.toBeChecked();
    await user.click(toggle);
    expect(toggle).toBeChecked();
  });
});

describe("Button", () => {
  it("defaults to type=button so it never submits a form by accident", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute(
      "type",
      "button",
    );
  });

  it("renders an anchor when given an href", () => {
    render(<Button href="/docs">Docs</Button>);
    const link = screen.getByRole("link", { name: "Docs" });
    expect(link).toHaveAttribute("href", "/docs");
  });

  it("blocks activation while loading", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Saving
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
