import Link from "next/link";
import { href, type Locale } from "@/data/site";

import { AnimatedHeading } from "./animated-heading";
export function PageHero({ title, accent, description, locale, tone = "ice", parent }: {
  title: string; accent?: string; description?: string; locale: Locale;
  tone?: "ice" | "blue" | "night" | "sand"; parent?: { label: string; href: string };
}) {
  const tr = locale === "tr";
  return <section className={`v4-page-hero tone-${tone} surface-page-hero`} data-tone={tone}>
    <svg viewBox="0 0 900 260" className="v4-air" aria-hidden="true"><path d="M-120 212C125 25 250 280 510 120S780 25 1030 93"/><path d="M-120 238C125 51 250 306 510 146S780 51 1030 119"/><path d="M-120 264C125 77 250 332 510 172S780 77 1030 145"/></svg>
    <div className="shell">
      <nav aria-label={tr ? "Sayfa konumu" : "Breadcrumb"}><Link href={href(locale)}>{tr ? "Ana sayfa" : "Home"}</Link>{parent && <> / <Link href={parent.href}>{parent.label}</Link></>}</nav>
      <AnimatedHeading as="h1" text={title} accent={accent} />{description && <p>{description}</p>}
    </div>
  </section>;
}

