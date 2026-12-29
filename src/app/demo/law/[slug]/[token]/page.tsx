import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { after } from "next/server";

import { lawDemoFontClassNames, lawDemoFontFamily } from "@/app/demo/law/fonts";
import { LawDemo } from "@/components/law-demo/LawDemo";
import {
  allLawDemoFirms,
  lawDemoFirmBySlugAndToken,
} from "@/lib/law-demo/firms";
import { logLawDemoOpen } from "@/lib/law-demo/log-open";
import {
  campaignParamsFromSearch,
  geoFromHeaders,
} from "@/lib/law-demo/open-meta";

import type { Metadata } from "next";

export const dynamicParams = false;
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return allLawDemoFirms().map((firm) => ({
    slug: firm.slug,
    token: firm.access_token,
  }));
}

type Params = {
  params: Promise<{ slug: string; token: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, token } = await params;
  const firm = lawDemoFirmBySlugAndToken(slug, token);
  if (!firm) return { robots: { index: false, follow: false } };
  return {
    title: `Client Update & Intake System demo for ${firm.firm_name}`,
    robots: { index: false, follow: false, nocache: true },
  };
}

export default async function LawDemoPage({ params, searchParams }: Params) {
  const { slug, token } = await params;
  const firm = lawDemoFirmBySlugAndToken(slug, token);
  if (!firm) notFound();

  const headerStore = await headers();
  const query = await searchParams;
  const { recipient, campaignParams } = campaignParamsFromSearch(query);
  const geo = geoFromHeaders(headerStore);

  after(() => {
    void logLawDemoOpen({
      slug: firm.slug,
      referrer: headerStore.get("referer"),
      userAgent: headerStore.get("user-agent"),
      recipient,
      campaignParams,
      ...geo,
    });
  });

  return (
    <LawDemo
      firm={firm}
      headingFamily={lawDemoFontFamily(firm.theme.headingFont)}
      bodyFamily={lawDemoFontFamily(firm.theme.bodyFont)}
      fontClassName={lawDemoFontClassNames(
        firm.theme.headingFont,
        firm.theme.bodyFont,
      )}
    />
  );
}
