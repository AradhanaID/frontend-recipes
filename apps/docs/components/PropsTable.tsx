export interface PropRow {
  name: string;
  type: string;
  defaultValue?: string;
  required?: boolean;
  description: string;
}

// Rows are plain data defined next to the component page, so the docs stay
// readable and the table stays consistent in shape.
export function PropsTable({
  rows,
  caption,
}: {
  rows: PropRow[];
  caption?: string;
}): React.JSX.Element {
  return (
    <div className="props">
      <table>
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>
                <span className="props__name">{row.name}</span>
                {row.required ? (
                  <span className="props__required" title="Required">
                    *
                  </span>
                ) : null}
              </td>
              <td>
                <span className="props__type">{row.type}</span>
              </td>
              <td>
                {row.defaultValue ? (
                  <span className="props__default">{row.defaultValue}</span>
                ) : (
                  <span className="props__default">—</span>
                )}
              </td>
              <td>{row.description}</td>
            </tr>
          ))}
        </tbody>
        {caption ? <caption className="fr-visually-hidden">{caption}</caption> : null}
      </table>
    </div>
  );
}
