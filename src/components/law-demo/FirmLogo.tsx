"use client";

import { useState } from "react";

export function FirmLogo({
  name,
  logoPath,
  plate,
  wordmarkColor,
}: {
  name: string;
  logoPath: string | null;
  plate: string;
  wordmarkColor: string;
}) {
  const [failed, setFailed] = useState(!logoPath);

  if (failed || !logoPath) {
    return (
      <span
        className="text-xl font-semibold tracking-tight sm:text-2xl"
        style={{ color: wordmarkColor }}
      >
        {name}
      </span>
    );
  }

  const plated = plate !== "transparent";

  return (
    <span
      className="inline-flex max-w-[18rem] items-center px-2 py-1"
      style={{
        background: plated ? plate : "transparent",
        borderRadius: 6,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logoPath}
        alt={`${name} logo`}
        className="h-11 w-auto max-w-full object-contain sm:h-12"
        onError={() => setFailed(true)}
      />
    </span>
  );
}
