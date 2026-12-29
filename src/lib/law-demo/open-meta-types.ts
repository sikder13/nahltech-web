export type LawDemoOpenInput = {
  slug: string;
  referrer: string | null;
  userAgent: string | null;
  recipient: string | null;
  campaignParams: Record<string, string>;
  country: string | null;
  region: string | null;
  city: string | null;
};
