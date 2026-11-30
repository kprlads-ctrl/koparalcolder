import { SurfaceLines } from "./surface-lines";
﻿import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { media, type MediaAsset } from "@/data/media";
import { href, paths, t, type Locale } from "@/data/site";
import { AnimatedButton } from "./animated-button";
import { ProjectTabs } from "./application-gallery";
import { AnimatedHeading, AnimatedLine } from "./animated-heading";
import { DefenseGallery } from "./defense-gallery";
import { Media } from "./media";

export const projectTypes = [
  t("Ambulans", "Ambulance"),
  t("Cenaze aracı", "Funeral vehicle"),
  t("Özel uygulama çözümleri", "Bespoke application solutions"),
];

const projectCopy = [
  t("Ambulansın kullanım alanlarına ve yerleşimine göre araç iklimlendirmesi.", "Vehicle climate control tailored to ambulance layouts and working areas."),
  t("Cenaze araçlarının kullanım biçimine göre değerlendirilen iklimlendirme çözümleri.", "Climate control options for the intended use of funeral vehicles."),
  t("Özel amaçlı araçlarda kabin ve görev alanlarının ihtiyaçlarına göre çözüm seçimi.", "Solutions selected around cabin and work-area needs in special-purpose vehicles."),
];

export const applicationCopy = {
  defense: t("Savunma araçlarının kabin ve görev alanlarına yönelik soğutma ve iklimlendirme çözümleri geliştiriyoruz.", "We develop refrigeration and climate control solutions for cabins and workspaces in defense vehicles."),
  projects: t("Aracın kullanım amacına ve yerleşimine göre iklimlendirme çözümleri geliştiriyoruz.", "We develop climate control solutions around a vehicle’s purpose and layout."),
};

function optionalVehicle(src: string, alt: ReturnType<typeof t>) {
  return existsSync(join(process.cwd(), "public", src)) ? { src, alt } : undefined;
}

