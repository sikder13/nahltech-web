const MAX_RECIPIENT = 120;
const MAX_PLACE = 80;

function clip(value: string | null, max: number): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

export function campaignParamsFromSearch(
  search: Record<string, string | string[] | undefined>,
): { recipient: string | null; campaignParams: Record<string, string> } {
  const campaignParams: Record<string, string> = {};
  let recipient: string | null = null;

  for (const [key, raw] of Object.entries(search)) {
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (!value) continue;
    if (key === "r") {
      recipient = clip(value, MAX_RECIPIENT);
      continue;
    }
    if (key.startsWith("utm_") || key === "campaign") {
      campaignParams[key.slice(0, 40)] = value.slice(0, 200);
    }
  }

  return { recipient, campaignParams };
}

export function geoFromHeaders(headers: Headers): {
  country: string | null;
  region: string | null;
  city: string | null;
} {
  return {
    country: clip(headers.get("x-vercel-ip-country"), MAX_PLACE),
    region: clip(headers.get("x-vercel-ip-country-region"), MAX_PLACE),
    city: clip(headers.get("x-vercel-ip-city"), MAX_PLACE),
  };
}
