"use client";

import { Button, Card, Badge } from "@frontend-recipes/ui";

export function CardBasic(): React.JSX.Element {
  return (
    <Card style={{ maxWidth: "26rem" }}>
      <Card.Header>
        <h3>A recipe</h3>
        <p className="fr-field__hint">
          Cards are ruled cells: sections divided by full-bleed rules.
        </p>
      </Card.Header>
      <Card.Body>
        <p className="fr-field__hint">
          Use one when the content has a clear beginning, middle, and end — a
          title, some detail, and an action.
        </p>
      </Card.Body>
      <Card.Footer>
        <Button size="sm" variant="primary">
          Open
        </Button>
        <Button size="sm" variant="ghost">
          Dismiss
        </Button>
      </Card.Footer>
    </Card>
  );
}

export function CardWithEyebrow(): React.JSX.Element {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(15rem, 1fr))",
        gap: "var(--fr-space-3)",
      }}
    >
      <Card>
        <Card.Eyebrow>Deploy</Card.Eyebrow>
        <Card.Body>
          <div style={{ fontSize: "var(--fr-text-h2)", fontWeight: 600, letterSpacing: "-0.02em" }}>
            42
          </div>
          <p className="fr-field__hint">Builds this week</p>
        </Card.Body>
      </Card>
      <Card>
        <Card.Eyebrow>Success rate</Card.Eyebrow>
        <Card.Body>
          <div style={{ fontSize: "var(--fr-text-h2)", fontWeight: 600, letterSpacing: "-0.02em" }}>
            99.2%
          </div>
          <p className="fr-field__hint">Last 30 days</p>
        </Card.Body>
      </Card>
    </div>
  );
}

export function CardRaised(): React.JSX.Element {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(15rem, 1fr))",
        gap: "var(--fr-space-5)",
        padding: "var(--fr-space-2)",
      }}
    >
      <Card>
        <Card.Body>
          <Badge size="sm">Flat</Badge>
          <p className="fr-field__hint" style={{ marginTop: "var(--fr-space-2)" }}>
            The default. A 1px rule defines the edge.
          </p>
        </Card.Body>
      </Card>
      <Card raised>
        <Card.Body>
          <Badge size="sm" tone="accent">
            Raised
          </Badge>
          <p className="fr-field__hint" style={{ marginTop: "var(--fr-space-2)" }}>
            A hard 3px offset shadow. No blur.
          </p>
        </Card.Body>
      </Card>
    </div>
  );
}
