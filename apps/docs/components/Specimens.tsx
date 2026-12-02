// Colour values are literals on purpose: a swatch shows the actual hex. The
// token name beside each value is what readers should use.

interface SwatchData {
  name: string;
  token: string;
  light: string;
  dark: string;
  usage: string;
}

const coreSwatches: SwatchData[] = [
  {
    name: "Paper",
    token: "--fr-paper",
    light: "#FFFFFF",
    dark: "#0A0A0A",
    usage: "Page ground",
  },
  {
    name: "Ink",
    token: "--fr-ink",
    light: "#262626",
    dark: "#F5F5F5",
    usage: "Text, control edges",
  },
  {
    name: "Ink muted",
    token: "--fr-ink-muted",
    light: "#525252",
    dark: "#A3A3A3",
    usage: "Body copy, secondary text",
  },
  {
    name: "Ink subtle",
    token: "--fr-ink-subtle",
    light: "#737373",
    dark: "#7A7A7A",
    usage: "Micro-labels, placeholders",
  },
  {
    name: "Sunken",
    token: "--fr-surface-sunken",
    light: "#F5F5F5",
    dark: "#1C1C1C",
    usage: "Inline code, recessed stages",
  },
  {
    name: "Rule",
    token: "--fr-rule",
    light: "#E5E5E5",
    dark: "#3A3A3A",
    usage: "Outlines, section boundaries",
  },
  {
    name: "Rule strong",
    token: "--fr-rule-strong",
    light: "#262626",
    dark: "#F5F5F5",
    usage: "Control edges, hard shadow",
  },
  {
    name: "Rule soft",
    token: "--fr-rule-soft",
    light: "#EDEDED",
    dark: "#2A2A2A",
    usage: "Internal dividers",
  },
];

const accentSwatches: SwatchData[] = [
  {
    name: "Emerald",
    token: "--fr-accent",
    light: "#047857",
    dark: "#34D399",
    usage: "Focus, links, active state",
  },
  {
    name: "Accent soft",
    token: "--fr-accent-soft",
    light: "#ECFDF5",
    dark: "#052E22",
    usage: "Selected fills, badges",
  },
  {
    name: "Accent hover",
    token: "--fr-accent-hover",
    light: "#065F46",
    dark: "#6EE7B7",
    usage: "Hovered links and actions",
  },
  {
    name: "Accent bright",
    token: "--fr-accent-bright",
    light: "#10B981",
    dark: "#34D399",
    usage: "Ornament only — marks, icons, arrows",
  },
];

const statusSwatches: SwatchData[] = [
  {
    name: "Danger",
    token: "--fr-danger",
    light: "#A81F24",
    dark: "#FCA5A5",
    usage: "Destructive actions, errors",
  },
  {
    name: "Success",
    token: "--fr-success",
    light: "#15803D",
    dark: "#86EFAC",
    usage: "Confirmations, positive state",
  },
  {
    name: "Warning",
    token: "--fr-warning",
    light: "#7A5312",
    dark: "#E2B262",
    usage: "Caution, non-blocking",
  },
];

function SwatchGrid({ swatches }: { swatches: SwatchData[] }): React.JSX.Element {
  return (
    <div className="swatches">
      {swatches.map((swatch) => (
        <div className="swatch" key={swatch.token}>
          <div
            className="swatch__chip"
            style={{ background: `var(${swatch.token})` }}
          />
          <div className="swatch__meta">
            <span className="swatch__name">{swatch.name}</span>
            <span className="swatch__token">{swatch.token}</span>
            <span className="swatch__value">
              {swatch.light} / {swatch.dark}
            </span>
            <span className="swatch__value">{swatch.usage}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CoreSwatches(): React.JSX.Element {
  return <SwatchGrid swatches={coreSwatches} />;
}

export function AccentSwatches(): React.JSX.Element {
  return <SwatchGrid swatches={accentSwatches} />;
}

export function StatusSwatches(): React.JSX.Element {
  return <SwatchGrid swatches={statusSwatches} />;
}

const typeRows = [
  { name: "Display", token: "--fr-text-display", size: "56 / 57", cls: "type-display" },
  { name: "Heading 1", token: "--fr-text-h1", size: "40 / 46", cls: "type-h1" },
  { name: "Heading 2", token: "--fr-text-h2", size: "28 / 32", cls: "type-h2" },
  { name: "Heading 3", token: "--fr-text-h3", size: "20 / 23", cls: "type-h3" },
  { name: "Body", token: "--fr-text-body", size: "15 / 24", cls: "type-body" },
  { name: "Small", token: "--fr-text-small", size: "13 / 20", cls: "type-small" },
  { name: "Micro", token: "--fr-text-micro", size: "11 / 13", cls: "type-micro" },
];

export function TypeScale(): React.JSX.Element {
  return (
    <div>
      {typeRows.map((row) => (
        <div className="type-row" key={row.token}>
          <div className="type-row__meta">
            {row.name}
            <br />
            {row.size}
            <br />
            <span style={{ color: "var(--fr-accent)" }}>{row.token}</span>
          </div>
          <div className={`type-row__sample ${row.cls}`}>
            Recipes for interfaces
          </div>
        </div>
      ))}
    </div>
  );
}

const weights = [400, 500, 600, 700];

export function WeightAxis(): React.JSX.Element {
  return (
    <div className="weights">
      {weights.map((weight) => (
        <div className="weight-row" key={weight}>
          <span className="weight-row__label">{weight}</span>
          <span className="weight-row__sample" style={{ fontWeight: weight }}>
            The quick brown fox jumps over the lazy dog
          </span>
        </div>
      ))}
    </div>
  );
}

/** One row of the scale: token name, its rendered size, and the number. */
type SpacingStep = [token: string, label: string, value: number];

const spacingScale: SpacingStep[] = [
  ["--fr-space-1", "4px", 4],
  ["--fr-space-2", "8px", 8],
  ["--fr-space-3", "12px", 12],
  ["--fr-space-4", "16px", 16],
  ["--fr-space-5", "24px", 24],
  ["--fr-space-6", "32px", 32],
  ["--fr-space-7", "48px", 48],
  ["--fr-space-8", "64px", 64],
  ["--fr-space-9", "96px", 96],
];

export function SpacingScale(): React.JSX.Element {
  return (
    <div className="space-scale">
      {spacingScale.map(([token, value, px]) => (
        <div className="space-row" key={token}>
          <span className="space-row__token">{token}</span>
          <span className="space-row__value">{value}</span>
          <div className="space-row__bar" style={{ width: `${px * 2}px` }} />
        </div>
      ))}
    </div>
  );
}

export function RadiusDemo(): React.JSX.Element {
  return (
    <div className="radius-demo">
      <div className="radius-demo__box">--fr-radius: 0</div>
      <button type="button" className="fr-button fr-button--primary">
        Button
      </button>
      <div className="fr-card" style={{ overflow: "hidden" }}>
        <div className="fr-card__header">
          <strong style={{ fontSize: "var(--fr-text-small)" }}>Card</strong>
        </div>
      </div>
      <div className="fr-badge fr-badge--accent">Badge</div>
    </div>
  );
}
