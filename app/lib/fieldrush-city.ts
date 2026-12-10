export type FieldrushCity = "phoenix" | "bahrain";

export function parseFieldrushCity(value: string | null): FieldrushCity | null {
  return value === "phoenix" || value === "bahrain" ? value : null;
}

export function initialFieldrushCity(
  search: string,
  saved: string | null,
  timezone: string,
): FieldrushCity {
  return parseFieldrushCity(new URLSearchParams(search).get("city"))
    ?? parseFieldrushCity(saved)
    ?? (timezone === "Asia/Bahrain" ? "bahrain" : "phoenix");
}
