// Written against `var(--fr-*)`, so every colour is a token that already
// exists, dark mode follows the cascade, and retuning a token retunes it here.

/** Every scope block this theme defines, in one place so the type is exact. */
interface TokenRule {
  scope?: string[];
  settings: {
    foreground?: string;
    background?: string;
    fontStyle?: string;
  };
}

export const frTheme: {
  name: string;
  type: "light";
  colors: Record<string, string>;
  settings: TokenRule[];
} = {
  name: "fr-tokens",
  type: "light",
  colors: {
    "editor.background": "transparent",
    "editor.foreground": "var(--fr-ink)",
  },
  settings: [
    {
      settings: {
        foreground: "var(--fr-ink)",
        background: "transparent",
      },
    },
    {
      // Structure: keywords, storage, operators, punctuation that carries meaning.
      scope: [
        "keyword",
        "storage",
        "storage.type",
        "storage.modifier",
        "keyword.operator",
        "keyword.control",
        "keyword.other",
        "punctuation.definition.tag",
      ],
      settings: { foreground: "var(--fr-accent)" },
    },
    {
      // Literals: strings, template text, and numbers. Strings stay in ink so a
      // block does not carry two competing greens; only keywords are accented.
      scope: [
        "string",
        "string.template",
        "constant.numeric",
        "constant.language",
        "constant.character",
        "punctuation.definition.string",
      ],
      settings: { foreground: "var(--fr-ink)" },
    },
    {
      // Names that are declared: types, classes, functions.
      scope: [
        "entity.name.type",
        "entity.name.class",
        "entity.name.function",
        "support.class",
        "support.type",
        "entity.other.attribute-name",
      ],
      settings: { foreground: "var(--fr-ink)" },
    },
    {
      // CSS properties and HTML attribute names: the thing being set.
      scope: ["support.type.property-name", "meta.object-literal.key", "variable.other.property"],
      settings: { foreground: "var(--fr-ink-muted)" },
    },
    {
      // Commentary recedes. Italic is the one style change, and it is enough.
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "var(--fr-ink-subtle)", fontStyle: "italic" },
    },
    {
      // Diff-style additions and removals, if a block ever shows one.
      scope: ["markup.inserted"],
      settings: { foreground: "var(--fr-success)" },
    },
    {
      scope: ["markup.deleted"],
      settings: { foreground: "var(--fr-danger)" },
    },
    {
      scope: ["invalid", "invalid.illegal"],
      settings: { foreground: "var(--fr-danger)" },
    },
  ],
};
