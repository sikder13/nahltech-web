import { notFound } from "next/navigation";

/** A slug without its token is not a public address. */
export default function LawDemoSlugOnlyPage() {
  notFound();
}