export function Applications({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const entries = [
    { title: t("Yolcu taşımacılığı", "Passenger transport"), image: media.hero[0], to: paths.products + "#ilave-tavan-klimasi" },
    { title: t("Okul servisleri", "School transport"), image: media.hero[2], to: paths.products + "#monoblok-klimalar" },
    { title: t("Ticari araçlar", "Commercial vehicles"), image: { src: "/hero/mercedes-exterior.webp", alt: t("Tavan klimalı ticari araç", "Commercial vehicle with rooftop air conditioning") }, to: paths.products + "#split-klimalar" },
    { title: t("Soğuk zincir taşımacılığı", "Cold chain transport"), image: optionalVehicle("/vehicles/cold-chain-truck.webp", t("Soğuk zincir taşıma aracı", "Cold chain transport vehicle")), to: paths.products + "#frigorik-sogutucular" },
    { title: t("Savunma sanayi", "Defense industry"), image: media.defense[1], to: paths.defense },
  ];
  return <section className="shell v3-space">
    <AnimatedHeading className="v3-heading" text={tr ? "Farklı araçlar, farklı ihtiyaçlar" : "Different vehicles, different needs"} />
    <div className="application-bento application-editorial" data-bento-reveal>
      {entries.map((entry, index) => entry.image && <Link className={`application-card application-card-${index}`} key={entry.title.en} href={href(locale, entry.to)}>
        <Media asset={entry.image} locale={locale} className="application-image" cover sizes="(max-width: 680px) 90vw, 48vw" />
        <span className="application-card-title"><strong>{entry.title[locale]}</strong><ArrowUpRight size={21} aria-hidden="true" /></span>
        {entry.to === paths.defense && <span className="application-label">{tr ? "Temsili görsel" : "Illustrative image"}</span>}
      </Link>)}
    </div>
    {!entries[3].image && <AnimatedButton variant="text" href={href(locale, entries[3].to)}>{entries[3].title[locale]}</AnimatedButton>}
  </section>;
}

export function DefenseFeature({ locale, standalone = false }: { locale: Locale; standalone?: boolean }) {
  const tr = locale === "tr";
  const heading = tr ? "Zorlu koşullara özel iklimlendirme." : "Climate control for demanding conditions.";
  return <section className={`v3-defense ${standalone ? "" : "surface-home-defense"}`} data-surface>
    {!standalone && <SurfaceLines />}
    <div className="shell defense-composition">
      <div className="defense-copy">
        {standalone && <Link className="v3-crumb" href={href(locale)}>{tr ? "Ana sayfa" : "Home"}</Link>}
        <p className="v3-kicker">{tr ? "Savunma sanayi" : "Defense industry"}</p>
        <AnimatedHeading as={standalone ? "h1" : "h2"} text={heading} />
        <p>{applicationCopy.defense[locale]}</p>
        <AnimatedButton variant="secondary" href={href(locale, standalone ? paths.contact : paths.defense)}>{standalone ? (tr ? "İletişime geçin" : "Get in touch") : (tr ? "Savunma çözümlerini incele" : "Explore defense solutions")}</AnimatedButton>
      </div>
      <figure className="defense-visual" data-image-reveal>
        <Media asset={media.defense[0]} locale={locale} className="defense-wide" sizes="(max-width: 850px) 92vw, 60vw" />
        <Media asset={media.defense[1]} locale={locale} className="defense-inset" sizes="(max-width: 850px) 32vw, 21vw" />
        <figcaption>{tr ? "Temsili araç görselleri" : "Illustrative vehicle imagery"}</figcaption>
      </figure>
    </div>
  </section>;
}

export function ProjectFeature({ locale, image }: { locale: Locale; image?: MediaAsset }) {
  const tr = locale === "tr";
  return <section className={`shell v3-space project-feature project-feature-editorial surface-project-feature ${image ? "surface-with-media" : ""}`} data-surface>
    <SurfaceLines />
    <div className="project-feature-copy surface-project-copy">
      <p className="v3-kicker">{tr ? "Özel projeler" : "Special projects"}</p><AnimatedHeading text={tr ? "Aracın görevine göre tasarlanan iklimlendirme." : "Climate control shaped by the vehicle’s purpose."} />
      <p>{applicationCopy.projects[locale]}</p>
      <AnimatedButton href={href(locale, paths.projects)}>{tr ? "Özel projeleri keşfet" : "Explore special projects"}</AnimatedButton>
    </div>
    {image && <figure className="surface-project-frame"><Media asset={image} locale={locale} className="surface-project-image" sizes="(max-width: 720px) 92vw, 44vw" /></figure>}
  </section>;
}

export function ProjectsPage({ locale, heroImage }: { locale: Locale; heroImage?: MediaAsset }) {
  const tr = locale === "tr";
  return <main id="main" data-page className="v3-standalone projects-page surface-projects">
    <section className="project-opening project-opening-editorial surface-project-hero" data-surface>
      {heroImage && <Media asset={heroImage} locale={locale} className="surface-hero-media" sizes="(max-width: 720px) 100vw, 58vw" />}
      <SurfaceLines />
      <div className="surface-hero-bars" aria-hidden="true" />
      <div className="shell">
        <nav aria-label={tr ? "Sayfa konumu" : "Breadcrumb"}><Link href={href(locale)}>{tr ? "Ana sayfa" : "Home"}</Link> / {tr ? "Özel projeler" : "Special projects"}</nav>
        <AnimatedHeading as="h1" text={tr ? "Özel araçlar için iklimlendirme" : "Climate control for special-purpose vehicles"} />
        <p>{applicationCopy.projects[locale]}</p>
      </div>
    </section>
    <div className="shell v3-space">
      <ProjectTabs locale={locale} tabs={projectTypes.map((item, index) => ({
        title: item[locale], description: projectCopy[index][locale],
        request: href(locale, paths.contact) + "?konu=" + ["ambulance", "funeral", "special"][index] + "#talep",
        requestLabel: tr ? "Proje talebi oluştur" : "Request a project",
      }))} />
      <section className="project-planning"><AnimatedHeading text={tr ? "Projenizi nasıl tarif edebilirsiniz?" : "How to describe your project"} />
        <ol><li><strong>{tr ? "İhtiyacı tanımlayın" : "Define the need"}</strong><p>{tr ? "Araç tipini, kullanım amacını ve iklimlendirilecek alanı belirtin." : "Identify the vehicle, its intended use and the area to be climate-controlled."}</p></li>
          <li><strong>{tr ? "Çözümü değerlendirin" : "Evaluate the solution"}</strong><p>{tr ? "Araç yerleşimi ve ilgili ürün ailelerini birlikte değerlendirin." : "Consider the vehicle layout alongside relevant product families."}</p></li>
          <li><strong>{tr ? "İletişime geçin" : "Get in touch"}</strong><p>{tr ? "Araç bilgilerini ve ihtiyaçlarınızı proje talebiyle paylaşın." : "Share the vehicle details and your requirements in a project request."}</p></li></ol>
      </section>
    </div>
  </main>;
}

export function DefensePage({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const options = [
    { title: t("Kabin iklimlendirmesi", "Cabin climate control"), copy: t("Kabin ve görev alanları için araç yerleşimine göre çözüm seçenekleri.", "Options for cabins and workspaces, based on the vehicle layout."), category: "kabin-klimasi", link: t("Kabin klimaları", "Cab air conditioning") },
    { title: t("Tavan tipi uygulamalar", "Rooftop applications"), copy: t("COLDER kataloğundaki ilave tavan ve monoblok klima ailelerini inceleyin.", "Browse the auxiliary rooftop and monoblock ranges in the COLDER catalog."), category: "ilave-tavan-klimasi", link: t("Tavan tipi klimalar", "Rooftop units") },
  ];
  return <main id="main" data-page className="defense-editorial surface-defense">
    <section className="shell defense-editorial-opening" data-line-section>
      <nav aria-label={tr ? "Sayfa konumu" : "Breadcrumb"}><Link href={href(locale)}>{tr ? "Ana sayfa" : "Home"}</Link> / {tr ? "Savunma sanayi" : "Defense industry"}</nav>
      <div className="defense-opening-copy">
        <AnimatedHeading as="h1" text={tr ? "Zorlu koşullara" : "For demanding conditions,"} accent={tr ? "özel iklimlendirme." : "tailored climate control."} />
        <p>{applicationCopy.defense[locale]}</p>
      </div>
      <DefenseGallery images={media.defense} locale={locale} />
      <AnimatedLine />
    </section>
    <section className="defense-application-band surface-defense-band">
      <div className="shell defense-application-layout">
        <div><AnimatedHeading text={tr ? "Araca ve görev alanına göre" : "Designed around the workspace"} /><p>{tr ? "Yerleşim ve ürün seçimi, iklimlendirilecek alan ile aracın kullanım amacına göre değerlendirilir." : "Installation and product selection depend on the area to be climate-controlled and the vehicle’s intended use."}</p></div>
        <div className="defense-option-list">
          {options.map(({title, copy, category, link},index) => <details name="defense-options" open={index===0} key={category}><summary><span>{String(index+1).padStart(2,"0")}</span>{title[locale]}</summary><p>{copy[locale]}</p><AnimatedButton variant="text" href={href(locale, paths.products + "#" + category)}>{link[locale]}</AnimatedButton></details>)}
        </div>
      </div>
    </section>
    <section className="shell defense-request">
      <div className="defense-request-copy"><AnimatedHeading text={tr ? "Aracınızın ihtiyaçlarını" : "Let’s discuss"} accent={tr ? "konuşalım." : "your vehicle needs."} /><AnimatedButton variant="secondary" href={href(locale, paths.contact) + "?konu=defense#talep"}>{tr ? "Projeye özel talep oluştur" : "Send a project enquiry"}</AnimatedButton></div>
      <figure className="technical-frame defense-request-frame">
        <Media asset={media.defense[1]} locale={locale} className="defense-request-photo" sizes="(max-width: 720px) 90vw, 42vw" />
        <figcaption>{tr ? "Temsili araç görseli" : "Illustrative vehicle image"}</figcaption>
      </figure>
    </section>
  </main>;
}

