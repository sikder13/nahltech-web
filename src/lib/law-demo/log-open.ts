import "server-only";

import { checkLimit } from "@/lib/rate-limit";
import { supabaseAdmin } from "@/lib/supabase/server";

import type { LawDemoOpenInput } from "./open-meta-types";

const MAX_REFERRER = 1000;
const MAX_UA = 500;
const MAX_RECIPIENT = 120;
const MAX_PLACE = 80;

export type { LawDemoOpenInput };

function clip(value: string | null, max: number): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

/**
 * Record one open. Never throws: a logging failure must not take the page down.
 * The raw IP is not read and not stored.
 */
export async function logLawDemoOpen(input: LawDemoOpenInput): Promise<void> {
  try {
    const limit = await checkLimit(`law-demo-open:${input.slug}`, {
      perHour: 60,
    });
    if (!limit.ok) return;

    const { error } = await supabaseAdmin.from("law_demo_opens").insert({
      slug: input.slug,
      referrer: clip(input.referrer, MAX_REFERRER),
      user_agent: clip(input.userAgent, MAX_UA),
      recipient: clip(input.recipient, MAX_RECIPIENT),
      campaign_params: input.campaignParams,
      country: clip(input.country, MAX_PLACE),
      region: clip(input.region, MAX_PLACE),
      city: clip(input.city, MAX_PLACE),
    });
    if (error) console.error("[law-demo-open] insert failed", error.code);
  } catch (error) {
    console.error(
      "[law-demo-open] insert threw",
      error instanceof Error ? error.message : String(error),
    );
  }
}
