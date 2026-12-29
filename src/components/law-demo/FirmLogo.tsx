"use client";

import { useState } from "react";

import { contrastRatio } from "@/lib/law-demo/color";

export function FirmLogo({
  name,
  logoPath,
  lightOnTransparent,
  brand,
  brandText,
}: {
  name: string;
  logoPath: string | null;
  lightOnTransparent: boolean;
  brand: string;
  brandText: string;
}) {
  const [failed, setFailed] = useState(!logoPath);

  if (failed || !logoPath) {
    return (
      <span
        className="text-lg font-semibold tracking-tight sm:text-xl"
        style={{ color: brandText }}
      >
        {name}
      </span>
    );
  }

  return (
    <span
      className="inline-flex max-w-[16rem] items-center rounded-md px-2 py-1"
      style={{
        background: lightOnTransparent
          ? contrastRatio(brand, "#FFFFFF") >= 3
            ? brand
            : "#111111"
          : "#ffffff",
      }}
    >
      {/* Local copy of the firm mark. A missing file falls back to the wordmark. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logoPath}
        alt={`${name} logo`}
        className="h-10 w-auto max-w-full object-contain sm:h-12"
        onError={() => setFailed(true)}
      />
    </span>
  );
}
