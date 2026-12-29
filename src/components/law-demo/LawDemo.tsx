"use client";

import { useMemo, useState, type CSSProperties } from "react";

import { FirmLogo } from "@/components/law-demo/FirmLogo";
import {
  brandTextColor,
  normalizeBrandColor,
  onBrandColor,
} from "@/lib/law-demo/color";
import type { LawDemoFirm } from "@/lib/law-demo/firms";
import { BOOKING_URL } from "@/lib/law-demo/sample";

type View = "client" | "firm";
type QueueState = "approved" | "editing";

export function LawDemo({ firm }: { firm: LawDemoFirm }) {
  const [view, setView] = useState<View>("client");
  const [queueState, setQueueState] = useState<Record<number, QueueState>>({});

  const brand = normalizeBrandColor(firm.brand_color);
  const onBrand = onBrandColor(brand);
  const brandText = brandTextColor(brand);
  const pathLabel = firm.demo_url.replace("https://", "");

  const theme = useMemo(
    () =>
      ({
        ["--firm-brand" as string]: brand,
        ["--firm-on-brand" as string]: onBrand,
        ["--firm-brand-text" as string]: brandText,
      }) as CSSProperties,
    [brand, onBrand, brandText],
  );

  return (
    <div className="min-h-dvh bg-bg text-text" style={theme}>
      <div className="sticky top-0 z-20 border-b border-divider bg-[#111111] px-sm py-2 text-center text-xs text-white sm:text-sm">
        {firm.sample_notice}
      </div>

      <div className="mx-auto flex max-w-(--container-page) flex-col gap-md px-sm py-md">
        <div className="flex flex-col gap-sm sm:flex-row sm:items-center sm:justify-between">
          <div
            className="inline-flex rounded-md border border-border p-1"
            role="tablist"
            aria-label="Demo view"
          >
            {(
              [
                ["client", "Client view"],
                ["firm", "Firm view"],
              ] as const
            ).map(([value, label]) => {
              const selected = view === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className="rounded-sm px-sm py-2 text-sm font-semibold"
                  style={
                    selected
                      ? { background: brand, color: onBrand }
                      : { color: "#111111" }
                  }
                  onClick={() => setView(value)}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <p className="text-sm text-text-muted">
            Switch views to see what the client and the staff would each see.
          </p>
        </div>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-md px-md py-sm text-center text-base font-semibold sm:inline-block sm:self-start"
          style={{ background: brand, color: onBrand }}
        >
          Book a 15-minute call
        </a>

        <article className="overflow-hidden rounded-lg border border-divider bg-bg">
          <div className="border-b border-divider bg-surface px-sm py-2 font-mono text-xs break-all text-text-muted">
            {pathLabel}
          </div>
          <div className="border-b border-divider px-sm py-2 text-xs text-text-muted">
            {firm.sample_notice}
          </div>

          <header
            className="flex flex-wrap items-center justify-between gap-sm px-sm py-md"
            style={{ borderBottom: `3px solid ${brand}` }}
          >
            <div className="flex flex-wrap items-center gap-sm">
              <FirmLogo
                name={firm.firm_name}
                logoPath={firm.logo_path}
                lightOnTransparent={firm.logo_light_on_transparent}
                brand={brand}
                brandText={brandText}
              />
              <div>
                <p className="text-lg font-semibold sm:text-xl">
                  {firm.firm_name}{" "}
                  <span className="text-sm font-normal text-text-muted">
                    (demo)
                  </span>
                </p>
                <p className="text-sm text-text-muted">
                  {firm.city}, {firm.state} · {firm.practice_focus}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="inline-block size-4 rounded-sm"
                style={{ background: brand }}
                aria-hidden="true"
              />
              <span className="text-xs text-text-muted">Firm brand color</span>
            </div>
          </header>

          <div className="flex flex-col gap-md p-sm sm:p-md">
            {view === "client" ? (
              <ClientView firm={firm} brand={brand} onBrand={onBrand} />
            ) : (
              <FirmView
                firm={firm}
                brand={brand}
                onBrand={onBrand}
                queueState={queueState}
                onQueue={(index, state) =>
                  setQueueState((current) => ({ ...current, [index]: state }))
                }
              />
            )}
          </div>

          <footer className="border-t border-divider px-sm py-3 text-xs text-text-muted">
            Demo prepared by Nahl Technologies Inc. · Sample data only ·{" "}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
              style={{ color: brandText }}
            >
              Book a 15-minute call
            </a>
          </footer>
        </article>
      </div>
    </div>
  );
}

function SampleTag() {
  return (
    <span className="rounded-sm border border-dashed border-border px-1.5 py-0.5 text-[0.66rem] tracking-wide text-text-muted">
      Sample data
    </span>
  );
}

function ClientView({
  firm,
  brand,
  onBrand,
}: {
  firm: LawDemoFirm;
  brand: string;
  onBrand: string;
}) {
  const client = firm.client_view;
  return (
    <>
      <p className="text-sm text-text-muted">
        Hello {client.sample_client_name}. Here is where your case stands.
      </p>

      <section className="flex flex-col gap-2 rounded-lg border border-border p-sm">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-sans text-xl font-semibold">
            Your case is at {client.stage_label}
          </h1>
          <SampleTag />
        </div>
        <p>{client.status_message}</p>
        <p className="text-sm text-text-muted">
          Next step: {client.next_step}. ETA: {client.eta}.
        </p>
        <p className="text-sm text-text-muted">{client.auto_checkin_note}</p>
      </section>

      <section>
        <h2 className="mb-2 font-sans text-lg font-semibold">
          Your case timeline
        </h2>
        <ol>
          {client.stages.map((stage) => {
            const done = stage.number < client.current_stage;
            const current = stage.number === client.current_stage;
            return (
              <li
                key={stage.number}
                className="flex gap-3 border-t border-divider py-2 first:border-t-0"
              >
                <span
                  className="flex size-7 shrink-0 items-center justify-center rounded-full border text-xs"
                  style={
                    done || current
                      ? {
                          background: brand,
                          borderColor: brand,
                          color: onBrand,
                        }
                      : { borderColor: "#767676", color: "#555555" }
                  }
                >
                  {stage.number}
                </span>
                <div>
                  <p className={current ? "font-semibold" : undefined}>
                    {stage.name}{" "}
                    <span className="text-xs font-normal text-text-muted">
                      {done
                        ? "· Done"
                        : current
                          ? "· You are here"
                          : "· Upcoming"}
                    </span>
                  </p>
                  <p className="text-sm text-text-muted">{stage.plain}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="flex flex-col gap-2 rounded-lg border border-border p-sm">
        <h2 className="font-sans text-lg font-semibold">
          Messages with your firm
        </h2>
        {client.messages.map((message, index) => (
          <div
            key={`${message.date}-${index}`}
            className={index === 0 ? undefined : "border-t border-divider pt-2"}
          >
            <p className="text-xs text-text-muted">
              {message.from === "firm"
                ? `${firm.firm_name} (sample)`
                : client.sample_client_name}{" "}
              · {message.date}
            </p>
            <p>{message.text}</p>
          </div>
        ))}
      </section>

      <p className="text-sm text-text-muted">
        Questions? Reply to any update and a member of the firm will answer.
        Updates are reviewed by firm staff before they are sent.
      </p>
    </>
  );
}

function FirmView({
  firm,
  brand,
  onBrand,
  queueState,
  onQueue,
}: {
  firm: LawDemoFirm;
  brand: string;
  onBrand: string;
  queueState: Record<number, QueueState>;
  onQueue: (index: number, state: QueueState) => void;
}) {
  const staff = firm.firm_view;
  return (
    <>
      <p className="text-sm text-text-muted">
        Staff dashboard for {firm.firm_name} (sample). Nothing goes to a client
        until a staff member approves it.
      </p>

      <section className="flex flex-col gap-2">
        <h2 className="font-sans text-lg font-semibold">
          Approval queue · {staff.approval_queue.length} drafted updates
        </h2>
        {staff.approval_queue.map((item, index) => {
          const state = queueState[index];
          return (
            <article
              key={item.client}
              className="flex flex-col gap-2 rounded-lg border border-border p-sm"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-sans text-base font-semibold">
                  {item.client}
                </h3>
                <span className="text-xs text-text-muted">
                  {item.stage_label}
                </span>
                <SampleTag />
              </div>
              <p className="text-sm text-text-muted">
                {item.case_type} · {item.status}
              </p>
              <p>{item.draft}</p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="rounded-md px-3 py-1.5 text-sm font-semibold"
                  style={{ background: brand, color: onBrand }}
                  onClick={() => onQueue(index, "approved")}
                >
                  Approve
                </button>
                <button
                  type="button"
                  className="rounded-md border border-border px-3 py-1.5 text-sm font-semibold"
                  onClick={() => onQueue(index, "editing")}
                >
                  Edit
                </button>
                {state === "approved" ? (
                  <span className="text-sm text-text-muted">
                    Approved in this preview. In the real system it would be
                    sent by text and email.
                  </span>
                ) : null}
                {state === "editing" ? (
                  <span className="text-sm text-text-muted">
                    Edit opened in this preview. Staff would change the wording,
                    then approve.
                  </span>
                ) : null}
              </div>
            </article>
          );
        })}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-sans text-lg font-semibold">
          {staff.quiet_clients_rule}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-text-muted">
                <th className="px-2 py-1.5 text-left font-medium">Client</th>
                <th className="px-2 py-1.5 text-left font-medium">Stage</th>
                <th className="px-2 py-1.5 text-left font-medium">
                  Last contact
                </th>
                <th className="px-2 py-1.5 text-right font-medium">
                  Days since
                </th>
              </tr>
            </thead>
            <tbody>
              {staff.quiet_clients.map((row) => (
                <tr key={row.client} className="border-b border-divider">
                  <td className="px-2 py-1.5">{row.client}</td>
                  <td className="px-2 py-1.5">{row.stage}</td>
                  <td className="px-2 py-1.5">{row.last_contact}</td>
                  <td className="px-2 py-1.5 text-right">
                    {row.days_since_contact} days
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
          className="flex flex-col gap-2 rounded-lg border border-border p-sm"
        >
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-sans text-lg font-semibold">
              New inquiry · instant reply
            </h2>
            <SampleTag />
          </div>
          <p className="text-xs text-text-muted">
            {inquiry.name} · {inquiry.received} · {inquiry.case_type}
          </p>
          <p className="text-xs text-text-muted">
            Automatic reply sent within a minute
          </p>
          <p>{inquiry.auto_reply}</p>
          <p className="text-xs text-text-muted">
            Summary handed to intake staff
          </p>
          <p>{inquiry.intake_summary}</p>
        </section>
      ))}
    </>
  );
}
