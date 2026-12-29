import { describe, expect, it } from "vitest";

import { campaignParamsFromSearch, geoFromHeaders } from "./open-meta";

describe("law demo open logging helpers", () => {
  it("reads recipient and utm/campaign params and ignores the rest", () => {
    expect(
      campaignParamsFromSearch({
        r: "flint-partner",
        utm_source: "email",
        utm_campaign: "pi-dec30",
        campaign: "wave-1",
        preview: "1",
      }),
    ).toEqual({
      recipient: "flint-partner",
      campaignParams: {
        utm_source: "email",
        utm_campaign: "pi-dec30",
        campaign: "wave-1",
      },
    });
  });

  it("reads coarse Vercel geo headers and never an IP header", () => {
    const headers = new Headers({
      "x-vercel-ip-country": "US",
      "x-vercel-ip-country-region": "IL",
      "x-vercel-ip-city": "Edwardsville",
      "x-forwarded-for": "203.0.113.10",
      "x-real-ip": "203.0.113.10",
    });
    expect(geoFromHeaders(headers)).toEqual({
      country: "US",
      region: "IL",
      city: "Edwardsville",
    });
  });
});
