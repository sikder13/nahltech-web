import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import {
  allLawDemoFirms,
  lawDemoFirmBySlugAndToken,
  lawDemoPath,
} from "./firms";

describe("law demo firms", () => {
  const firms = allLawDemoFirms();

  it("loads the 22 batch-1 firms with the emailed slugs and tokens", () => {
    expect(firms).toHaveLength(22);
    expect(new Set(firms.map((firm) => firm.slug)).size).toBe(22);
    expect(new Set(firms.map((firm) => firm.access_token)).size).toBe(22);
    const flint = firms.find((firm) => firm.slug === "flint-cooper");
    expect(flint?.access_token).toBe("4k99reb93hxH");
    expect(flint?.demo_url).toBe(
      "https://nahltech.com/demo/law/flint-cooper/4k99reb93hxH",
    );
    expect(flint?.theme.headingFont).toBe("Oswald");
    expect(firms.every((firm) => firm.theme.primary.startsWith("#"))).toBe(
      true,
    );
  });

  it("serves a firm only when the slug and token both match", () => {
    expect(
      lawDemoFirmBySlugAndToken("flint-cooper", "4k99reb93hxH")?.firm_name,
    ).toBe("Flint Cooper");
    expect(lawDemoFirmBySlugAndToken("flint-cooper", "wrongtoken12")).toBe(
      undefined,
    );
    expect(lawDemoFirmBySlugAndToken("flint-cooper", "4k99reb93hxh")).toBe(
      undefined,
    );
    expect(lawDemoFirmBySlugAndToken("not-a-firm", "4k99reb93hxH")).toBe(
      undefined,
    );
  });

  it("builds the private path from slug and access_token", () => {
    const flint = firms.find((firm) => firm.slug === "flint-cooper")!;
    expect(lawDemoPath(flint)).toBe("/demo/law/flint-cooper/4k99reb93hxH");
  });

  it("does not store email or contact_name", () => {
    const raw = readFileSync(
      path.join(process.cwd(), "content/law-demo/firms.json"),
      "utf8",
    );
    expect(raw).not.toMatch(/"email"/);
    expect(raw).not.toMatch(/"contact_name"/);
    expect(raw).not.toMatch(/@/);
  });
});
