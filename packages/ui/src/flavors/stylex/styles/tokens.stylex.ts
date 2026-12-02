import * as stylex from "@stylexjs/stylex";

// Each value is the same custom property the CSS flavor ships, so a token
// override retunes this flavor in dark mode too.
export const tokens = stylex.defineVars({
  /* Surfaces */
  paper: `var(--fr-paper)`,
  surface: `var(--fr-surface)`,
  sunken: `var(--fr-surface-sunken)`,

  /* Ink */
  ink: `var(--fr-ink)`,
  inkMuted: `var(--fr-ink-muted)`,
  inkSubtle: `var(--fr-ink-subtle)`,

  /* Rules */
  rule: `var(--fr-rule)`,
  ruleStrong: `var(--fr-rule-strong)`,
  ruleSoft: `var(--fr-rule-soft)`,

  /* Accent */
  accent: `var(--fr-accent)`,
  accentInk: `var(--fr-accent-ink)`,
  accentSoft: `var(--fr-accent-soft)`,
  accentHover: `var(--fr-accent-hover)`,
  accentBright: `var(--fr-accent-bright)`,

  /* Status */
  danger: `var(--fr-danger)`,
  dangerInk: `var(--fr-danger-ink)`,
  dangerSoft: `var(--fr-danger-soft)`,
  success: `var(--fr-success)`,
  successSoft: `var(--fr-success-soft)`,
  warning: `var(--fr-warning)`,
  warningSoft: `var(--fr-warning-soft)`,

  /* Disabled */
  disabledSurface: `var(--fr-disabled-surface)`,
  disabledInk: `var(--fr-disabled-ink)`,

  /* Spacing — the 4px scale */
  space0: `var(--fr-space-0)`,
  space1: `var(--fr-space-1)`,
  space2: `var(--fr-space-2)`,
  space3: `var(--fr-space-3)`,
  space4: `var(--fr-space-4)`,
  space5: `var(--fr-space-5)`,
  space6: `var(--fr-space-6)`,
  space7: `var(--fr-space-7)`,
  space8: `var(--fr-space-8)`,
  space9: `var(--fr-space-9)`,

  /* Type */
  fontSans: `var(--fr-font-sans)`,
  fontMono: `var(--fr-font-mono)`,
  textMicro: `var(--fr-text-micro)`,
  textSmall: `var(--fr-text-small)`,
  textBody: `var(--fr-text-body)`,
  textH3: `var(--fr-text-h3)`,
  textH2: `var(--fr-text-h2)`,
  textH1: `var(--fr-text-h1)`,
  leadingBody: `var(--fr-leading-body)`,
  leadingHeading: `var(--fr-leading-heading)`,
  trackingMicro: `var(--fr-tracking-micro)`,

  weightRegular: `var(--fr-weight-regular)`,
  weightMedium: `var(--fr-weight-medium)`,
  weightSemibold: `var(--fr-weight-semibold)`,
  weightBold: `var(--fr-weight-bold)`,

  /* Sizing and structure */
  controlSm: `var(--fr-control-sm)`,
  controlMd: `var(--fr-control-md)`,
  controlLg: `var(--fr-control-lg)`,
  ruleWidth: `var(--fr-rule-width)`,
  focusWidth: `var(--fr-focus-width)`,
  focusOffset: `var(--fr-focus-offset)`,
  radius: `var(--fr-radius)`,
  measure: `var(--fr-measure)`,

  /* Motion */
  durationFast: `var(--fr-duration-fast)`,
  durationBase: `var(--fr-duration-base)`,
  ease: `var(--fr-ease)`,

  /* The one shadow, no blur */
  shadowHard: `var(--fr-shadow-hard)`,
  shadowHardSm: `var(--fr-shadow-hard-sm)`,
});
