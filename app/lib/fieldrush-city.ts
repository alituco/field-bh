export type FieldrushCity = "phoenix" | "bahrain";

export const marketCookie = "fieldrush-market";

export function parseFieldrushCity(value: string | null): FieldrushCity | null {
  return value === "phoenix" || value === "bahrain" ? value : null;
}

export function resolveFieldrushCity(
  requested: string | null,
  preferred: string | null,
  country: string | null,
): FieldrushCity {
  return parseFieldrushCity(requested)
    ?? parseFieldrushCity(preferred)
    ?? (country === "BH" ? "bahrain" : "phoenix");
}
