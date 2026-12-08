/**
 * Forward geocoding for manual location entry (city / district / state).
 * Open-Meteo's geocoding API is CORS-enabled and needs no key, so the request
 * runs in the farmer's own browser — manual mode therefore works even when GPS
 * permission is blocked, and weather still gets real coordinates.
 */
import { marketDistrictMatches } from "./market-district";

export type GeocodeHit = {
  name: string;
  district: string;
  state: string;
  latitude: number;
  longitude: number;
};

type OpenMeteoGeoResponse = {
  results?: {
    name: string;
    latitude: number;
    longitude: number;
    country_code?: string;
    admin1?: string;
    admin2?: string;
    admin3?: string;
  }[];
};

async function search(query: string): Promise<GeocodeHit[]> {
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", query);
  url.searchParams.set("count", "8");
  url.searchParams.set("language", "en");
  url.searchParams.set("countryCode", "IN");
  url.searchParams.set("format", "json");

  const response = await fetch(url, {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) return [];
  const json = (await response.json()) as OpenMeteoGeoResponse;
  return (json.results ?? [])
    .filter((r) => r.country_code === "IN" && Number.isFinite(r.latitude) && Number.isFinite(r.longitude))
    .map((r) => ({
      name: r.name,
      district: (r.admin2 ?? r.admin3 ?? "").replace(/\s+district$/i, ""),
      state: r.admin1 ?? "",
      latitude: r.latitude,
      longitude: r.longitude,
    }));
}

/**
 * Resolve coordinates for a manually entered place. Tries the most specific
 * query first, then the district. A forecast requires coordinates within the
 * selected area.
 */
export async function geocodePlace(input: {
  city?: string;
  district?: string;
  state?: string;
}): Promise<GeocodeHit | null> {
  const city = input.city?.trim();
  const district = input.district?.trim();
  const state = input.state?.trim();

  const attempts = new Set([city, district || state].filter((v): v is string => Boolean(v)));
  const normalize = (name: string) =>
    name.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase().replace(/&/g, "and");

  for (const attempt of attempts) {
    try {
      const hits = await search(attempt);
      const hit = hits.find((record) =>
        (!state || normalize(record.state) === normalize(state)) &&
        (!district || marketDistrictMatches(normalize(record.district), normalize(district))),
      );
      if (hit) return hit;
    } catch {
      // try the next, less specific query
    }
  }
  return null;
}
