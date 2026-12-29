import { beforeEach, describe, expect, it, vi } from "vitest";

const insert = vi.fn();
const checkLimit = vi.fn();

vi.mock("@/lib/supabase/server", () => ({
  supabaseAdmin: { from: () => ({ insert }) },
}));
vi.mock("@/lib/rate-limit", () => ({
  checkLimit: (...args: unknown[]) => checkLimit(...args),
}));

import { logLawDemoOpen } from "./log-open";

const sample = {
  slug: "flint-cooper",
  referrer: "https://mail.example",
  userAgent: "Mozilla/5.0",
  recipient: "partner",
  campaignParams: { utm_source: "email" },
  country: "US",
  region: "IL",
  city: "Edwardsville",
};

describe("logLawDemoOpen", () => {
  beforeEach(() => {
    insert.mockReset().mockResolvedValue({ error: null });
    checkLimit.mockReset().mockResolvedValue({ ok: true });
  });

  it("writes the open without an IP field", async () => {
    await logLawDemoOpen(sample);
    expect(insert).toHaveBeenCalledWith({
      slug: "flint-cooper",
      referrer: "https://mail.example",
      user_agent: "Mozilla/5.0",
      recipient: "partner",
      campaign_params: { utm_source: "email" },
      country: "US",
      region: "IL",
      city: "Edwardsville",
    });
  });

  it("swallows insert failures", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    insert.mockRejectedValue(new Error("network"));
    await expect(logLawDemoOpen(sample)).resolves.toBeUndefined();
  });
});
