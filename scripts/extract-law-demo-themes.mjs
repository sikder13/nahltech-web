#!/usr/bin/env node
/**
 * Build a per-firm theme and lightly adapted sample copy for the law demos.
 *
 * Usage:
 *   node scripts/extract-law-demo-themes.mjs
 *
 * Fetches each firm's `website`, pulls fonts, colors, button radius and header
 * tone, then writes `theme` plus adapted view copy back into
 * content/law-demo/firms.json. Tokens, slugs and demo URLs are left unchanged.
 *
 * Sites that block the fetch keep a fallback theme built on brand_color.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const dataPath = path.join(root, "content/law-demo/firms.json");
const firms = JSON.parse(readFileSync(dataPath, "utf8"));

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const GOOGLE_FONTS = new Set([
  "Oswald",
  "Work Sans",
  "Libre Caslon Text",
  "Source Sans 3",
  "Source Sans Pro",
  "Open Sans",
  "Playfair Display",
  "Poppins",
  "Roboto",
  "Inter",
  "Montserrat",
  "Raleway",
  "PT Sans",
  "PT Serif",
  "Cormorant Garamond",
  "Libre Franklin",
  "DM Serif Display",
  "Lato",
  "Bebas Neue",
  "Rubik",
  "Cinzel",
  "Libre Baskerville",
  "Source Serif 4",
]);

const FONT_FALLBACK = {
  "Source Sans Pro": "Source Sans 3",
  Calibri: "Source Sans 3",
  "Proxima Nova Rg": "Source Sans 3",
  "Proxima Nova": "Source Sans 3",
  "Adobe Caslon Pro": "Libre Caslon Text",
  Bastia: "Libre Baskerville",
  Newsreader: "Source Serif 4",
  "Instrument Serif": "Cormorant Garamond",
  Playfair: "Playfair Display",
};

/** Hand-checked notes for sites that block bots or hide CSS behind JS. */
const OVERLAY = {
  "flint-cooper": {
    headingFont: "Oswald",
    bodyFont: "Source Sans 3",
    primary: "#9C1B31",
    secondary: "#2B2B2B",
    accent: "#9C1B31",
    header: "light",
    buttonShape: "square",
    feel: "serious",
    voice: "direct",
  },
  "crannell-law-group": {
    headingFont: "Playfair Display",
    bodyFont: "Source Sans 3",
    primary: "#0E2A47",
    secondary: "#1F4E79",
    accent: "#C4A35A",
    header: "light",
    buttonShape: "rounded",
    feel: "serious",
    voice: "warm-fight",
    extractNote:
      "Homepage returned 403 to the script; theme uses brand_color and public page copy.",
  },
  "leonardo-morales-law": {
    headingFont: "Work Sans",
    bodyFont: "Work Sans",
    primary: "#C80117",
    secondary: "#32373C",
    accent: "#C80117",
    header: "light",
    buttonShape: "rounded",
    feel: "serious",
    voice: "plain",
  },
  "marienfeld-law": {
    headingFont: "Libre Caslon Text",
    bodyFont: "Source Sans 3",
    primary: "#111111",
    secondary: "#3D4A3A",
    accent: "#C4A35A",
    header: "dark",
    buttonShape: "rounded",
    feel: "serious",
    voice: "plain",
  },
  "krause-kinsman": {
    headingFont: "Playfair Display",
    bodyFont: "Open Sans",
    primary: "#19202B",
    secondary: "#38464D",
    accent: "#C4B07A",
    header: "dark",
    buttonShape: "rounded",
    feel: "serious",
    voice: "formal",
  },
  "warren-law-firm": {
    headingFont: "Playfair Display",
    bodyFont: "Poppins",
    primary: "#1C3D5A",
    secondary: "#6EC1E4",
    accent: "#1C58F6",
    header: "light",
    buttonShape: "rounded",
    feel: "friendly",
    voice: "plain",
  },
  "page-law": {
    headingFont: "Montserrat",
    bodyFont: "Montserrat",
    primary: "#066AAB",
    secondary: "#32373C",
    accent: "#066AAB",
    header: "light",
    buttonShape: "rounded",
    feel: "friendly",
    voice: "plain",
  },
  "dan-crane-law": {
    headingFont: "Montserrat",
    bodyFont: "Roboto",
    primary: "#1B3A4B",
    secondary: "#FF9900",
    accent: "#FF9900",
    header: "dark",
    buttonShape: "rounded",
    feel: "bold",
    voice: "plain",
  },
  "vititoe-law-group": {
    headingFont: "Playfair Display",
    bodyFont: "Roboto",
    primary: "#1E3A5F",
    secondary: "#1E9FE8",
    accent: "#1E9FE8",
    header: "light",
    buttonShape: "square",
    feel: "serious",
    voice: "plain",
  },
  "wagstaff-law-firm": {
    headingFont: "Libre Baskerville",
    bodyFont: "Source Sans 3",
    primary: "#1B3A5F",
    secondary: "#4292F0",
    accent: "#4292F0",
    header: "light",
    buttonShape: "rounded",
    feel: "serious",
    voice: "plain",
    extractNote:
      "Homepage is behind a bot check; theme uses brand_color and public page copy.",
  },
  "mark-artall-law": {
    headingFont: "Raleway",
    bodyFont: "Raleway",
    primary: "#003865",
    secondary: "#004269",
    accent: "#9D1111",
    header: "dark",
    buttonShape: "square",
    feel: "serious",
    voice: "plain",
  },
  "saiontz-kirk": {
    headingFont: "PT Sans",
    bodyFont: "PT Sans",
    primary: "#1E558B",
    secondary: "#1C80B7",
    accent: "#FECE24",
    header: "light",
    buttonShape: "rounded",
    feel: "serious",
    voice: "plain",
  },
  "my-25-percent-lawyer": {
    headingFont: "Poppins",
    bodyFont: "Montserrat",
    primary: "#428BCA",
    secondary: "#006310",
    accent: "#00C400",
    header: "light",
    buttonShape: "rounded",
    feel: "bold",
    voice: "warm",
  },
  "marcari-russotto-spencer-balaban": {
    headingFont: "Source Serif 4",
    bodyFont: "Source Sans 3",
    primary: "#8D0000",
    secondary: "#112337",
    accent: "#C92E29",
    header: "light",
    buttonShape: "rounded",
    feel: "serious",
    voice: "warm-fight",
  },
  "veridian-legal": {
    headingFont: "Cormorant Garamond",
    bodyFont: "Libre Franklin",
    primary: "#2B3A30",
    secondary: "#3E4B42",
    accent: "#8A7355",
    header: "light",
    buttonShape: "square",
    feel: "serious",
    voice: "formal",
  },
  "simon-and-simon": {
    headingFont: "DM Serif Display",
    bodyFont: "Source Sans 3",
    primary: "#023784",
    secondary: "#333333",
    accent: "#FF6900",
    header: "light",
    buttonShape: "square",
    feel: "serious",
    voice: "plain",
  },
  "pcva-law": {
    headingFont: "Cinzel",
    bodyFont: "Open Sans",
    primary: "#14192A",
    secondary: "#111748",
    accent: "#E2A91C",
    header: "dark",
    buttonShape: "rounded",
    feel: "serious",
    voice: "formal",
  },
  "florin-roebig": {
    headingFont: "Source Sans 3",
    bodyFont: "Source Sans 3",
    primary: "#0E2A47",
    secondary: "#32373C",
    accent: "#0E2A47",
    header: "light",
    buttonShape: "rounded",
    feel: "serious",
    voice: "plain",
  },
  "hardison-and-cochran": {
    headingFont: "Oswald",
    bodyFont: "PT Serif",
    primary: "#AD172B",
    secondary: "#161616",
    accent: "#AD172B",
    header: "light",
    buttonShape: "square",
    feel: "serious",
    voice: "plain",
  },
  "peter-davis-associates": {
    headingFont: "Libre Caslon Text",
    bodyFont: "Source Sans 3",
    primary: "#3E7CB1",
    secondary: "#332927",
    accent: "#1A7EFB",
    header: "light",
    buttonShape: "rounded",
    feel: "friendly",
    voice: "warm",
  },
  "feller-and-wendt": {
    headingFont: "Libre Baskerville",
    bodyFont: "Lato",
    primary: "#D14124",
    secondary: "#112337",
    accent: "#D14124",
    header: "light",
    buttonShape: "rounded",
    feel: "friendly",
    voice: "warm",
  },
  "pomponio-injury-law": {
    headingFont: "Bebas Neue",
    bodyFont: "Rubik",
    primary: "#1E73BE",
    secondary: "#313131",
    accent: "#1E73BE",
    header: "dark",
    buttonShape: "rounded",
    feel: "bold",
    voice: "warm",
  },
};

