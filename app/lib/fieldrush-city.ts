export type FieldrushCity = "phoenix" | "bahrain";

export const cityNames = { phoenix: "Phoenix", bahrain: "Bahrain" };
export const cityTitles = {
  phoenix: "Pickup Soccer in Tempe, AZ | Fieldrush",
  bahrain: "Pickup Football in Bahrain | Fieldrush",
};

export const marketCookie = "fieldrush-market";

export function marketCookieOptions(secure: boolean) {
  return {
    path: "/",
    maxAge: 60 * 60 * 24 * 180,
    sameSite: "lax" as const,
    httpOnly: true,
    secure,
  };
}

export function parseFieldrushCity(value: string | null): FieldrushCity | null {
  return value === "phoenix" || value === "bahrain" ? value : null;
}

const cityCenters = {
  phoenix: { latitude: 33.45, longitude: -112.07 },
  bahrain: { latitude: 26.22, longitude: 50.59 }, // Manama
};

function coordinate(raw: string | null, limit: number): number | null {
  const value = raw?.trim();
  if (!value || !/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value)) return null;
  const degrees = Number(value);
  return Math.abs(degrees) <= limit ? degrees : null;
}

function nearestCity(rawLatitude: string | null, rawLongitude: string | null): FieldrushCity | null {
  const latitude = coordinate(rawLatitude, 90);
  const longitude = coordinate(rawLongitude, 180);
  if (latitude === null || longitude === null) return null;

  // A larger cosine means a shorter great-circle distance, including across the date line.
  const radians = Math.PI / 180;
  const cosine = (city: FieldrushCity) => {
    const center = cityCenters[city];
    return Math.sin(latitude * radians) * Math.sin(center.latitude * radians)
      + Math.cos(latitude * radians) * Math.cos(center.latitude * radians)
      * Math.cos((longitude - center.longitude) * radians);
  };
  return cosine("bahrain") > cosine("phoenix") ? "bahrain" : "phoenix";
}

export function resolveFieldrushCity(
  requested: string | null,
  preferred: string | null,
  country: string | null,
  latitude: string | null = null,
  longitude: string | null = null,
): FieldrushCity {
  return parseFieldrushCity(requested)
    ?? parseFieldrushCity(preferred)
    ?? nearestCity(latitude, longitude)
    ?? (country === "BH" ? "bahrain" : "phoenix");
}
