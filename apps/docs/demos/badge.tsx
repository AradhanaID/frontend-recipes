"use client";

import { Badge } from "@frontend-recipes/ui";

export function BadgeTones(): React.JSX.Element {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--fr-space-2)" }}>
      <Badge>Neutral</Badge>
      <Badge tone="accent">Accent</Badge>
      <Badge tone="success">Success</Badge>
      <Badge tone="warning">Warning</Badge>
      <Badge tone="danger">Danger</Badge>
    </div>
  );
}

export function BadgeWithDot(): React.JSX.Element {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--fr-space-2)" }}>
      <Badge tone="success" dot>
        Live
      </Badge>
      <Badge tone="warning" dot>
        Degraded
      </Badge>
      <Badge tone="danger" dot>
        Down
      </Badge>
    </div>
  );
}

export function BadgeSizes(): React.JSX.Element {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--fr-space-2)",
      }}
    >
      <Badge size="sm" tone="accent">
        Small
      </Badge>
      <Badge size="md" tone="accent">
        Medium
      </Badge>
    </div>
  );
}

export function BadgeInTable(): React.JSX.Element {
  return (
    <table className="fr-table" style={{ maxWidth: "24rem" }}>
      <thead className="fr-table__head">
        <tr>
          <th className="fr-table__cell fr-table__cell--head">Recipe</th>
          <th className="fr-table__cell fr-table__cell--head">Status</th>
        </tr>
      </thead>
      <tbody className="fr-table__body">
        {[
          ["Buttons", "success", "Stable"],
          ["Combobox", "warning", "Experimental"],
          ["Date picker", "neutral", "Planned"],
        ].map(([name, tone, label]) => (
          <tr className="fr-table__row" key={name}>
            <td className="fr-table__cell">{name}</td>
            <td className="fr-table__cell">
              <Badge
                tone={tone as "success" | "warning" | "neutral"}
                size="sm"
                dot
              >
                {label}
              </Badge>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
