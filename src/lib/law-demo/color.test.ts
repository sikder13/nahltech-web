import { describe, expect, it } from "vitest";

import {
  brandTextColor,
  contrastRatio,
  normalizeBrandColor,
  onBrandColor,
} from "./color";

describe("law demo brand color", () => {
  it("falls back when the source color is missing", () => {
    expect(normalizeBrandColor(null)).toBe("#1F2933");
    expect(normalizeBrandColor("")).toBe("#1F2933");
  });

  it("puts dark text on a light brand fill and white text on Flint Cooper red", () => {
    expect(onBrandColor("#FFFFFF")).toBe("#111111");
    expect(onBrandColor("#F0E0A7")).toBe("#111111");
    expect(onBrandColor("#9C1B31")).toBe("#FFFFFF");
  });

  it("darkens a light brand color until it can be used as text on white", () => {
    const text = brandTextColor("#FFFFFF");
    expect(contrastRatio(text, "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
  });
});
