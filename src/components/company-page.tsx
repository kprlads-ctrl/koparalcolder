import { SurfaceLines } from "./surface-lines";
﻿import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { company } from "@/data/company";
import { media } from "@/data/media";
import { href, paths, t, type Locale } from "@/data/site";
import { Media } from "./media";
import { AnimatedButton } from "./animated-button";
import { AnimatedHeading, AnimatedLine } from "./animated-heading";
import { SectionProgress } from "./section-progress";

import { CorporatePhilosophyExperience } from "./corporate-philosophy-experience";

const values = [
  { title: t("Yenilikçi fikirler", "Innovative ideas") },
  { title: t("Sosyal sorumluluk", "Social responsibility") },
  { title: t("Mesleki gelişim", "Professional development") },
  { title: t("Sağlık ve iş güvenliği", "Health and workplace safety") },
  { title: t("Verimlilik ve eşitlik", "Efficiency and equality") },
];

const qualityTopics = [
  t("Kalite yönetimi", "Quality management"),
  t("Takım çalışması", "Teamwork"),
  t("Öz değerlendirme", "Self-assessment"),
  t("Sürekli iyileştirme", "Continuous improvement"),
];

export function CompanyPage({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const stages = [
    { title: t("Üretim anlayışımız", "Our manufacturing approach"), detail: company.about[2], image: media.vision },
    { title: t("Mühendislik yaklaşımımız", "Our engineering approach"), detail: company.about[0], image: media.mission },
    { title: t("Sürekli gelişim", "Continuous improvement"), detail: company.priorities[3], image: media.factory },
  ].map((stage) => ({ title: stage.title[locale], detail: stage.detail[locale], image: stage.image }));

  return <main id="main" data-page className="company-editorial surface-company">
    <section className="company-cinematic">
      <Media asset={media.factory} locale={locale} className="company-cinematic-photo" cover priority sizes="100vw" />
      <div className="shell company-cinematic-copy">
        <nav aria-label={tr ? "Sayfa konumu" : "Breadcrumb"}><Link href={href(locale)}>{tr ? "Ana sayfa" : "Home"}</Link> / {tr ? "Kurumsal" : "Company"}</nav>
        <p className="v3-kicker">COLDER · {tr ? "Adana’da üretim" : "Made in Adana"}</p>
        <AnimatedHeading as="h1" text={tr ? "İklimlendirmede" : "Climate control,"} accent={tr ? "mühendisliğin gücü." : "powered by engineering."} />
        <small>{tr ? "Temsili üretim görseli" : "Illustrative production image"}</small>
      </div>
    </section>
    <div className="shell company-editorial-body">
      <section id="hakkimizda" className="company-overview" data-line-section>
        <div><AnimatedHeading text={tr ? "Biz kimiz?" : "Who we are"} /><p className="company-lede">{company.about[0][locale]}</p></div>
        <div className="company-overview-notes">{company.about.slice(1).map((paragraph) => <p key={paragraph.en}>{paragraph[locale]}</p>)}<AnimatedLine /></div>
      </section>
      <SectionProgress locale={locale} title={tr ? "Üretim ve mühendislik" : "Manufacturing and engineering"} stages={stages} />
      <CorporatePhilosophyExperience locale={locale} />
      <section id="temel-degerler" className="company-values">
        <AnimatedHeading text={tr ? "Temel değerlerimiz" : "Our core values"} />
        <div className="value-list">{values.map(({title}, index) => <details name="colder-values" key={title.en} open={index === 0}>
          <summary><span className="value-index">{String(index + 1).padStart(2, "0")}</span><strong>{title[locale]}</strong><span aria-hidden="true" className="value-toggle">+</span></summary>
          <p>{company.values[index][locale]}</p>
        </details>)}</div>
      </section>
      <section id="kalite-politikasi" className="quality-editorial surface-quality" data-line-section data-surface>
        <SurfaceLines />
        <div><AnimatedHeading text={tr ? "Kalite politikamız" : "Our quality policy"} /><p>{company.policy[locale]}</p><AnimatedButton variant="secondary" href={href(locale, paths.certificates)}>{tr ? "Sertifikaları incele" : "Browse certificates"}</AnimatedButton></div>
        <div className="quality-steps"><AnimatedLine vertical /><ol>{company.priorities.map((priority, index) => <li key={priority.en} data-quality-step><span>{String(index + 1).padStart(2, "0")}</span><details name="colder-quality" open={index === 0}><summary>{qualityTopics[index][locale]}<span aria-hidden="true" className="value-toggle">+</span></summary><p>{priority[locale]}</p></details></li>)}</ol></div>
      </section>
      <section className="company-pair-cta">
        <article><ShieldCheck size={25} aria-hidden="true"/><AnimatedHeading text={tr ? "Sertifikalar ve test raporları" : "Certificates and test reports"} underline={false} /><AnimatedButton href={href(locale, paths.certificates)}>{tr ? "Belgeleri incele" : "Browse documents"}</AnimatedButton></article>
        <article><AnimatedHeading text={tr ? "Projeniz üzerine" : "Let’s talk about"} accent={tr ? "konuşalım." : "your project."} underline={false} /><AnimatedButton variant="secondary" href={href(locale, paths.contact)}>{tr ? "İletişime geçin" : "Get in touch"}</AnimatedButton></article>
      </section>
    </div>
  </main>;
}

