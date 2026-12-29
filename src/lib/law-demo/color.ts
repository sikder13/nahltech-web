const FALLBACK_BRAND = "#1F2933";

export function normalizeBrandColor(value: string | null | undefined): string {
  if (!value) return FALLBACK_BRAND;
  const hex = value.trim();
  if (/^#[0-9A-Fa-f]{6}$/.test(hex)) return hex.toUpperCase();
  if (/^#[0-9A-Fa-f]{3}$/.test(hex)) {
    const [, r, g, b] = hex;
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return FALLBACK_BRAND;
}

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  const n = normalizeBrandColor(hex).slice(1);
  const r = channel(parseInt(n.slice(0, 2), 16));
  const g = channel(parseInt(n.slice(2, 4), 16));
  const b = channel(parseInt(n.slice(4, 6), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Text colour that meets WCAG AA against the given background. */
export function onBrandColor(brand: string): "#111111" | "#FFFFFF" {
  const white = contrastRatio(brand, "#FFFFFF");
  const black = contrastRatio(brand, "#111111");
  return white >= black ? "#FFFFFF" : "#111111";
}

/**
 * Brand colour darkened until it can be used as text on white at 4.5:1.
 * Light brand colours stay as accents; they are never body text.
 */
export function brandTextColor(brand: string): string {
  let current = normalizeBrandColor(brand);
  for (let i = 0; i < 12; i += 1) {
    if (contrastRatio(current, "#FFFFFF") >= 4.5) return current;
    const n = current.slice(1);
    const next = [0, 2, 4]
      .map((offset) =>
        Math.max(
          0,
          Math.round(parseInt(n.slice(offset, offset + 2), 16) * 0.82),
        )
          .toString(16)
          .padStart(2, "0"),
      )
      .join("");
    current = `#${next}`.toUpperCase();
  }
  return "#111111";
}