function normalizeFont(name) {
  if (!name) return null;
  const cleaned = name.replace(/['"]/g, "").split(",")[0].trim();
  const mapped = FONT_FALLBACK[cleaned] ?? cleaned;
  return GOOGLE_FONTS.has(mapped) ? mapped : (FONT_FALLBACK[mapped] ?? null);
}

function extractFromHtml(html) {
  const fonts = [];
  for (const match of html.matchAll(/family=([^&"']+)/g)) {
    const family = decodeURIComponent(match[1])
      .replace(/\+/g, " ")
      .split(":")[0];
    const normalized = normalizeFont(family);
    if (normalized) fonts.push(normalized);
  }
  for (const match of html.matchAll(/font-family\s*:\s*([^;}{]+)/gi)) {
    const normalized = normalizeFont(match[1]);
    if (normalized) fonts.push(normalized);
  }
  const radii = [...html.matchAll(/border-radius\s*:\s*([^;}{]+)/gi)].map((m) =>
    m[1].trim(),
  );
  const square = radii.filter((r) => r === "0" || r === "0px").length;
  const round = radii.filter((r) => /[1-9]\d*px/.test(r)).length;
  return {
    headingFont: fonts[0] ?? null,
    bodyFont: fonts[1] ?? fonts[0] ?? null,
    buttonShape: square > round ? "square" : round > 0 ? "rounded" : null,
  };
}

async function fetchHtml(url) {
  const response = await fetch(url, {
    headers: { "user-agent": UA, accept: "text/html" },
    redirect: "follow",
  });
  const text = await response.text();
  return {
    ok: response.ok && text.length > 500,
    status: response.status,
    text,
  };
}

function hexOr(value, fallback) {
  return /^#[0-9A-Fa-f]{6}$/.test(value ?? "") ? value.toUpperCase() : fallback;
}

function buildTheme(firm, extracted, overlay) {
  const primary = hexOr(overlay.primary, firm.brand_color || "#0E2A47");
  return {
    primary,
    secondary: hexOr(overlay.secondary, "#1F2933"),
    accent: hexOr(overlay.accent, primary),
    headingFont:
      overlay.headingFont || extracted.headingFont || "Source Serif 4",
    bodyFont: overlay.bodyFont || extracted.bodyFont || "Source Sans 3",
    buttonShape: overlay.buttonShape || extracted.buttonShape || "rounded",
    header: overlay.header || "light",
    feel: overlay.feel || "serious",
    voice: overlay.voice || "plain",
    extractNote: overlay.extractNote || null,
  };
}

function firstName(label) {
  return String(label)
    .replace(/\(sample client\)/gi, "")
    .replace(/\(sample\)/gi, "")
    .trim()
    .split(/\s+/)[0];
}

function withInitial(label, initial) {
  const first = firstName(label);
  if (/\s[A-Z]\.?$/.test(label.trim()))
    return label.replace(/\s*\(sample.*?\)/gi, "").trim();
  return `${first} ${initial}.`;
}

function adaptCopy(firm, theme) {
  const name = firm.firm_name;
  const clientFirst = firstName(firm.client_view.sample_client_name);
  const warm = theme.voice === "warm" || theme.voice === "warm-fight";
  const formal = theme.voice === "formal" || theme.voice === "direct";

  const greeting =
    theme.voice === "warm-fight"
      ? `Hi ${clientFirst}. You should not have to chase us for news. Here is where your case stands today.`
      : warm
        ? `Hi ${clientFirst}. Here is where your case stands today.`
        : formal
          ? `${clientFirst}, here is the current status of your case.`
          : `Hello ${clientFirst}. Here is where your case stands.`;

  const checkin =
    theme.voice === "warm-fight"
      ? "If nothing changes, we will still write. You will get a short check-in every 2 to 3 weeks."
      : warm
        ? "If nothing changes, we will send you a short check-in every 2 to 3 weeks so you are not left guessing."
        : "If nothing changes, you will get a short check-in every 2 to 3 weeks.";

  const autoReply =
    theme.voice === "warm-fight"
      ? `Thanks for writing ${name}. We got your message and someone from our office will call you. If this is urgent, please call us.`
      : warm
        ? `Thanks for writing ${name}. We got your message and someone from our office will call you shortly. If this is urgent, please call us.`
        : formal
          ? `Thank you for contacting ${name}. We received your message and a member of our team will call you on the next business day. If this is an emergency, call 911.`
          : `Thanks for contacting ${name}. We received your message and a member of our team will call you shortly. If this is urgent, please call our office.`;

  const clientName = withInitial(firm.client_view.sample_client_name, "M");
  const queueInitials = ["P", "R", "B"];
  const quietInitials = ["L", "D", "R"];

  return {
    sample_notice: `Sample demo for ${name}. The names, cases and messages on this page are fictional.`,
    client_view: {
      ...firm.client_view,
      sample_client_name: clientName,
      greeting,
      auto_checkin_note: checkin,
      messages: firm.client_view.messages.map((message) => ({
        ...message,
        text: message.text,
      })),
    },
    firm_view: {
      ...firm.firm_view,
      approval_queue: firm.firm_view.approval_queue.map((item, i) => ({
        ...item,
        client: withInitial(item.client, queueInitials[i] ?? "A"),
        status: "Waiting for staff approval",
      })),
      quiet_clients: firm.firm_view.quiet_clients.map((item, i) => ({
        ...item,
        client: withInitial(item.client, quietInitials[i] ?? "A"),
      })),
      new_inquiries: firm.firm_view.new_inquiries.map((inquiry) => ({
        ...inquiry,
        name: "Riley C.",
        auto_reply: autoReply,
        intake_summary: `New ${inquiry.case_type.toLowerCase()} inquiry. Caller asked for a return call. Ready for intake.`,
      })),
      stats: {
        updates_sent_this_week: 18,
        avg_reply_minutes: 1,
        waiting_approval: firm.firm_view.approval_queue.length,
        quiet_clients: firm.firm_view.quiet_clients.length,
      },
    },
  };
}

const report = [];

for (const firm of firms) {
  const overlay = OVERLAY[firm.slug] ?? {};
  let extracted = { headingFont: null, bodyFont: null, buttonShape: null };
  let fetchStatus = "skipped";
  try {
    const fetched = await fetchHtml(firm.website);
    fetchStatus = String(fetched.status);
    if (fetched.ok) extracted = extractFromHtml(fetched.text);
  } catch (error) {
    fetchStatus = error instanceof Error ? error.message : "fetch failed";
  }

  const theme = buildTheme(firm, extracted, overlay);
  const copy = adaptCopy(firm, theme);
  firm.theme = theme;
  firm.sample_notice = copy.sample_notice;
  firm.client_view = copy.client_view;
  firm.firm_view = copy.firm_view;
  report.push({
    slug: firm.slug,
    fetchStatus,
    headingFont: theme.headingFont,
    bodyFont: theme.bodyFont,
    header: theme.header,
    extractedHeading: extracted.headingFont,
    note: theme.extractNote,
  });
  console.log(
    `${firm.slug.padEnd(40)} fetch=${fetchStatus} ${theme.headingFont} / ${theme.bodyFont} header=${theme.header}`,
  );
}

writeFileSync(dataPath, `${JSON.stringify(firms, null, 2)}\n`);
console.log(`Wrote themes for ${firms.length} firms`);
for (const row of report) {
  if (row.note) console.log(`note ${row.slug}: ${row.note}`);
}
