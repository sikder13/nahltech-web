import { timingSafeEqual } from "node:crypto";

import firmsJson from "../../../content/law-demo/firms.json";

export type LawDemoStage = {
  number: number;
  name: string;
  plain: string;
};

export type LawDemoMessage = {
  date: string;
  from: "firm" | "client";
  text: string;
};

export type LawDemoClientView = {
  sample_client_name: string;
  case_type: string;
  current_stage: number;
  total_stages: number;
  stage_label: string;
  status_message: string;
  next_step: string;
  eta: string;
  stages: LawDemoStage[];
  messages: LawDemoMessage[];
  auto_checkin_note: string;
  greeting: string;
};

export type LawDemoFirmView = {
  approval_queue: {
    client: string;
    case_type: string;
    stage_label: string;
    draft: string;
    status: string;
  }[];
  quiet_clients: {
    client: string;
    stage: string;
    days_since_contact: number;
    last_contact: string;
  }[];
  quiet_clients_rule: string;
  new_inquiries: {
    name: string;
    received: string;
    case_type: string;
    auto_reply: string;
    intake_summary: string;
  }[];
  stats: {
    updates_sent_this_week: number;
    avg_reply_minutes: number;
    waiting_approval: number;
    quiet_clients: number;
  };
};

export type LawDemoTheme = {
  primary: string;
  secondary: string;
  accent: string;
  headingFont: string;
  bodyFont: string;
  buttonShape: "rounded" | "square";
  header: "light" | "dark";
  feel: "serious" | "friendly" | "bold";
  voice: string;
  extractNote: string | null;
};

export type LawDemoFirm = {
  slug: string;
  firm_name: string;
  city: string;
  state: string;
  website: string;
  logo_url: string | null;
  logo_path: string | null;
  logo_light_on_transparent: boolean;
  brand_color: string;
  practice_focus: string;
  demo_url: string;
  is_sample_data: true;
  sample_notice: string;
  client_view: LawDemoClientView;
  firm_view: LawDemoFirmView;
  access_token: string;
  theme: LawDemoTheme;
};

const TOKEN_PATTERN = /^[A-Za-z0-9_-]{10,32}$/;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isFirm(value: unknown): value is LawDemoFirm {
  if (!value || typeof value !== "object") return false;
  const firm = value as Record<string, unknown>;
  return (
    typeof firm.slug === "string" &&
    SLUG_PATTERN.test(firm.slug) &&
    typeof firm.firm_name === "string" &&
    typeof firm.city === "string" &&
    typeof firm.state === "string" &&
    typeof firm.website === "string" &&
    (firm.logo_url === null || typeof firm.logo_url === "string") &&
    (firm.logo_path === null || typeof firm.logo_path === "string") &&
    typeof firm.logo_light_on_transparent === "boolean" &&
    typeof firm.brand_color === "string" &&
    typeof firm.practice_focus === "string" &&
    typeof firm.demo_url === "string" &&
    firm.is_sample_data === true &&
    typeof firm.sample_notice === "string" &&
    typeof firm.client_view === "object" &&
    firm.client_view !== null &&
    typeof firm.firm_view === "object" &&
    firm.firm_view !== null &&
    typeof firm.access_token === "string" &&
    TOKEN_PATTERN.test(firm.access_token) &&
    typeof firm.theme === "object" &&
    firm.theme !== null &&
    !("email" in firm) &&
    !("contact_name" in firm)
  );
}

const firms: LawDemoFirm[] = (firmsJson as unknown[]).map((row, index) => {
  if (!isFirm(row)) {
    throw new Error(`Invalid law-demo firm at index ${index}`);
  }
  const expected = `https://nahltech.com/demo/law/${row.slug}/${row.access_token}`;
  if (row.demo_url !== expected) {
    throw new Error(`demo_url mismatch for ${row.slug}`);
  }
  return row;
});

const bySlug = new Map(firms.map((firm) => [firm.slug, firm]));

function tokensMatch(expected: string, given: string): boolean {
  const left = Buffer.from(expected);
  const right = Buffer.from(given);
  if (left.length !== right.length) {
    timingSafeEqual(left, left);
    return false;
  }
  return timingSafeEqual(left, right);
}

export function allLawDemoFirms(): LawDemoFirm[] {
  return firms;
}

/**
 * A page is served only when both the slug and the token match. A known slug
 * with the wrong token is indistinguishable from an unknown firm: both 404.
 */
export function lawDemoFirmBySlugAndToken(
  slug: string,
  token: string,
): LawDemoFirm | undefined {
  const firm = bySlug.get(slug);
  if (!firm || !tokensMatch(firm.access_token, token)) return undefined;
  return firm;
}

export function lawDemoPath(firm: LawDemoFirm): string {
  return `/demo/law/${firm.slug}/${firm.access_token}`;
}
