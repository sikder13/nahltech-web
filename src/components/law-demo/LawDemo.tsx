"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";

import { FirmLogo } from "@/components/law-demo/FirmLogo";
import {
  brandTextColor,
  contrastRatio,
  normalizeBrandColor,
  onBrandColor,
} from "@/lib/law-demo/color";
import type { LawDemoFirm } from "@/lib/law-demo/firms";
import { BOOKING_URL } from "@/lib/law-demo/sample";

type View = "client" | "firm";

export function LawDemo({
  firm,
  headingFamily,
  bodyFamily,
  fontClassName,
}: {
  firm: LawDemoFirm;
  headingFamily: string;
  bodyFamily: string;
  fontClassName: string;
}) {
  const [view, setView] = useState<View>("client");
  const [viewReady, setViewReady] = useState(true);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const theme = firm.theme;
  const primary = normalizeBrandColor(theme.primary);
  const accent = normalizeBrandColor(theme.accent);
  const onPrimary = onBrandColor(primary);
  const onAccent = onBrandColor(accent);
  const primaryText = brandTextColor(primary);
  const radius = theme.buttonShape === "square" ? "2px" : "10px";
  const headerDark = theme.header === "dark";
  const headerBg = headerDark ? primary : "#ffffff";
  const headerText = headerDark ? onPrimary : "#161616";
  const logoIsLight = firm.logo_light_on_transparent;
  const logoPlate = logoIsLight
    ? headerDark
      ? "transparent"
      : contrastRatio(primary, "#FFFFFF") >= 3
        ? primary
        : "#111111"
    : headerDark
      ? "#FFFFFF"
      : "transparent";

  useEffect(() => {
    const onScroll = () => setShowStickyCta(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const style = useMemo(
    () =>
      ({
        ["--firm-primary" as string]: primary,
        ["--firm-accent" as string]: accent,
        ["--firm-on-primary" as string]: onPrimary,
        ["--firm-radius" as string]: radius,
        fontFamily: bodyFamily,
      }) as CSSProperties,
    [primary, accent, onPrimary, radius, bodyFamily],
  );

  return (
    <div
      className={`min-h-dvh bg-[#f6f4f1] text-[#1a1a1a] ${fontClassName}`}
      style={style}
    >
      <div className="sticky top-0 z-30 bg-[#111111] px-4 py-2 text-center text-[13px] leading-snug text-white">
        {firm.sample_notice}
      </div>

      <header
        className="border-b"
        style={{
          background: headerBg,
          color: headerText,
          borderColor: headerDark ? "transparent" : "#e6e1da",
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <FirmLogo
              name={firm.firm_name}
              logoPath={firm.logo_path}
              plate={logoPlate}
              wordmarkColor={headerDark ? onPrimary : primaryText}
            />
            <div>
              <p
                className="max-w-[22rem] text-xl leading-tight text-balance sm:text-2xl"
                style={{ fontFamily: headingFamily }}
              >
                {firm.firm_name}
              </p>
              <p className="mt-1 text-sm opacity-80">
                {firm.city}, {firm.state}
              </p>
            </div>
          </div>
          <p className="max-w-prose text-sm leading-relaxed opacity-90 lg:text-right">
            Clients leave when nobody calls them back or tells them what is
            happening. That shows up in reviews, and it costs referrals.
          </p>
        </div>
        <div className="h-1" style={{ background: accent }} />
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 pb-28">
        <section className="max-w-prose">
          <h1
            className="text-3xl leading-tight sm:text-4xl"
            style={{ fontFamily: headingFamily, color: primaryText }}
          >
            Keep every client posted, without another portal for staff to learn.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#3d3d3d]">
            This system shows each client their stage, the next step, and when
            to expect news. If nothing changes, they still hear from{" "}
            {firm.firm_name}. Staff approve every update before it goes out.
          </p>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="inline-flex p-1"
            role="tablist"
            aria-label="Demo view"
            style={{
              border: `1px solid ${primary}`,
              borderRadius: radius,
              background: "#fff",
            }}
          >
            {(
              [
                ["client", "What the client sees"],
                ["firm", "What your team sees"],
              ] as const
            ).map(([value, label]) => {
              const selected = view === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className="px-4 py-2 text-sm font-semibold transition-colors duration-200"
                  style={{
                    borderRadius:
                      theme.buttonShape === "square" ? "1px" : "8px",
                    background: selected ? primary : "transparent",
                    color: selected ? onPrimary : "#1a1a1a",
                  }}
                  onClick={() => {
                    if (value === view) return;
                    setViewReady(false);
                    window.setTimeout(() => {
                      setView(value);
                      setViewReady(true);
                    }, 120);
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <section
          className="grid gap-3 bg-white p-4 sm:grid-cols-3 sm:p-5"
          style={{ borderRadius: radius, border: "1px solid #e6e1da" }}
        >
          <HowStep
            title="Updates go out on their own"
            body="When a case moves, or sits quiet for 2 to 3 weeks, a plain-language update is drafted."
          />
          <HowStep
            title="Staff approve every send"
            body="Nothing reaches a client until someone at the firm reviews the draft."
          />
          <HowStep
            title="Works with your current system"
            body="Stage changes stay in the case software you already use. No switch required."
          />
        </section>

        <div
          className="transition-opacity duration-200"
          style={{ opacity: viewReady ? 1 : 0 }}
        >
          {view === "client" ? (
            <ClientPhone
              firm={firm}
              headingFamily={headingFamily}
              primary={primary}
              accent={accent}
              onPrimary={onPrimary}
              radius={radius}
            />
          ) : (
            <FirmDashboard
              firm={firm}
              headingFamily={headingFamily}
              primary={primary}
              accent={accent}
              onPrimary={onPrimary}
              onAccent={onAccent}
              radius={radius}
            />
          )}
        </div>

        <section className="bg-white p-6" style={{ borderRadius: radius }}>
          <h2
            className="text-2xl"
            style={{ fontFamily: headingFamily, color: primaryText }}
          >
            See it on a 15-minute call
          </h2>
          <p className="mt-2 max-w-prose text-[#3d3d3d]">
            We can walk through how this would sit next to the case system{" "}
            {firm.firm_name} already uses.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex px-5 py-3 text-sm font-semibold"
            style={{
              background: primary,
              color: onPrimary,
              borderRadius: radius,
            }}
          >
            Book a 15-minute call
          </a>
          <p className="mt-4 text-sm text-[#5c5c5c]">
            Built for {firm.firm_name} by Nahl Technologies.
          </p>
        </section>
      </main>

      {showStickyCta ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e6e1da] bg-white/95 px-4 py-3 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <p className="hidden text-sm text-[#5c5c5c] sm:block">
              Built for {firm.firm_name} by Nahl Technologies.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full justify-center px-4 py-2.5 text-sm font-semibold sm:w-auto"
              style={{
                background: primary,
                color: onPrimary,
                borderRadius: radius,
              }}
            >
              Book a 15-minute call
            </a>
          </div>
        </div>
      ) : null}

      <footer className="border-t border-[#e6e1da] px-4 py-4 text-center text-xs text-[#6b6b6b]">
        Demo · Sample data only · Nahl Technologies Inc.
      </footer>
    </div>
  );
}

function HowStep({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-[#4a4a4a]">{body}</p>
    </div>
  );
}

function ClientPhone({
  firm,
  headingFamily,
  primary,
  accent,
  onPrimary,
  radius,
}: {
  firm: LawDemoFirm;
  headingFamily: string;
  primary: string;
  accent: string;
  onPrimary: string;
  radius: string;
}) {
  const client = firm.client_view;
  const [reply, setReply] = useState("");
  const progress = Math.round(
    (client.current_stage / client.total_stages) * 100,
  );

  return (
    <div className="flex justify-center">
      <div className="w-full md:w-[390px]">
        <div className="overflow-hidden md:rounded-[2.4rem] md:bg-[#111] md:p-3 md:shadow-xl">
          <div className="hidden justify-center pt-1 pb-2 md:flex">
            <span className="h-1.5 w-16 rounded-full bg-[#2a2a2a]" />
          </div>
          <div
            className="overflow-hidden bg-white md:rounded-[1.8rem]"
            style={{ minHeight: 640 }}
          >
            <div
              className="px-4 py-4"
              style={{ background: primary, color: onPrimary }}
            >
              <p className="text-xs tracking-wide uppercase opacity-80">
                {firm.firm_name}
              </p>
              <p className="mt-1 text-xl" style={{ fontFamily: headingFamily }}>
                Your case
              </p>
            </div>
            <div className="flex flex-col gap-4 p-4">
              <p className="text-sm text-[#4a4a4a]">{client.greeting}</p>
              <div>
                <div className="mb-1 flex justify-between text-xs text-[#5c5c5c]">
                  <span>{client.stage_label}</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#ece7e1]">
                  <div
                    className="h-full"
                    style={{ width: `${progress}%`, background: accent }}
                  />
                </div>
              </div>
              <div
                className="bg-[#f7f5f2] p-3"
                style={{ borderRadius: radius }}
              >
                <p className="text-sm">{client.status_message}</p>
                <p className="mt-2 text-sm text-[#4a4a4a]">
                  Next: {client.next_step}
                </p>
                <p className="text-sm text-[#4a4a4a]">ETA: {client.eta}</p>
              </div>
              <div className="flex flex-col gap-2">
                {client.messages.map((message, index) => {
                  const mine = message.from === "client";
                  return (
                    <div
                      key={`${message.date}-${index}`}
                      className={`max-w-[85%] px-3 py-2 text-sm ${
                        mine ? "self-end" : "self-start"
                      }`}
                      style={{
                        borderRadius: radius,
                        background: mine ? primary : "#f0ece7",
                        color: mine ? onPrimary : "#1a1a1a",
                      }}
                    >
                      <p className="text-[11px] opacity-70">
                        {mine ? client.sample_client_name : firm.firm_name} ·{" "}
                        {message.date}
                      </p>
                      <p className="mt-0.5">{message.text}</p>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs leading-relaxed text-[#5c5c5c]">
                {client.auto_checkin_note}
              </p>
              <form
                className="flex gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  setReply("");
                }}
              >
                <input
                  value={reply}
                  onChange={(event) => setReply(event.target.value)}
                  placeholder="Reply to the firm"
                  className="min-w-0 flex-1 border border-[#ddd6cc] px-3 py-2 text-sm"
                  style={{ borderRadius: radius }}
                />
                <button
                  type="submit"
                  className="px-3 py-2 text-sm font-semibold"
                  style={{
                    background: primary,
                    color: onPrimary,
                    borderRadius: radius,
                  }}
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FirmDashboard({
  firm,
  headingFamily,
  primary,
  accent,
  onPrimary,
  onAccent,
  radius,
}: {
  firm: LawDemoFirm;
  headingFamily: string;
  primary: string;
  accent: string;
  onPrimary: string;
  onAccent: string;
  radius: string;
}) {
  const staff = firm.firm_view;
  const [drafts, setDrafts] = useState(() =>
    staff.approval_queue.map((item) => ({
      ...item,
      sent: false,
      editing: false,
    })),
  );
  const [quietDrafts, setQuietDrafts] = useState<Record<string, string>>({});

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-3 sm:grid-cols-4">
        <Stat
          label="Updates sent this week"
          value={String(staff.stats.updates_sent_this_week)}
          radius={radius}
        />
        <Stat
          label="Avg. reply time to new inquiries"
          value={`${staff.stats.avg_reply_minutes} min`}
          radius={radius}
        />
        <Stat
          label="Waiting for approval"
          value={String(drafts.filter((item) => !item.sent).length)}
          radius={radius}
        />
        <Stat
          label="Quiet for 14+ days"
          value={String(staff.stats.quiet_clients)}
          radius={radius}
        />
      </div>

      <section className="bg-white p-4 sm:p-5" style={{ borderRadius: radius }}>
        <h2 className="text-xl" style={{ fontFamily: headingFamily }}>
          Approval queue
        </h2>
        <p className="mt-1 text-sm text-[#5c5c5c]">
          Staff dashboard for {firm.firm_name}. Nothing goes to a client until
          someone here approves it.
        </p>
        <div className="mt-4 flex flex-col gap-3">
          {drafts.map((item, index) => (
            <article
              key={item.client}
              className="border border-[#e6e1da] p-4"
              style={{ borderRadius: radius }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">{item.client}</p>
                <p className="text-xs text-[#5c5c5c]">{item.stage_label}</p>
              </div>
              {item.editing ? (
                <textarea
                  className="mt-2 w-full border border-[#ddd6cc] p-2 text-sm"
                  rows={3}
                  value={item.draft}
                  onChange={(event) =>
                    setDrafts((current) =>
                      current.map((row, i) =>
                        i === index
                          ? { ...row, draft: event.target.value }
                          : row,
                      ),
                    )
                  }
                />
              ) : (
                <p className="mt-2 text-sm">{item.draft}</p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                {item.sent ? (
                  <span
                    className="text-sm font-semibold"
                    style={{ color: primary }}
                  >
                    Sent
                  </span>
                ) : (
                  <>
                    <button
                      type="button"
                      className="px-3 py-1.5 text-sm font-semibold"
                      style={{
                        background: primary,
                        color: onPrimary,
                        borderRadius: radius,
                      }}
                      onClick={() =>
                        setDrafts((current) =>
                          current.map((row, i) =>
                            i === index
                              ? { ...row, sent: true, editing: false }
                              : row,
                          ),
                        )
                      }
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      className="border px-3 py-1.5 text-sm font-semibold"
                      style={{ borderRadius: radius, borderColor: primary }}
                      onClick={() =>
                        setDrafts((current) =>
                          current.map((row, i) =>
                            i === index
                              ? { ...row, editing: !row.editing }
                              : row,
                          ),
                        )
                      }
                    >
                      {item.editing ? "Done editing" : "Edit"}
                    </button>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white p-4 sm:p-5" style={{ borderRadius: radius }}>
        <h2 className="text-xl" style={{ fontFamily: headingFamily }}>
          {staff.quiet_clients_rule}
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#e6e1da] text-[#5c5c5c]">
                <th className="py-2 pr-3 font-medium">Client</th>
                <th className="py-2 pr-3 font-medium">Stage</th>
                <th className="py-2 pr-3 font-medium">Last contact</th>
                <th className="py-2 pr-3 font-medium">Days</th>
                <th className="py-2 font-medium"> </th>
              </tr>
            </thead>
            <tbody>
              {staff.quiet_clients.map((row) => (
                <tr key={row.client} className="border-b border-[#f0ece7]">
                  <td className="py-2 pr-3">{row.client}</td>
                  <td className="py-2 pr-3">{row.stage}</td>
                  <td className="py-2 pr-3">{row.last_contact}</td>
                  <td className="py-2 pr-3">{row.days_since_contact}</td>
                  <td className="py-2">
                    <button
                      type="button"
                      className="px-3 py-1 text-xs font-semibold"
                      style={{
                        background: accent,
                        color: onAccent,
                        borderRadius: radius,
                      }}
                      onClick={() =>
                        setQuietDrafts((current) => ({
                          ...current,
                          [row.client]: `Checking in. Your case is still in ${row.stage.toLowerCase()}. Reply here if anything has changed.`,
                        }))
                      }
                    >
                      Draft check-in
                    </button>
                    {quietDrafts[row.client] ? (
                      <p className="mt-2 text-xs text-[#4a4a4a]">
                        {quietDrafts[row.client]}
                      </p>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {staff.new_inquiries.map((inquiry) => (
        <section
          key={inquiry.name}
          className="bg-white p-4 sm:p-5"
          style={{ borderRadius: radius }}
        >
          <h2 className="text-xl" style={{ fontFamily: headingFamily }}>
            New inquiry
          </h2>
          <ol
            className="mt-4 space-y-3 border-l-2 pl-4"
            style={{ borderColor: primary }}
          >
            <li>
              <p className="text-xs text-[#5c5c5c]">
                9:42 PM · Inquiry received
              </p>
              <p className="text-sm">
                {inquiry.name} wrote in about a{" "}
                {inquiry.case_type.toLowerCase()}.
              </p>
            </li>
            <li>
              <p className="text-xs text-[#5c5c5c]">
                9:42 PM · Instant reply sent
              </p>
              <p className="text-sm">{inquiry.auto_reply}</p>
            </li>
            <li>
              <p className="text-xs text-[#5c5c5c]">9:43 PM · Staff summary</p>
              <p className="text-sm">{inquiry.intake_summary}</p>
            </li>
          </ol>
        </section>
      ))}
    </div>
  );
}

function Stat({
  label,
  value,
  radius,
}: {
  label: string;
  value: string;
  radius: string;
}) {
  return (
    <div
      className="border-t-4 bg-white p-4"
      style={{ borderRadius: radius, borderColor: "var(--firm-accent)" }}
    >
      <p className="text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-[#5c5c5c]">{label}</p>
    </div>
  );
}
