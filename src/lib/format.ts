/** Fills "{name}" placeholders in a translation. */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));

export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(" ");
