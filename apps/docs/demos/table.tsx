"use client";

import { Badge, Table } from "@frontend-recipes/ui";

const rows = [
  { id: "FR-104", recipe: "Button", status: "Stable", uses: 412 },
  { id: "FR-118", recipe: "Input", status: "Stable", uses: 388 },
  { id: "FR-131", recipe: "Tabs", status: "Stable", uses: 96 },
  { id: "FR-140", recipe: "Combobox", status: "Experimental", uses: 12 },
  { id: "FR-152", recipe: "Date picker", status: "Planned", uses: 0 },
];

const toneFor = (status: string): "success" | "warning" | "neutral" =>
  status === "Stable" ? "success" : status === "Experimental" ? "warning" : "neutral";

export function TableBasic(): React.JSX.Element {
  return (
    <Table>
      <Table.Caption>Component usage across the workspace</Table.Caption>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>ID</Table.HeaderCell>
          <Table.HeaderCell>Recipe</Table.HeaderCell>
          <Table.HeaderCell>Status</Table.HeaderCell>
          <Table.HeaderCell numeric>Uses</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.id}>
            <Table.Cell>
              <span className="fr-table__cell--mono">{row.id}</span>
            </Table.Cell>
            <Table.Cell>{row.recipe}</Table.Cell>
            <Table.Cell>
              <Badge size="sm" tone={toneFor(row.status)} dot>
                {row.status}
              </Badge>
            </Table.Cell>
            <Table.Cell numeric>{row.uses.toLocaleString()}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}

export function TableSticky(): React.JSX.Element {
  return (
    <Table stickyHeader scrollable style={{ maxHeight: "14rem", display: "block" }}>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>ID</Table.HeaderCell>
          <Table.HeaderCell>Recipe</Table.HeaderCell>
          <Table.HeaderCell numeric>Uses</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {Array.from({ length: 14 }, (_, index) => (
          <Table.Row key={index}>
            <Table.Cell>
              <span className="fr-table__cell--mono">
                FR-{String(200 + index)}
              </span>
            </Table.Cell>
            <Table.Cell>Recipe {index + 1}</Table.Cell>
            <Table.Cell numeric>{(index + 1) * 37}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}

export function TableSelected(): React.JSX.Element {
  return (
    <Table>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Recipe</Table.HeaderCell>
          <Table.HeaderCell numeric>Uses</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Button</Table.Cell>
          <Table.Cell numeric>412</Table.Cell>
        </Table.Row>
        <Table.Row selected>
          <Table.Cell>Input — selected</Table.Cell>
          <Table.Cell numeric>388</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Tabs</Table.Cell>
          <Table.Cell numeric>96</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  );
}
